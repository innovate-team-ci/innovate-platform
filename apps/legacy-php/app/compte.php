<?php
define('INV_BASE', '../');
require __DIR__ . '/../inc/boot.php';
$u = require_login(); $id = (int)$u['id'];
$error = ''; $code = null;
if (is_post()) {
    check_post();
    $raw = function ($k) { return is_string($_POST[$k] ?? null) ? $_POST[$k] : ''; };
    $action = post('action', 12);
    try {
        if ($action === 'password') { inv_route_password(db(), cfg(), (object)['current' => $raw('current'), 'next' => $raw('next')]); redirect('app/compte.php?m=password'); }
        if ($action === 'code') $code = inv_route_recovery_code(db(), cfg(), (object)['password' => $raw('password')])['recoveryCode'];
        if ($action === 'export') {
            inv_confirm_password(db(), $u, $raw('password'));
            $out = ['compte' => inv_public_user($u), 'profil' => profile_of($id), 'profil_public' => talent_of($id), 'atelier' => workspace_of($id),
                'candidatures' => q('SELECT * FROM job_applications WHERE user_id=?', [$id])->fetchAll(), 'notifications' => q('SELECT title,body,created_at FROM user_notifications WHERE user_id=?', [$id])->fetchAll()];
            ob_end_clean(); header('Content-Type: application/json; charset=utf-8'); header('Content-Disposition: attachment; filename="mes-donnees-innovate.json"');
            echo json_encode($out, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT); exit;
        }
        if ($action === 'delete') {
            if (is_admin()) $error = 'Le compte administrateur ne peut pas être supprimé ici.';
            else { inv_route_delete_account(db(), cfg(), (object)['password' => $raw('password')]); redirect('index.php'); }
        }
    } catch (InvError $e) { $error = error_message($e); }
}
app_start('Mon compte', 'compte'); flash(); echo alert($error);
?>
<?php if ($code): ?><div class="panel"><h2>Nouveau code de récupération</h2><div class="code-box" id="code"><?= e($code) ?></div><button type="button" class="btn btn-ghost" data-copy="#code">Copier</button></div><?php endif; ?>
<div class="panel"><h2><?= icon('user') ?><?= e($u['name']) ?></h2><p class="muted"><?= e($u['email']) ?> · <?= e(access_label($u)) ?></p>
  <div class="row"><?php if (($u['role'] ?? '') === 'recruiter'): ?><a class="btn btn-ghost btn-sm" href="../recruteur/organisation.php"><?= icon('building-2') ?>Mon organisation</a><?php else: ?><a class="btn btn-ghost btn-sm" href="profil.php"><?= icon('user') ?>Mon profil</a><?php endif; ?><a class="btn btn-ghost btn-sm" href="<?= ($u['role'] ?? '') === 'recruiter' ? '../recruteur/abonnement.php' : 'abonnement.php' ?>"><?= icon('credit-card') ?>Abonnement</a><a class="btn btn-ghost btn-sm" href="notifications.php"><?= icon('bell') ?>Notifications</a><a class="btn btn-ghost btn-sm" href="../deconnexion.php"><?= icon('log-out') ?>Se déconnecter</a></div></div>
<div class="cards-2">
<form method="post" class="panel"><?= csrf_field() ?><h2><?= icon('lock') ?>Mot de passe</h2><?= field('Mot de passe actuel', 'current', '', 'type="password" required autocomplete="current-password"') ?><?= field('Nouveau mot de passe', 'next', '', 'type="password" required minlength="8" maxlength="72" autocomplete="new-password"') ?><button class="btn btn-primary" name="action" value="password">Modifier</button></form>
<form method="post" class="panel"><?= csrf_field() ?><h2><?= icon('key-round') ?>Code de récupération</h2><p class="muted">Générez-en un nouveau si vous avez perdu le vôtre.</p><?= field('Mot de passe', 'password', '', 'type="password" required autocomplete="current-password"') ?><button class="btn btn-ghost" name="action" value="code">Nouveau code</button></form>
<form method="post" class="panel"><?= csrf_field() ?><h2><?= icon('download') ?>Mes données</h2><p class="muted">Téléchargez tout ce qu’Innovate conserve sur votre compte.</p><?= field('Mot de passe', 'password', '', 'type="password" required autocomplete="current-password"') ?><button class="btn btn-ghost" name="action" value="export" data-keep>Télécharger</button></form>
<form method="post" class="panel" data-confirm="Supprimer définitivement votre compte et toutes vos données ?"><?= csrf_field() ?><h2><?= icon('trash-2') ?>Supprimer mon compte</h2><p class="muted">Action définitive : CV, lettres, candidatures et profil public sont effacés.</p><?= field('Mot de passe', 'password', '', 'type="password" required autocomplete="current-password"') ?><button class="btn btn-danger" name="action" value="delete">Supprimer</button></form>
</div>
<?php page_end();
