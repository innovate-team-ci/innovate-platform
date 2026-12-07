<?php
require __DIR__ . '/inc/boot.php';
need_db();
$needs = ['embauche' => 'Recrutement', 'stage' => 'Stage ou alternance', 'mission' => 'Mission ponctuelle ou freelance', 'autre' => 'Autre besoin'];
$raw = is_post() ? post('t', 200) : get('t', 200);
$ids = array_slice(array_values(array_unique(array_filter(explode(',', $raw), function ($x) { return preg_match('/^[a-f0-9]{16}$/', $x); }))), 0, 10);
$talents = [];
if ($ids) {
    $marks = implode(',', array_fill(0, count($ids), '?'));
    $talents = q("SELECT t.user_id,t.public_id,t.headline,t.display_mode,t.country,u.name FROM talent_profiles t JOIN users u ON u.id=t.user_id WHERE t.public_id IN ($marks) AND t.visible=1 AND t.status='approved' AND u.account_status='active'", $ids)->fetchAll();
}
// Réservé aux recruteurs dont l'organisation est vérifiée et dont l'essai ou l'abonnement est valide.
$me = current_user(); $org = null; $gate = '';
if (!$me) $gate = 'guest';
elseif (($me['role'] ?? '') !== 'recruiter') $gate = 'candidate';
else {
    $org = org_of($me['id']);
    $lim = recruiter_limits($me);
    if (!$org || $org['status'] !== 'verified') $gate = 'org';
    elseif ($lim['contacts'] === 0) $gate = 'upgrade';
    elseif ($lim['contacts'] !== null && contacts_in_use($me) >= $lim['contacts']) $gate = 'quota';
}
$v = ['company' => $org ? $org['name'] : '', 'contact_name' => $me ? $me['name'] : '', 'email' => $org ? (string)$org['contact_email'] : '', 'phone' => $org ? (string)$org['phone'] : '', 'need' => 'embauche', 'message' => ''];
$error = ''; $ref = null;
if (is_post() && !$gate) {
    check_post();
    foreach (['phone' => 40, 'need' => 20, 'message' => 4000] as $k => $max) $v[$k] = post($k, $max);
    $v['need'] = pick($v['need'], array_keys($needs), 'autre');
    if (post('website', 100) !== '') $ref = 'INV-0000';
    elseif (!$talents) $error = 'Les profils choisis ne sont plus disponibles.';
    elseif ($v['company'] === '' || $v['contact_name'] === '' || !filter_var($v['email'], FILTER_VALIDATE_EMAIL) || $v['phone'] === '' || strlen($v['message']) < 30) $error = 'Complétez tous les champs (message : 30 caractères au moins).';
    elseif (empty($_POST['accept'])) $error = 'Votre engagement est nécessaire.';
    elseif (!allow_rate('request|' . inv_client_ip(), 6, 86400)) $error = 'Limite de demandes atteinte pour aujourd’hui.';
    else {
        db()->beginTransaction();
        q("INSERT INTO contact_requests (company,contact_name,email,phone,need,message,status,fee_status,created_at,updated_at,user_id,org_id) VALUES (?,?,?,?,?,?,'new','none',?,?,?,?)", [$v['company'], $v['contact_name'], $v['email'], $v['phone'], $needs[$v['need']], $v['message'], time(), time(), (int)$me['id'], (int)$org['id']]);
        $rid = (int)db()->lastInsertId();
        foreach ($talents as $t) q('INSERT INTO contact_request_talents (request_id,talent_user_id) VALUES (?,?)', [$rid, $t['user_id']]);
        db()->commit();
        notify_admins('Demande de mise en relation', $v['company'] . ' — ' . count($talents) . ' profil(s)', 'admin/demandes.php');
        notify($me['id'], 'Demande envoyée', 'Référence INV-' . str_pad((string)$rid, 4, '0', STR_PAD_LEFT) . '. Nous vous répondons rapidement.', 'info', 'recruteur/demandes.php');
        $ref = 'INV-' . str_pad((string)$rid, 4, '0', STR_PAD_LEFT);
    }
}
if (!$talents && !$ref && !is_post() && !$gate) redirect('talents.php');
page_start('Demande de mise en relation', ['active' => 'recruteurs', 'noindex' => true, 'desc' => 'Contacter des talents par l’intermédiaire d’Innovate.']);
?>
<?= page_head('Demande de mise en relation', 'Nous étudions votre demande, consultons les candidats, puis organisons le contact.', ['crumbs' => [['Talents', 'talents.php']], 'crumb' => 'Demande', 'narrow' => true]) ?>
<section class="wrap narrow">
<?php if ($ref): ?><div class="panel center" data-selection-sent><h2>Demande envoyée</h2><p>Votre référence : <b><?= e($ref) ?></b></p><p class="muted">L’équipe Innovate vous contactera. Aucun frais ne s’applique sans votre accord préalable.</p><a class="btn btn-primary" href="talents.php">Retour au catalogue</a></div>
<?php elseif ($gate): ?>
<div class="panel center locked"><?= icon('lock') ?>
<?php if ($gate === 'guest'): ?><h2>Réservé aux recruteurs</h2><p class="muted">Pour contacter des talents, créez un compte recruteur : nous vérifions votre organisation pour protéger les candidats. L’essai est gratuit.</p><div class="row" style="justify-content:center"><a class="btn btn-primary" href="inscription.php?type=recruteur">Créer un compte recruteur</a><a class="btn btn-ghost" href="connexion.php?next=<?= rawurlencode('talents.php') ?>">Se connecter</a></div>
<?php elseif ($gate === 'candidate'): ?><h2>Compte candidat</h2><p class="muted">Les mises en relation sont réservées aux comptes recruteurs. Pour recruter, créez un compte recruteur avec une autre adresse e-mail.</p><a class="btn btn-primary" href="inscription.php?type=recruteur">Créer un compte recruteur</a>
<?php elseif ($gate === 'org'): ?><h2>Organisation à vérifier</h2><p class="muted">Pour protéger les candidats, nous contactons les talents uniquement pour des organisations vérifiées. <?= $org && $org['status'] === 'pending' ? 'Votre dossier est en cours de vérification.' : 'Complétez votre fiche et joignez un justificatif.' ?></p><a class="btn btn-primary" href="recruteur/organisation.php">Voir ma fiche organisation</a>
<?php elseif ($gate === 'upgrade'): ?><h2>Les mises en relation font partie d’Entreprise</h2><p class="muted">Avec la formule Gratuit, vous consultez le catalogue des talents. Pour demander une mise en relation, passez à la formule Entreprise (5 par mois) ou Entreprise Premium (25 par mois).</p><a class="btn btn-primary" href="recruteur/abonnement.php">Voir les formules</a>
<?php else: ?><h2>Limite atteinte</h2><p class="muted">Votre formule permet <?= (int)$lim['contacts'] ?> demande<?= $lim['contacts'] > 1 ? 's' : '' ?> par période de 30 jours. Passez à une formule supérieure pour en faire davantage.</p><a class="btn btn-primary" href="recruteur/abonnement.php">Voir les formules</a><?php endif; ?></div>
<?php else: echo alert($error); ?>
<div class="panel"><h2><?= icon('users') ?><?= count($talents) ?> profil<?= count($talents) > 1 ? 's' : '' ?> choisi<?= count($talents) > 1 ? 's' : '' ?></h2><ul class="list"><?php foreach ($talents as $t): ?><li><a href="talent.php?p=<?= e($t['public_id']) ?>"><b><?= e(talent_public_name($t['name'], $t['display_mode'])) ?></b></a><div class="meta"><?= e($t['headline'] . ' · ' . $t['country']) ?></div></li><?php endforeach; ?></ul><a href="talents.php">Modifier ma sélection</a></div>
<form method="post" class="panel" action="demande-contact.php"><?= csrf_field() ?><input type="hidden" name="t" value="<?= e(implode(',', array_column($talents, 'public_id'))) ?>">
  <div class="form-grid"><?= field('Organisation vérifiée', 'company', $v['company'], 'readonly') ?><?= field('Votre nom', 'contact_name', $v['contact_name'], 'readonly') ?>
  <?= field('E-mail de l’organisation', 'email', $v['email'], 'type="email" readonly') ?><?= field('Téléphone *', 'phone', $v['phone'], 'type="tel" required maxlength="40"') ?>
  <div class="full"><?= select('Votre besoin', 'need', $needs, $v['need']) ?><?= area('Poste ou mission, lieu, calendrier *', 'message', $v['message'], 'required minlength="30" maxlength="4000"') ?></div></div>
  <label class="hp" aria-hidden="true">Site web<input name="website" tabindex="-1" autocomplete="off"></label>
  <?= check('accept', 'Je m’engage à utiliser ces profils uniquement pour ce recrutement, sans les revendre ni les démarcher à d’autres fins.', false, 'required') ?>
  <button class="btn btn-primary btn-lg"><?= icon('send') ?>Envoyer la demande</button>
</form>
<?php endif; ?>
</section>
<?php page_end();
