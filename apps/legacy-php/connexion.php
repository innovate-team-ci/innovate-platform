<?php
require __DIR__ . '/inc/boot.php';
need_db();
$next = safe_next(get('next', 80), '');
if (current_user()) redirect($next ?: home_for(current_user()));
$error = ''; $email = '';
if (is_post()) {
    check_post();
    $email = post('email', 190);
    try {
        $r = inv_route_login(db(), cfg(), (object)['email' => $email, 'password' => is_string($_POST['password'] ?? null) ? $_POST['password'] : '']);
        redirect($next ?: home_for(['role' => $r['user']['role']]));
    } catch (InvError $e) { $error = error_message($e); }
}
page_start('Se connecter', ['noindex' => true, 'cta' => false, 'desc' => 'Connectez-vous à votre espace Innovate.']);
?>
<section class="wrap auth-grid">
  <div class="panel">
    <h1>Se connecter</h1><p class="muted">Retrouvez vos CV, vos lettres et vos candidatures.</p>
    <?= alert($error) ?>
    <form method="post"><?= csrf_field() ?>
      <?= field('Adresse e-mail', 'email', $email, 'type="email" required autocomplete="username" maxlength="190"') ?>
      <?= field('Mot de passe', 'password', '', 'type="password" required autocomplete="current-password" maxlength="200"') ?>
      <button class="btn btn-primary btn-lg btn-block">Se connecter</button>
    </form>
    <p class="row between small" style="margin-top:14px"><a href="recuperation.php">Mot de passe oublié ?</a><a href="inscription.php">Créer un compte</a></p>
  </div>
  <aside class="auth-aside">
    <h2>Votre espace vous attend</h2>
    <ul class="ticks"><li><?= icon('circle-check') ?>Vos CV et vos lettres enregistrés</li><li><?= icon('circle-check') ?>Le suivi de vos candidatures</li><li><?= icon('circle-check') ?>Vos données restent privées</li></ul>
    <p class="note">Pas encore de compte ? <a href="inscription.php">Créez votre compte candidat</a> ou <a href="inscription.php?type=recruteur">votre compte recruteur</a>.</p>
  </aside>
</section>
<?php page_end();
