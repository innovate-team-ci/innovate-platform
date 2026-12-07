<?php
define('INV_BASE', '../');
require __DIR__ . '/../inc/boot.php';
$u = require_candidate(); $id = (int)$u['id'];
$p = profile_of($id); $t = talent_of($id); $error = '';
$talentKeys = ['headline' => 160, 'category' => 40, 'country' => 100, 'city' => 100, 'level' => 24, 'availability' => 24, 'contract_wanted' => 40, 'summary' => 1200, 'skills' => 600, 'languages' => 255, 'experiences' => 2000, 'education' => 1200];
if (is_post()) {
    check_post();
    $action = post('action', 12); $now = time();
    if ($action === 'profile') {
        $birth = post('birth_date', 10);
        if ($birth !== '' && (!preg_match('/^(\d{4})-(\d\d)-(\d\d)$/', $birth, $m) || !checkdate((int)$m[2], (int)$m[3], (int)$m[1]) || age_from($birth) === null)) $error = 'Date de naissance non valide.';
        $phone = post('phone', 40);
        if ($phone !== '' && !preg_match('/^\+?[\d\s.\-()]{6,}$/', $phone)) $error = 'Numéro de téléphone non valide.';
        if (!$error) {
            q('INSERT INTO user_profiles (user_id,phone,country,city,job_title,birth_date,show_birth_date,bio,alert_offers,alert_category,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?)
               ON DUPLICATE KEY UPDATE phone=VALUES(phone),country=VALUES(country),city=VALUES(city),job_title=VALUES(job_title),birth_date=VALUES(birth_date),show_birth_date=VALUES(show_birth_date),bio=VALUES(bio),alert_offers=VALUES(alert_offers),alert_category=VALUES(alert_category),updated_at=VALUES(updated_at)',
              [$id, $phone, pick(post('country', 100), COUNTRIES), post('city', 100), post('job_title', 160), $birth ?: null, empty($_POST['show_birth_date']) ? 0 : 1, post('bio', 1500),
               empty($_POST['alert_offers']) ? 0 : 1, pick(post('alert_category', 40), array_keys(CATEGORIES)), $now]);
            audit('profile.updated', 'Profil professionnel mis à jour', $id);
            redirect('app/profil.php?m=saved');
        }
    } elseif ($action === 'boost') {
        // Premium : profil mis à la une pendant 7 jours, une fois tous les 30 jours.
        $fresh = talent_of($id);
        if (!candidate_ent($u)['boost']) $error = 'La mise en avant fait partie de la formule Premium.';
        elseif (!$fresh || !$fresh['visible'] || $fresh['status'] !== 'approved') $error = 'Votre profil doit d’abord être publié et validé dans le catalogue.';
        elseif ((int)($fresh['boost_until'] ?? 0) + 23 * 86400 > $now) $error = 'Vous avez déjà mis votre profil à la une récemment. Vous pourrez recommencer 30 jours après le début de la dernière mise en avant.';
        else { q('UPDATE talent_profiles SET boost_until=? WHERE user_id=?', [$now + 7 * 86400, $id]); audit('talent.boost', 'Profil mis à la une pendant 7 jours', $id); redirect('app/profil.php?m=saved#catalogue'); }
        $t = talent_of($id);
    } elseif ($action === 'hide') {
        q('UPDATE talent_profiles SET visible=0, updated_at=? WHERE user_id=?', [$now, $id]);
        audit('talent.hidden', 'Profil retiré du catalogue', $id);
        redirect('app/profil.php?m=saved');
    } elseif ($action === 'publish') {
        $v = [];
        foreach ($talentKeys as $k => $max) $v[$k] = post($k, $max);
        $v['category'] = pick($v['category'], array_keys(CATEGORIES)); $v['country'] = pick($v['country'], COUNTRIES);
        $v['level'] = pick($v['level'], array_keys(LEVELS)); $v['availability'] = pick($v['availability'], array_keys(AVAILABILITY)); $v['contract_wanted'] = pick($v['contract_wanted'], CONTRACTS);
        foreach (['headline', 'city', 'summary', 'skills', 'languages', 'experiences', 'education'] as $k) $v[$k] = mask_contacts($v[$k]);
        $v['display_mode'] = pick(post('display_mode', 8), ['initial', 'full'], 'initial'); $v['show_age'] = empty($_POST['show_age']) ? 0 : 1;
        if ($v['headline'] === '' || $v['category'] === '' || $v['country'] === '' || $v['summary'] === '') $error = 'Titre, domaine, pays et présentation sont obligatoires.';
        elseif (empty($_POST['consent'])) $error = 'Votre accord est nécessaire pour publier le profil.';
        if (!$error) {
            $changed = !$t || ($t['status'] ?? '') !== 'approved';
            foreach (array_merge(array_keys($talentKeys), ['display_mode', 'show_age']) as $k) if ($t && (string)$t[$k] !== (string)$v[$k]) $changed = true;
            $status = $changed ? 'pending' : 'approved';
            $cols = array_keys($v);
            q('INSERT INTO talent_profiles (user_id,public_id,visible,status,consent_at,updated_at,' . implode(',', $cols) . ') VALUES (?,?,1,?,?,?,' . implode(',', array_fill(0, count($cols), '?')) . ')
               ON DUPLICATE KEY UPDATE visible=1,status=VALUES(status),admin_note=NULL,consent_at=VALUES(consent_at),updated_at=VALUES(updated_at),' . implode(',', array_map(function ($c) { return "$c=VALUES($c)"; }, $cols)),
              array_merge([$id, bin2hex(random_bytes(8)), $status, $now, $now], array_values($v)));
            audit('talent.submitted', 'Profil envoyé au catalogue', $id);
            if ($status === 'pending') { if (!$t || $t['status'] !== 'pending') notify_admins('Profil talent à valider', $u['name'], 'admin/talents.php'); redirect('app/profil.php?m=pending#catalogue'); }
            redirect('app/profil.php?m=saved#catalogue');
        }
        $t = array_merge($t, $v);
    }
}
// Pré-remplissage à partir du CV de l'atelier, tant que le profil public est vide.
$ws = workspace_of($id); $wp = $ws['profile'] ?? [];
if (!$t || get('remplir', 1) === '1') {
    $join = function ($rows, array $keys) { $out = []; foreach ((array)$rows as $r) { if (is_string($r)) { $out[] = $r; continue; } if (!empty($r['current'])) $r['end'] = 'aujourd’hui'; $line = []; foreach ($keys as $k) if (!empty($r[$k]) && is_string($r[$k])) $line[] = $r[$k]; if ($line) $out[] = implode(' — ', $line); } return $out; };
    $fill = ['headline' => $wp['jobTitle'] ?? ($p['job_title'] ?? ''), 'country' => $p['country'] ?? '', 'city' => $p['city'] ?? '', 'summary' => $wp['summary'] ?? ($p['bio'] ?? ''),
        'skills' => implode(', ', $join($wp['skills'] ?? [], ['name'])), 'languages' => implode(', ', $join($wp['languages'] ?? [], ['name', 'level'])),
        'experiences' => implode("\n", $join($wp['experiences'] ?? [], ['title', 'company', 'start', 'end'])),
        'education' => implode("\n", $join($wp['educations'] ?? [], ['degree', 'school', 'period']))];
    foreach ($fill as $k => $val) if (empty($t[$k])) $t[$k] = mask_contacts($val);
}
$val = function ($arr, $k, $d = '') { return $arr[$k] ?? $d; };
app_start('Mon profil', 'profil'); flash(); echo alert($error);
echo intro('Ici : vos coordonnées, vos alertes d’offres et votre visibilité auprès des recruteurs. Votre CV, lui, se remplit dans « Mon CV ».');
?>
<form method="post" class="panel"><?= csrf_field() ?>
  <h2><?= icon('user') ?>Mes informations <span class="pill">Privées</span></h2>
  <div class="form-grid">
    <?= field('Téléphone', 'phone', $val($p, 'phone'), 'type="tel" maxlength="40" autocomplete="tel" placeholder="+225 07 00 00 00 00"') ?>
    <?= field('Poste recherché', 'job_title', $val($p, 'job_title'), 'maxlength="160"') ?>
    <?= select('Pays', 'country', COUNTRIES, $val($p, 'country'), '', 'Choisir') ?><?= field('Ville', 'city', $val($p, 'city'), 'maxlength="100"') ?>
    <?= field('Date de naissance (facultatif)', 'birth_date', $val($p, 'birth_date'), 'type="date"') ?>
    <div><?= check('show_birth_date', 'Autoriser l’affichage de ma date de naissance sur mes documents', !empty($p['show_birth_date'])) ?><p class="small muted">Dans « Mon CV », vous choisissez aussi d’afficher ou de masquer l’âge.</p></div>
    <div class="full"><?= area('Présentation', 'bio', $val($p, 'bio'), 'maxlength="1500"') ?></div>
    <?= select('Domaine pour mes alertes', 'alert_category', CATEGORIES, $val($p, 'alert_category'), '', 'Tous les domaines') ?>
    <div><?= check('alert_offers', 'M’avertir des nouvelles offres', !isset($p['alert_offers']) || $p['alert_offers']) ?><?php if (!candidate_ent($u)['alerts']): ?><p class="small muted"><?= icon('lock') ?>Les alertes de nouvelles offres font partie de la formule Essentiel. Votre choix est gardé et s’applique dès que vous la prenez. <a href="abonnement.php">Voir les formules</a></p><?php endif; ?></div>
  </div>
  <button class="btn btn-primary" name="action" value="profile">Enregistrer mes informations</button>
</form>
<form method="post" class="panel" id="catalogue"><?= csrf_field() ?>
  <h2><?= icon('badge-check') ?>Catalogue des talents <?= !empty($t['visible']) ? status_pill($t['status'], TALENT_STATUS) : '<span class="pill">Non publié</span>' ?></h2>
  <?php if (!empty($t['visible']) && !empty($t['admin_note'])) echo alert('Note de l’équipe : ' . $t['admin_note'], 'info'); ?>
  <p class="muted">Ces informations seront <b>visibles par tous</b> après validation. Votre e-mail et votre téléphone ne sont jamais affichés : un recruteur passe obligatoirement par Innovate. <a href="profil.php?remplir=1#catalogue">Compléter les champs vides depuis mon CV</a></p>
  <div class="form-grid">
    <?= field('Titre du profil *', 'headline', $val($t, 'headline'), 'maxlength="160" placeholder="Développeur web débutant"') ?>
    <?= select('Domaine *', 'category', CATEGORIES, $val($t, 'category'), '', 'Choisir') ?>
    <?= select('Pays *', 'country', COUNTRIES, $val($t, 'country'), '', 'Choisir') ?><?= field('Ville', 'city', $val($t, 'city'), 'maxlength="100"') ?>
    <?= select('Niveau', 'level', LEVELS, $val($t, 'level'), '', 'Choisir') ?><?= select('Disponibilité', 'availability', AVAILABILITY, $val($t, 'availability'), '', 'Choisir') ?>
    <?= select('Contrat souhaité', 'contract_wanted', CONTRACTS, $val($t, 'contract_wanted'), '', 'Indifférent') ?>
    <?= select('Nom affiché', 'display_mode', ['initial' => 'Prénom et initiale', 'full' => 'Nom complet'], $val($t, 'display_mode', 'initial')) ?>
    <div class="full">
      <?= area('Présentation *', 'summary', $val($t, 'summary'), 'maxlength="1200"') ?>
      <?= field('Compétences (séparées par des virgules)', 'skills', $val($t, 'skills'), 'maxlength="600"') ?>
      <?= field('Langues', 'languages', $val($t, 'languages'), 'maxlength="255" placeholder="Français, Anglais"') ?>
      <?= area('Expériences et projets', 'experiences', $val($t, 'experiences'), 'maxlength="2000"') ?>
      <?= area('Formation', 'education', $val($t, 'education'), 'maxlength="1200"') ?>
      <?= check('show_age', 'Afficher mon âge (calculé à partir de ma date de naissance)', !empty($t['show_age'])) ?>
      <?= check('consent', 'J’accepte que ces informations soient publiées sur Innovate et que l’équipe me contacte pour toute demande de recruteur. Je peux retirer mon profil à tout moment.', false, 'required') ?>
    </div>
  </div>
  <div class="row"><button class="btn btn-primary" name="action" value="publish">Publier / mettre à jour</button>
  <?php if (!empty($t['visible'])): ?><button class="btn btn-danger" name="action" value="hide" formnovalidate>Retirer du catalogue</button><a class="btn btn-ghost" href="../talent.php?p=<?= e($t['public_id']) ?>">Aperçu</a><?php endif; ?></div>
</form>
<?php if (!empty($t['visible']) && ($t['status'] ?? '') === 'approved'): $bEnt = candidate_ent($u); $bLive = (int)($t['boost_until'] ?? 0) > time(); ?>
<form method="post" class="panel"><?= csrf_field() ?><h2><?= icon('star') ?>Mise à la une <?= $bEnt['badge'] ? '<span class="pill s-interview">Premium</span>' : '' ?></h2>
  <?php if (!$bEnt['boost']): ?><p class="muted">Avec la formule Premium, votre profil porte le badge Premium et passe en tête du catalogue pendant 7 jours, une fois par mois. <a href="abonnement.php">Voir les formules</a></p>
  <?php elseif ($bLive): ?><p>Votre profil est à la une jusqu’au <b><?= e(fmt_date((int)$t['boost_until'])) ?></b>.</p>
  <?php else: ?><p class="muted">Placez votre profil en tête du catalogue pendant 7 jours, une fois tous les 30 jours. Les recruteurs voient toujours les profils qui correspondent à leur recherche : la mise à la une les ordonne, elle ne remplace pas leurs filtres.</p><button class="btn btn-primary" name="action" value="boost">Mettre mon profil à la une</button><?php endif; ?></form>
<?php endif; ?>
<?php page_end();
