<?php
define('INV_BASE', '../');
require __DIR__ . '/../inc/boot.php';
require __DIR__ . '/../inc/writer.php';
$u = require_candidate(); $id = (int)$u['id'];
$p = profile_of($id); $ws = workspace_of($id);
$saved = is_array($ws['letter'] ?? null) ? $ws['letter'] : [];
$existing = trim((string)($saved['body'] ?? ''));

$keys = ['type' => 20, 'tone' => 20, 'gender' => 1, 'job' => 140, 'company' => 140, 'city' => 80, 'recipient' => 80, 'why' => 400, 'exp1' => 500, 'exp2' => 500, 'skills' => 300, 'bring' => 400, 'availability' => 80,
    'sender_name' => 80, 'sender_phone' => 40, 'sender_email' => 120, 'date' => 10, 'subject' => 160, 'signature' => 80, 'role' => 100, 'ref' => 60, 'attachments' => 200, 'closing' => 10, 'transcript' => 4000];
$f = array_fill_keys(array_keys($keys), '');
$f['type'] = 'emploi'; $f['tone'] = 'sobre'; $f['closing'] = 'auto'; $f['recipient'] = 'Madame, Monsieur'; $f['date'] = date('Y-m-d');
$wsp = is_array($ws['profile'] ?? null) ? $ws['profile'] : [];
$f['job'] = $p['job_title'] ?? ($wsp['jobTitle'] ?? ''); $f['city'] = $p['city'] ?? '';
$f['sender_name'] = trim((string)($wsp['fullName'] ?? '')) ?: (string)$u['name'];
$f['sender_phone'] = trim((string)($p['phone'] ?? ($wsp['phone'] ?? ''))); $f['sender_email'] = trim((string)($wsp['email'] ?? '')) ?: (string)$u['email'];
$fromOffer = false;
if (($offerId = (int)get('offre', 10)) && ($o = q("SELECT title,company FROM job_offers WHERE id=? AND status='published'", [$offerId])->fetch())) { $f['job'] = $o['title']; $f['company'] = $o['company']; $fromOffer = true; }

$letter = ''; $error = ''; $info = ''; $variant = 0; $ai = ai_active(); $errors = []; $proposals = []; $dic = !empty(candidate_ent($u)['dictation']);

// Étape affichée : 2 = aperçu et téléchargement ; 1 = écrire (ou modifier le texte déjà enregistré).
$step = get('etape', 1) === '2' ? 2 : 1;
if (!is_post() && get('etape', 1) === '' && $existing !== '' && !$fromOffer && get('nouvelle', 1) === '' && get('modifier', 1) === '') $step = 2;
if ($step === 2 && $existing === '' && !is_post()) $step = 1;
if (!is_post() && get('modifier', 1) === '1' && $existing !== '') {
    $letter = $existing;
    foreach (['job', 'company', 'city', 'type', 'subject', 'signature', 'role', 'ref', 'attachments'] as $k) if (!empty($saved[$k])) $f[$k] = (string)$saved[$k];
    if (!empty($saved['date'])) $f['date'] = (string)$saved['date'];
    if (!empty($saved['senderName'])) $f['sender_name'] = (string)$saved['senderName'];
    if (!empty($saved['recipient'])) $f['recipient'] = (string)$saved['recipient'];
    if (!empty($saved['senderContact'])) foreach (preg_split('/\R/', (string)$saved['senderContact']) as $c) { $c = trim($c); if ($c === '') continue; if (strpos($c, '@') !== false) $f['sender_email'] = $c; else $f['sender_phone'] = $c; }
    if (!isset(LETTER_KINDS[$f['type']])) $f['type'] = 'emploi';
}

if (is_post()) {
    check_post();
    foreach ($keys as $k => $max) $f[$k] = post($k, $max);
    $f['type'] = pick($f['type'], array_keys(LETTER_KINDS), 'emploi'); $f['tone'] = pick($f['tone'], array_keys(LETTER_TONES), 'sobre'); $f['gender'] = pick($f['gender'], ['f', 'm'], '');
    $f['closing'] = pick($f['closing'], array_keys(letter_closings()), 'auto');
    $variant = min(99, max(0, (int)post('variant', 3)));
    $action = post('action', 10);
    $writing = in_array($action, ['local', 'other', 'ai', 'dictee'], true);
    if ($writing) {
        // Les champs de l'en-tête se complètent seuls pour écrire ; ils sont contrôlés avant de passer à l'aperçu.
        if ($f['subject'] === '') $f['subject'] = letter_default_subject($f);
        if ($f['signature'] === '') $f['signature'] = $f['sender_name'];
        if ($f['date'] === '') $f['date'] = date('Y-m-d');
    }
    if ($action === 'save') {
        $letter = post('letter', 6000);
        $errors = letter_required($f, $letter);
        if ($letter === '') $error = 'La lettre est vide.';
        elseif ($errors) $error = 'Il manque quelques informations obligatoires pour une lettre professionnelle. Les champs concernés sont en rouge.';
        elseif (($qm = letter_quota_message($u, $f['company'], $f['job'])) !== null) $error = $qm;
        elseif (save_letter_to_workspace($u, $f, $letter)) redirect('app/lettres.php?etape=2');
        else $error = 'Impossible d’enregistrer la lettre pour le moment. Réessayez dans un instant.';
    } elseif ($action === 'use') {
        // Une proposition choisie après la dictée : elle a déjà été comptée comme lettre du mois.
        $letter = post('letter', 6000);
        if ($letter === '') $error = 'Cette proposition est vide.';
    } elseif ($f['job'] === '' || $f['company'] === '') {
        $error = 'Indiquez au moins le poste visé et l’entreprise.';
        $errors = array_filter(['job' => $f['job'] === '' ? 'Indiquez le poste visé.' : null, 'company' => $f['company'] === '' ? 'Indiquez l’entreprise.' : null]);
    } elseif ($action === 'dictee' && !$dic) {
        $error = 'La dictée vocale fait partie de la formule Premium.';
    } elseif ($action === 'dictee' && mb_strlen(trim($f['transcript'])) < 40) {
        $error = 'Parlez ou écrivez un peu plus (au moins deux ou trois phrases) : pourquoi cette entreprise, ce que vous avez fait, ce que vous savez faire.';
        $errors = ['transcript' => 'Trop court pour écrire une lettre.'];
    } elseif (($qm = letter_quota_message($u, $f['company'], $f['job'])) !== null) {
        $error = $qm;
    } elseif ($action === 'dictee') {
        $r = dictation_proposals($f, $f['transcript']); $proposals = $r['proposals'];
        letter_usage_record($u, $f['company'], $f['job']);
        $info = 'Voici trois versions écrites à partir de ce que vous avez dit. Rien n’est inventé : chaque phrase vient de votre dictée. Choisissez-en une, vous pourrez la modifier.';
    } elseif ($action === 'ai' && $ai) {
        $limit = max(1, (int)(cfg()['ai_daily_limit'] ?? 10));
        if (!allow_rate('ai|' . $id, $limit, 86400)) $error = "Limite de $limit rédactions par IA atteinte aujourd’hui.";
        else try { $letter = ai_letter(cfg(), $f); } catch (Throwable $ex) { error_log('Innovate IA : ' . $ex->getMessage()); $info = 'L’IA n’a pas répondu : voici la version du rédacteur intégré.'; }
        if (!$error && $letter === '') $letter = writer_letter($f, $variant);
    } else {
        if ($action === 'other') $variant++;
        $letter = writer_letter($f, $variant);
    }
    $step = 1;
    // Une lettre est comptée dès qu'elle est écrite, pas seulement quand elle est enregistrée.
    if ($letter !== '' && $error === '' && !in_array($action, ['save', 'use'], true)) letter_usage_record($u, $f['company'], $f['job']);
}

app_start('Mes lettres', 'lettres');
$labels = ['Écrire ma lettre', 'Aperçu et téléchargement'];
echo steps($labels, $step);

if ($step === 2): ?>
<?= intro('Voici votre lettre mise en page, telle qu’elle sera téléchargée. Choisissez un style, vérifiez, puis téléchargez-la en PDF ou en Word.') ?>
<div class="row actions-top">
  <a class="btn btn-ghost btn-sm" href="lettres.php?modifier=1"><?= icon('pen-line') ?>Modifier le texte</a>
  <a class="btn btn-ghost btn-sm" href="lettres.php?nouvelle=1"><?= icon('plus') ?>Écrire une autre lettre</a>
</div>
<div class="frame-wrap" data-frame-wrap>
  <p class="frame-loading" role="status"><span class="spin" aria-hidden="true"></span>Ouverture de l’aperçu…</p>
  <iframe class="frame" data-editor title="Aperçu de la lettre" src="<?= url('atelier.php') ?>?embed=1&amp;v=<?= INV_ASSET_VERSION ?>#/lettre/apercu"></iframe>
</div>
<?php page_end(); return; endif;

echo alert($error) . alert($info, 'info');
$errList = array_values(array_unique(array_filter($errors)));
if ($errList && $error !== '') echo '<div class="alert error" role="alert">' . icon('triangle-alert') . '<span><b>À compléter :</b> ' . e(implode(' ', $errList)) . '</span></div>';
if (($lmax = candidate_ent($u)['lettersPerMonth']) !== null) {
    $lleft = max(0, (int)$lmax - count(letters_this_month($u)));
    echo '<p class="muted small">Votre formule : ' . $lleft . ' lettre' . ($lleft > 1 ? 's' : '') . ' restante' . ($lleft > 1 ? 's' : '') . ' ce mois-ci sur ' . (int)$lmax . '. <a href="abonnement.php">Plus de lettres avec Essentiel (5 par mois) ou Premium (illimitées)</a>.</p>';
}
echo intro($letter !== '' ? 'Relisez votre lettre et modifiez-la comme vous voulez. Quand elle vous plaît, passez à l’aperçu.' : 'Répondez à quelques questions ou dictez vos idées : Innovate écrit la lettre pour vous. Vous pourrez ensuite la modifier.');

$hidden = function (array $f, array $skip = []) { $h = ''; foreach ($f as $k => $v) if (!in_array($k, $skip, true)) $h .= '<input type="hidden" name="' . e($k) . '" value="' . e($v) . '">'; return $h; };

if ($proposals): ?>
<section class="panel proposals" aria-labelledby="prop-title"><h2 id="prop-title"><?= icon('sparkles') ?>Trois propositions pour vous</h2>
  <p class="muted">Même contenu, trois façons de le dire. Lisez-les, choisissez celle qui vous ressemble : vous pourrez la modifier ensuite.</p>
  <div class="prop-grid">
  <?php foreach ($proposals as $pr): ?>
    <form method="post" class="prop-card"><?= csrf_field() ?><input type="hidden" name="variant" value="<?= $variant ?>"><?= $hidden($f, ['transcript']) ?><input type="hidden" name="letter" value="<?= e($pr['text']) ?>">
      <h3><?= e($pr['label']) ?></h3><p class="small muted"><?= e($pr['about']) ?></p>
      <pre class="prop-text"><?= e($pr['text']) ?></pre>
      <button class="btn btn-primary btn-block" name="action" value="use"><?= icon('circle-check') ?>Utiliser cette version</button>
    </form>
  <?php endforeach; ?>
  </div>
</section>
<?php endif;

if ($letter !== ''): ?>
<form method="post" class="panel letter-result"><?= csrf_field() ?><input type="hidden" name="variant" value="<?= $variant ?>">
  <?= $hidden($f) ?>
  <h2><?= icon('file-text') ?>Votre lettre</h2>
  <label class="field<?= isset($errors['letter']) ? ' has-error' : '' ?>"><span class="small muted">Modifiez librement : ajoutez vos mots, retirez ce que vous ne diriez pas. Elle doit commencer par la formule d’appel et finir par une formule de politesse.</span><textarea name="letter" id="letter" class="tall" data-style-source maxlength="6000"<?= isset($errors['letter']) ? ' aria-invalid="true" aria-describedby="err-letter"' : '' ?>><?= e($letter) ?></textarea><?= isset($errors['letter']) ? '<small class="err" id="err-letter" role="alert">' . e($errors['letter']) . '</small>' : '' ?></label>
  <div class="row"><button class="btn btn-primary btn-lg" name="action" value="save"><?= icon('arrow-right') ?>Continuer : voir l’aperçu</button>
    <button type="button" class="btn btn-ghost" data-copy="#letter"><?= icon('copy') ?>Copier le texte</button>
    <button class="btn btn-ghost" name="action" value="other" data-confirm="Remplacer ce texte par une autre version ? Vos modifications seront perdues."><?= icon('refresh-cw') ?>Autre version</button></div>
</form>
<details class="panel naturalness"><summary><?= icon('sparkles') ?>Conseils pour que le texte sonne naturel</summary><div data-style-result><p class="muted">Activez JavaScript pour voir les conseils.</p></div>
  <p class="small muted">Ces conseils portent sur le style. Ils ne prédisent pas le résultat d’un détecteur d’IA : aucun outil ne peut le garantir. Votre relecture fait la différence.</p></details>
<?php endif;

$E = $errors; $headerErr = (bool)array_intersect_key($E, array_flip(['sender_name', 'sender_phone', 'sender_email', 'city', 'date', 'subject', 'recipient', 'signature']));
?>
<details class="panel more-form" <?= ($letter === '' && !$proposals) || $E ? 'open' : '' ?>><summary><?= icon('pen-line') ?><?= $letter === '' ? 'Mes réponses' : 'Modifier mes réponses et réécrire' ?></summary>
<form method="post" novalidate><?= csrf_field() ?><input type="hidden" name="variant" value="<?= $variant ?>">
  <button type="submit" name="action" value="local" class="sr-only" tabindex="-1" aria-hidden="true">Écrire ma lettre</button>
  <p class="muted">Plus vos faits sont précis, plus la lettre sonne comme vous. Rien n’est inventé. Les champs avec <b>*</b> sont obligatoires pour une lettre professionnelle.</p>
  <div class="form-grid">
    <?= lfield('Poste visé *', 'job', $f['job'], 'required maxlength="140" placeholder="Assistant comptable"', '', $E) ?><?= lfield('Entreprise destinataire *', 'company', $f['company'], 'required maxlength="140"', '', $E) ?>
  </div>

  <div class="dictee panel-soft" data-dictee>
    <h3><?= icon('mic') ?>Dicter ma lettre <span class="pill s-interview">Premium</span></h3>
<?php if ($dic): ?>
    <p class="muted small">Appuyez sur le micro et parlez comme à un recruteur : pourquoi cette entreprise, ce que vous avez fait, ce que vous savez faire, quand vous êtes disponible. Innovate en tire trois versions de lettre. Vous pouvez aussi écrire ou coller vos idées ici.</p>
    <div class="row"><button type="button" class="btn btn-ghost" data-dictee-start aria-pressed="false"><?= icon('mic') ?><span data-dictee-label>Commencer à parler</span></button><span class="small muted" data-dictee-status role="status" aria-live="polite"></span></div>
    <label class="field<?= isset($E['transcript']) ? ' has-error' : '' ?>"><span class="sr-only">Ce que vous avez dit</span><textarea name="transcript" rows="6" maxlength="4000" placeholder="Ex. : Je voudrais travailler chez vous parce que j’ai vu que votre cabinet accompagne les petits commerçants. J’ai tenu la caisse d’une boutique pendant deux ans… Je suis disponible immédiatement."<?= isset($E['transcript']) ? ' aria-invalid="true"' : '' ?>><?= e($f['transcript']) ?></textarea><?= isset($E['transcript']) ? '<small class="err" role="alert">' . e($E['transcript']) . '</small>' : '' ?></label>
    <div class="row"><button class="btn btn-primary" name="action" value="dictee"><?= icon('sparkles') ?>Écrire 3 propositions</button></div>
    <p class="small muted">Le son est traité par le service de reconnaissance vocale de votre navigateur (par exemple Google pour Chrome) : Innovate ne reçoit jamais l’audio, seulement le texte affiché ci-dessus, et seulement quand vous cliquez sur « Écrire 3 propositions ». Le texte est mis en forme par des règles d’écriture, pas par une IA : il n’ajoute aucun fait.</p>
<?php else: ?>
    <p class="muted small"><?= icon('lock') ?> Parlez au lieu d’écrire : Innovate range vos phrases (pourquoi cette entreprise, expérience, atouts, disponibilité) et propose trois versions de lettre. Cette fonction fait partie de la formule Premium.</p>
    <div class="row"><a class="btn btn-ghost" href="<?= e(url('app/abonnement.php')) ?>"><?= icon('credit-card') ?>Voir la formule Premium</a></div>
<?php endif; ?>
  </div>

  <fieldset class="letter-head<?= $headerErr ? ' has-errors' : '' ?>"><legend><?= icon('file-text') ?>En-tête de la lettre</legend>
    <div class="form-grid">
      <?= lfield('Votre nom *', 'sender_name', $f['sender_name'], 'maxlength="80" autocomplete="name"', '', $E) ?>
      <?= lfield('Téléphone *', 'sender_phone', $f['sender_phone'], 'type="tel" maxlength="40" autocomplete="tel"', 'Téléphone ou e-mail : au moins un des deux.', $E) ?>
      <?= lfield('E-mail', 'sender_email', $f['sender_email'], 'type="email" maxlength="120" autocomplete="email"', '', $E) ?>
      <?= lfield('Ville *', 'city', $f['city'], 'maxlength="80" autocomplete="address-level2"', '', $E) ?>
      <?= lfield('Date *', 'date', $f['date'], 'type="date"', '', $E) ?>
      <?= lfield('Formule d’appel *', 'recipient', $f['recipient'], 'maxlength="80" placeholder="Madame, Monsieur"', 'Ou le nom du recruteur : « Madame Koné ».', $E) ?>
      <div class="full"><?= lfield('Objet *', 'subject', $f['subject'], 'maxlength="160" placeholder="Candidature au poste d’assistant comptable"', 'Laissé vide, il est rempli à partir du poste.', $E) ?></div>
      <?= select('Formule de politesse *', 'closing', letter_closings(trim($f['recipient']) ?: 'Madame, Monsieur'), $f['closing']) ?>
      <?= lfield('Signature *', 'signature', $f['signature'], 'maxlength="80"', 'Souvent votre nom.', $E) ?>
    </div>
    <details class="more"><summary>Facultatif : destinataire, référence, pièces jointes</summary>
      <div class="form-grid">
        <?= lfield('Poste du destinataire', 'role', $f['role'], 'maxlength="100" placeholder="Responsable des ressources humaines"', '', $E) ?>
        <?= lfield('Référence de l’offre', 'ref', $f['ref'], 'maxlength="60" placeholder="Réf. RH-2026-14"', '', $E) ?>
        <div class="full"><?= lfield('Pièces jointes', 'attachments', $f['attachments'], 'maxlength="200" placeholder="CV, copie du diplôme"', 'Elles sont listées en bas de la lettre (« P.J. : … »).', $E) ?></div>
      </div>
    </details>
  </fieldset>

  <div class="form-grid">
    <div class="full">
    <?= area('Pourquoi cette entreprise ? (un fait précis)', 'why', $f['why'], 'maxlength="400"', 'Ex. : J’ai vu que votre agence de Yopougon accompagne les petits commerçants.') ?>
    <?= area('Une expérience ou un projet concret', 'exp1', $f['exp1'], 'maxlength="500"', 'Ex. : Pendant 6 mois, j’ai tenu la caisse d’une boutique et fait l’inventaire chaque semaine.') ?>
    </div>
  </div>
  <details class="more"><summary>Ajouter des détails (facultatif)</summary>
    <div class="form-grid">
      <?= select('Type de lettre', 'type', LETTER_KINDS, $f['type']) ?><?= select('Ton', 'tone', LETTER_TONES, $f['tone']) ?>
      <?= select('Accord des phrases', 'gender', ['' => 'Neutre', 'f' => 'Féminin', 'm' => 'Masculin'], $f['gender']) ?><?= field('Disponibilité', 'availability', $f['availability'], 'maxlength="80" placeholder="immédiatement"') ?>
      <div class="full">
      <?= area('Un deuxième exemple', 'exp2', $f['exp2'], 'maxlength="500"') ?>
      <?= field('Compétences, séparées par des virgules', 'skills', $f['skills'], 'maxlength="300" placeholder="Excel, tenue de caisse, accueil"') ?>
      <?= area('Ce que vous voulez leur apporter', 'bring', $f['bring'], 'maxlength="400"') ?>
      </div>
    </div>
  </details>
  <?php if ($letter !== ''): ?><input type="hidden" name="letter" value="<?= e($letter) ?>"><?php endif; ?>
  <div class="row"><?php if ($letter !== ''): ?><button class="btn btn-primary btn-lg" name="action" value="save"><?= icon('arrow-right') ?>Mettre à jour l’en-tête et continuer</button><?php endif; ?><button class="btn <?= $letter === '' ? 'btn-primary' : 'btn-ghost' ?> btn-lg" name="action" value="local" <?= $letter === '' ? '' : 'data-confirm="Réécrire la lettre ? Votre texte actuel sera remplacé."' ?>><?= icon('pen-line') ?><?= $letter === '' ? 'Écrire ma lettre' : 'Réécrire ma lettre' ?></button>
  <?php if ($ai): ?><button class="btn btn-ghost btn-lg" name="action" value="ai"><?= icon('sparkles') ?>Écrire avec l’IA</button><?php endif; ?></div>
  <?php if ($ai): ?><p class="small muted" style="margin-top:10px">Avec « Écrire avec l’IA », les informations de ce formulaire sont transmises au fournisseur d’IA.</p><?php endif; ?>
</form></details>
<script src="<?= e(asset('js/dictee.js')) ?>" defer></script>
<?php page_end();
