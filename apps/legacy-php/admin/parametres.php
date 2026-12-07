<?php
define('INV_BASE', '../');
require __DIR__ . '/../inc/boot.php';
require_admin();
$socials = ['social_linkedin' => 'LinkedIn', 'social_youtube' => 'YouTube', 'social_facebook' => 'Facebook', 'social_twitter-x' => 'X (Twitter)', 'social_whatsapp' => 'WhatsApp (ex. https://wa.me/2250700000000)'];
$error = '';
$save = function ($k, $v) { q('INSERT INTO app_settings (setting_key,setting_value,updated_at) VALUES (?,?,?) ON DUPLICATE KEY UPDATE setting_value=VALUES(setting_value),updated_at=VALUES(updated_at)', [$k, $v, time()]); };
if (is_post()) {
    check_post();
    if (post('action', 10) === 'plan') {
        $num = function ($k) { $v = post($k, 9); return ctype_digit($v) ? (int)$v : null; };
        $id = (int)post('id', 10); $cur = q('SELECT * FROM plans WHERE id=?', [$id])->fetch();
        if ($cur) {
            $free = is_free_plan($cur['code']);
            q('UPDATE plans SET name=?, features=?, audience=?, price_week=?, price_month=?, price_year=?, max_offers=?, max_contacts=?, max_visible_apps=?, highlight=?, is_active=?, updated_at=? WHERE id=?', [
                post('name', 100) ?: 'Formule', post('features', 900),
                $free ? $cur['audience'] : pick(post('audience', 12), ['candidate', 'recruiter'], $cur['audience']),
                $free ? 0 : $num('price_week'), $free ? 0 : $num('price_month'), $free ? 0 : $num('price_year'),
                $cur['audience'] === 'recruiter' ? $num('max_offers') : null, $cur['audience'] === 'recruiter' ? $num('max_contacts') : null, $cur['audience'] === 'recruiter' ? $num('max_visible_apps') : null,
                empty($_POST['highlight']) ? 0 : 1, $free ? 1 : (empty($_POST['is_active']) ? 0 : 1), time(), $id]);
            audit('plan.saved', 'Formule mise à jour : ' . $cur['name']);
        }
        redirect('admin/parametres.php?m=saved#formules');
    }
    $links = [];
    foreach (array_keys($socials) as $k) { $v = post($k, 255); if ($v !== '' && !preg_match('#^https://[^\s"<>]+$#', $v)) $error = 'Les liens des réseaux doivent commencer par https://'; $links[$k] = $v; }
    $mail = post('contact_email', 190);
    if ($mail !== '' && !filter_var($mail, FILTER_VALIDATE_EMAIL)) $error = 'Adresse de contact non valide.';
    $waveLink = post('pay_wave_link', 300);
    if ($waveLink !== '' && !preg_match('#^https://(?:[a-z0-9-]+\.)*wave\.com(?:/[^\s"<>]*)?$#i', $waveLink)) $error = 'Le lien de paiement Wave doit commencer par https:// et pointer vers wave.com (par exemple https://pay.wave.com/m/…).';
    if (!$error) {
        $save('trial_days', (string)max(1, min(90, (int)post('trial_days', 3))));
        $save('registration_open', empty($_POST['registration_open']) ? '0' : '1');
        $save('maintenance_mode', empty($_POST['maintenance_mode']) ? '0' : '1');
        $save('offers_auto_publish', empty($_POST['offers_auto_publish']) ? '0' : '1');
        $save('paywall_enabled', empty($_POST['paywall_enabled']) ? '0' : '1');
        $save('pay_name', post('pay_name', 120)); $save('pay_note', post('pay_note', 300));
        $save('pay_wave', post('pay_wave', 160)); $save('pay_wave_link', $waveLink);
        $save('contact_email', $mail); $save('contact_phone', post('contact_phone', 40));
        foreach ($links as $k => $v) $save($k, $v);
        audit('settings.saved', 'Paramètres modifiés');
        redirect('admin/parametres.php?m=saved');
    }
}
$plans = q('SELECT * FROM plans ORDER BY sort_order, id')->fetchAll();
app_start('Paramètres', 'parametres', true); flash(); echo alert($error);
$val = function ($k, $d = '') use ($error) { return $error ? post($k, 255) : setting($k, $d); };
$wallOn = paywall_active();
$hasPrice = (int)count_of("SELECT COUNT(*) FROM plans WHERE is_active=1 AND audience<>'all' AND (price_week>0 OR price_month>0 OR price_year>0)") > 0;
$hasPay = (bool)pay_methods();
?>
<form method="post" class="panel"><?= csrf_field() ?><h2><?= icon('settings') ?>Fonctionnement</h2><div class="form-grid">
  <?= field('Essai de départ (jours, 1 à 90)', 'trial_days', $val('trial_days', '7'), 'type="number" min="1" max="90" required', 'À l’inscription : essai restreint (candidats : 2 CV, 6 modèles, 2 lettres, PDF et texte, sans Word, Studio ni dictée ; recruteurs : niveau Entreprise), puis retour au palier gratuit, sans rien perdre. Appliquée aux nouvelles inscriptions.') ?><div><?= check('registration_open', 'Inscriptions ouvertes', setting('registration_open', '1') === '1') ?><?= check('maintenance_mode', 'Mode maintenance (seul l’administrateur accède au site)', setting('maintenance_mode', '0') === '1') ?></div>
  <?= field('E-mail de contact affiché', 'contact_email', $val('contact_email'), 'type="email" maxlength="190"') ?><?= field('Téléphone affiché', 'contact_phone', $val('contact_phone'), 'maxlength="40"') ?></div>

  <h2><?= icon('building-2') ?>Offres et recruteurs</h2>
  <div class="form-grid"><div class="full"><?= check('offers_auto_publish', 'Publier automatiquement les offres des organisations vérifiées (sinon, chaque offre est relue par l’équipe)', setting('offers_auto_publish', '0') === '1') ?></div>
  </div><p class="muted">Les limites par formule (offres, candidatures visibles, mises en relation) se règlent plus bas, dans « Formules et tarifs ».</p>

  <h2 id="paiement"><?= icon('wallet') ?>Paiements</h2>
  <p class="muted">Wave est le seul moyen de paiement. Le site n’encaisse rien automatiquement : le client paie par Wave, saisit la référence de la transaction, puis vous validez dans « Paiements ». Aucun débit n’est fait sans votre accord.</p>
  <div class="alert <?= $wallOn ? 'ok' : 'info' ?>"><span><?php if ($wallOn): ?>Les formules sont <strong>appliquées</strong> : Gratuit (permanent), essai de départ de 7 jours restreint, Essentiel et Premium, avec de vraies différences. Un compte n’est jamais bloqué et rien n’est supprimé en changeant de formule.<?php else: ?>Les formules sont <strong>désactivées</strong> (mode lancement) : tout le monde a le niveau Essentiel (candidats) ou Entreprise (recruteurs). Cochez la case ci-dessous pour les appliquer<?= $hasPrice ? '' : ' (il faut aussi au moins une formule avec un prix)' ?>.<?php endif; ?></span></div>
  <div class="alert <?= $hasPay ? 'ok' : 'info' ?>"><span><?php if ($hasPay): ?>Le paiement <strong>Wave est ouvert</strong> : les clients voient le bouton de paiement et la page de vérification.<?php else: ?>Le paiement <strong>Wave n’est pas encore ouvert</strong> : les clients voient « Paiement Wave bientôt ouvert ». Renseignez le lien Wave Business (ou, en attendant, un numéro Wave) pour l’ouvrir.<?php endif; ?></span></div>
  <div class="form-grid"><div class="full"><?= check('paywall_enabled', 'Appliquer les formules (Gratuit, Essai, Essentiel, Premium)', setting('paywall_enabled', '1') === '1') ?></div>
  <?= field('Nom du titulaire affiché au client', 'pay_name', $val('pay_name'), 'maxlength="120"', 'Ex. : nom de l’entreprise ou du responsable du compte.') ?>
  <div class="full"><?= field('Lien de paiement Wave (Wave Business)', 'pay_wave_link', $val('pay_wave_link'), 'type="url" maxlength="300" placeholder="https://pay.wave.com/m/…"', 'À coller dès que votre compte Wave Business existe. Seuls les liens https vers wave.com sont acceptés. Laissez vide tant qu’il n’existe pas.') ?></div>
  <?= field('Numéro Wave (facultatif, en attendant le lien)', 'pay_wave', $val('pay_wave'), 'maxlength="160" inputmode="tel" placeholder="+225 …"', 'Si vous le renseignez, il est affiché au client avec les étapes de paiement.') ?>
  <div class="full"><?= area('Consigne affichée au client (facultatif)', 'pay_note', $val('pay_note'), 'maxlength="300"', 'Ex. : indiquez votre e-mail en motif du transfert. Activation sous 24 h.') ?></div></div>

  <h2><?= icon('external-link') ?>Réseaux sociaux</h2><p class="muted">Une icône apparaît en bas du site dès que son lien est renseigné.</p><div class="form-grid"><?php foreach ($socials as $k => $label) echo field($label, $k, $val($k), 'type="url" maxlength="255" placeholder="https://"'); ?></div>
  <button class="btn btn-primary">Enregistrer</button></form>

<h2 id="formules">Formules et tarifs</h2><p class="muted">Les prix par semaine, par mois et par an sont indépendants : laissez vide la durée que vous ne proposez pas. Les prix de départ sont des <strong>propositions à confirmer</strong>. Un paiement validé dans « Paiements » active la formule automatiquement ; l’onglet « Utilisateurs » permet aussi d’en activer une à la main.</p>
<div class="cards-2"><?php foreach ($plans as $p): if ($p['code'] === 'free_trial') continue; $trial = is_free_plan($p['code']); ?><form method="post" class="panel"><?= csrf_field() ?><input type="hidden" name="id" value="<?= (int)$p['id'] ?>">
  <?= field('Nom', 'name', $p['name'], 'maxlength="100" required') ?><?= area('Fonctions affichées (une par ligne)', 'features', (string)$p['features'], 'maxlength="900"') ?>
  <?php if (!$trial): ?><?= select('Pour qui', 'audience', ['candidate' => 'Candidats', 'recruiter' => 'Recruteurs'], $p['audience']) ?>
  <div class="form-grid"><?= field('Prix / semaine (F CFA)', 'price_week', (string)$p['price_week'], 'type="number" min="0"') ?><?= field('Prix / mois (F CFA)', 'price_month', (string)$p['price_month'], 'type="number" min="0"') ?><?= field('Prix / an (F CFA)', 'price_year', (string)$p['price_year'], 'type="number" min="0"') ?></div><?php endif; ?>
  <?php if ($p['audience'] === 'recruiter'): ?><div class="form-grid"><?= field('Offres en même temps (vide = illimité)', 'max_offers', (string)$p['max_offers'], 'type="number" min="0"') ?><?= field('Mises en relation / mois (vide = illimité)', 'max_contacts', (string)$p['max_contacts'], 'type="number" min="0"') ?><?= field('Candidatures visibles par offre (vide = toutes)', 'max_visible_apps', (string)$p['max_visible_apps'], 'type="number" min="0"') ?></div><?php endif; ?>
  <?php if (!$trial): ?><?= check('highlight', 'Mettre en avant (« Le plus choisi »)', (bool)$p['highlight']) ?><?php endif; ?>
  <?php if ($trial): ?><p class="muted small">Palier gratuit permanent : il est toujours affiché sur la page Tarifs, sans prix. Les limites candidat (Gratuit : 1 CV, 3 modèles, 1 lettre/mois, filigrane ; Essai ; Essentiel : 5 CV, 5 lettres/mois ; Premium : illimité) sont fixées par le site ; celles des recruteurs se règlent ci-dessus.</p><?php else: ?><?= check('is_active', 'Affichée sur la page Tarifs', (bool)$p['is_active']) ?><?php endif; ?><button class="btn btn-ghost" name="action" value="plan">Enregistrer la formule</button></form><?php endforeach; ?></div>
<div class="panel"><h2><?= icon('sparkles') ?>Rédaction par IA</h2><p><?= ai_active() ? status_pill('approved', ['approved' => 'Activée']) : '<span class="pill">Non configurée</span>' ?></p><p class="muted">La clé se renseigne dans le fichier <code>api/config.php</code> (lignes <code>ai_…</code>). Le rédacteur intégré fonctionne sans clé.</p></div>
<?php page_end();
