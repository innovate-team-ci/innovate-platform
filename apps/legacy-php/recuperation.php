<?php
require __DIR__ . '/inc/boot.php';
need_db();
$error = ''; $email = ''; $code = null;
if (is_post()) {
    check_post();
    $email = post('email', 190);
    try {
        $r = inv_route_recover(db(), cfg(), (object)['email' => $email, 'code' => post('code', 100), 'password' => is_string($_POST['password'] ?? null) ? $_POST['password'] : '']);
        $code = $r['recoveryCode'];
    } catch (InvError $e) { $error = error_message($e); }
}
page_start('Mot de passe oublié', ['noindex' => true, 'cta' => false]);
?>
<section class="wrap auth-grid">
  <div class="panel">
<?php if ($code): ?>
  <h1>Mot de passe changé</h1><p>Voici votre <b>nouveau</b> code de récupération. L’ancien ne fonctionne plus.</p>
  <div class="code-box" id="code"><?= e($code) ?></div>
  <div class="row"><button type="button" class="btn btn-ghost" data-copy="#code">Copier le code</button><a class="btn btn-primary" href="connexion.php">Continuer</a></div>
<?php else: ?>
  <h1>Mot de passe oublié</h1><p class="muted">Utilisez le code de récupération reçu à l’inscription.</p>
  <?= alert($error) ?>
  <form method="post"><?= csrf_field() ?>
    <?= field('Adresse e-mail', 'email', $email, 'type="email" required maxlength="190"') ?>
    <?= field('Code de récupération', 'code', '', 'required maxlength="40" autocomplete="off" placeholder="XXXX-XXXX-XXXX-XXXX"') ?>
    <?= field('Nouveau mot de passe', 'password', '', 'type="password" required minlength="8" maxlength="72" autocomplete="new-password"') ?>
    <button class="btn btn-primary btn-lg btn-block">Changer le mot de passe</button>
  </form>
  <p class="small" style="margin-top:14px">Code perdu ? <a href="contact.php">Écrivez à l’assistance</a>.</p>
<?php endif; ?>
</div>
  <aside class="auth-aside">
    <h2>Comment ça marche</h2>
    <ul class="ticks"><li><?= icon('key-round') ?>Entrez votre e-mail et le code reçu à l’inscription</li><li><?= icon('lock') ?>Choisissez un nouveau mot de passe</li><li><?= icon('circle-check') ?>Un nouveau code vous est remis : notez-le</li></ul>
    <p class="note">Code perdu ? <a href="contact.php?sujet=aide">L’assistance</a> peut vous aider depuis l’adresse e-mail de votre compte.</p>
  </aside>
</section>
<?php page_end();
