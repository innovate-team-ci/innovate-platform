<?php
require __DIR__ . '/inc/boot.php';
$subjects = ['aide' => 'Assistance sur mon compte', 'recruter' => 'Je recrute', 'tarifs' => 'Tarifs et abonnements', 'partenariat' => 'Partenariat', 'donnees' => 'Mes données personnelles', 'signalement' => 'Signaler une annonce ou un abus', 'autre' => 'Autre'];
$u = current_user(); $error = ''; $sent = false;
$v = ['name' => $u['name'] ?? '', 'email' => $u['email'] ?? '', 'subject' => pick(get('sujet', 20), array_keys($subjects), 'aide'), 'message' => ''];
if (is_post()) {
    need_db(); check_post();
    foreach (['name' => 120, 'email' => 190, 'subject' => 20, 'message' => 4000] as $k => $max) $v[$k] = post($k, $max);
    $v['subject'] = pick($v['subject'], array_keys($subjects), 'autre');
    if (post('website', 100) !== '') $sent = true; // piège à robots
    elseif ($v['name'] === '' || !filter_var($v['email'], FILTER_VALIDATE_EMAIL) || strlen($v['message']) < 10) $error = 'Indiquez votre nom, une adresse e-mail valide et un message d’au moins 10 caractères.';
    elseif (!allow_rate('contact|' . inv_client_ip(), 6, 3600)) $error = 'Trop de messages envoyés. Réessayez plus tard.';
    else {
        q("INSERT INTO contact_messages (name,email,subject,message,status,created_at) VALUES (?,?,?,?,'new',?)", [$v['name'], $v['email'], $subjects[$v['subject']], $v['message'], time()]);
        notify_admins('Nouveau message : ' . $subjects[$v['subject']], $v['name'], 'admin/messages.php');
        $sent = true;
    }
}
page_start('Contact', ['active' => 'contact', 'cta' => false, 'desc' => 'Contacter l’équipe Innovate : assistance, recrutement, partenariat, données personnelles.']);
$wa = setting('social_whatsapp'); $mail = setting('contact_email'); $tel = setting('contact_phone');
echo page_head('Contact et assistance', 'Une question, un blocage, un besoin de recrutement ? Écrivez-nous.', ['eyebrow' => 'Contact']);
?>
<section class="wrap">
<?php if ($sent): ?>
  <div class="panel center narrow" style="margin-inline:auto"><h2><?= icon('circle-check') ?>Message envoyé</h2><p class="muted">Merci. L’équipe vous répondra à l’adresse indiquée.</p><div class="row" style="justify-content:center"><a class="btn btn-primary" href="index.php">Retour à l’accueil</a><a class="btn btn-ghost" href="aide.php">Voir l’aide</a></div></div>
<?php else: ?>
  <div class="contact-grid">
    <form method="post" class="panel"><?= csrf_field() ?>
      <?= alert($error) ?>
      <div class="form-grid"><?= field('Votre nom', 'name', $v['name'], 'required maxlength="120" autocomplete="name"') ?><?= field('Votre e-mail', 'email', $v['email'], 'type="email" required maxlength="190" autocomplete="email"') ?>
      <div class="full"><?= select('Sujet', 'subject', $subjects, $v['subject']) ?><?= area('Message', 'message', $v['message'], 'required minlength="10" maxlength="4000"') ?></div></div>
      <label class="hp" aria-hidden="true">Site web<input name="website" tabindex="-1" autocomplete="off"></label>
      <button class="btn btn-primary btn-lg"><?= icon('send') ?>Envoyer</button>
      <p class="small muted" style="margin-top:10px">Ces informations servent uniquement à vous répondre. <a href="confidentialite.php">Confidentialité</a></p>
    </form>
    <aside class="contact-side">
      <div class="panel"><h2><?= icon('circle-help') ?>Avant d’écrire</h2><p class="muted">La réponse est peut-être déjà dans l’aide : compte, CV, candidatures, données.</p><a class="btn btn-ghost btn-block" href="aide.php">Ouvrir l’aide</a></div>
      <?php if ($mail || $tel || $wa): ?><div class="panel"><h2><?= icon('headset') ?>Autres moyens</h2>
        <?php if ($mail): ?><p class="contact-line"><?= icon('mail') ?><a href="mailto:<?= e($mail) ?>"><?= e($mail) ?></a></p><?php endif; ?>
        <?php if ($tel): ?><p class="contact-line"><?= icon('phone') ?><a href="tel:<?= e(preg_replace('/[^\d+]/', '', $tel)) ?>"><?= e($tel) ?></a></p><?php endif; ?>
        <?php if ($wa && preg_match('#^https://#', $wa)): ?><p><a class="btn btn-ghost btn-block" href="<?= e($wa) ?>" target="_blank" rel="noopener noreferrer"><?= social_icon('whatsapp') ?> WhatsApp</a></p><?php endif; ?>
      </div><?php endif; ?>
    </aside>
  </div>
<?php endif; ?>
</section>
<?php page_end();
