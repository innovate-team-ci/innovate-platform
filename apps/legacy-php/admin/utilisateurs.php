<?php
define('INV_BASE', '../');
require __DIR__ . '/../inc/boot.php';
$admin = require_admin();
$error = ''; $code = null; $codeFor = '';
if (is_post()) {
    check_post();
    $uid = (int)post('id', 12); $action = post('action', 12);
    $t = q("SELECT * FROM users WHERE id=? AND role<>'super_admin'", [$uid])->fetch();
    if ($t) {
        if ($action === 'suspend') { q("UPDATE users SET account_status='suspended' WHERE id=?", [$uid]); q('DELETE FROM sessions WHERE user_id=?', [$uid]); audit('user.suspended', 'Compte suspendu : ' . $t['name'], $uid); redirect('admin/utilisateurs.php?m=saved'); }
        if ($action === 'activate') { q("UPDATE users SET account_status='active' WHERE id=?", [$uid]); audit('user.activated', 'Compte réactivé : ' . $t['name'], $uid); redirect('admin/utilisateurs.php?m=saved'); }
        if ($action === 'trial') {
            $days = max(1, min(90, (int)setting('trial_days', '7')));
            q("UPDATE users SET trial_ends_at=? WHERE id=?", [max(time(), (int)$t['trial_ends_at']) + $days * 86400, $uid]);
            notify($uid, 'Essai prolongé de ' . $days . ' jours', '', 'account', home_for($t)); audit('user.trial', 'Essai prolongé : ' . $t['name'], $uid); redirect('admin/utilisateurs.php?m=saved');
        }
        if ($action === 'subscribe') {
            // Paiement reçu hors du site (espèces, virement…) : l'administrateur choisit la formule et la durée.
            $plan = plan_of(post('plan', 40)); $per = pick(post('periode', 6), array_keys(PERIODS), 'month');
            if (!$plan || is_free_plan($plan['code'])) $error = 'Choisissez une formule.';
            else { $end = activate_plan($uid, $plan['code'], $per); notify($uid, 'Abonnement activé', $plan['name'] . ' jusqu’au ' . fmt_date($end) . '. Merci pour votre confiance.', 'account', home_for($t)); audit('user.subscribed', $plan['name'] . ' activée : ' . $t['name'], $uid); redirect('admin/utilisateurs.php?m=saved'); }
        }
        if ($action === 'code') {
            // Mot de passe et code perdus : l'administrateur confirme son identité, puis remet un nouveau code en main propre.
            try {
                inv_confirm_password(db(), $admin, is_string($_POST['admin_password'] ?? null) ? $_POST['admin_password'] : '');
                $code = inv_make_code(); $codeFor = $t['name'] . ' (' . $t['email'] . ')';
                q('UPDATE users SET recovery_hash=? WHERE id=?', [password_hash(inv_normalize_code($code), PASSWORD_DEFAULT), $uid]);
                audit('user.recovery_reset', 'Code de récupération régénéré : ' . $t['name'], $uid);
            } catch (InvError $e) { $error = error_message($e); }
        }
    }
}
$s = get('q', 80); $args = []; $conds = []; $roleF = pick(get('role', 12), ['candidate', 'recruiter'], '');
if ($s !== '') { $like = '%' . addcslashes($s, '%_\\') . '%'; $conds[] = '(u.name LIKE ? OR u.email LIKE ?)'; array_push($args, $like, $like); }
if ($roleF) { $conds[] = 'u.role=?'; $args[] = $roleF; }
$where = $conds ? ' WHERE ' . implode(' AND ', $conds) : '';
$allPlans = q("SELECT code,name FROM plans WHERE code NOT IN ('free_trial','free_candidate','free_recruiter') ORDER BY audience, sort_order")->fetchAll();
$per = 25; $page = max(1, (int)get('page', 5)); $total = count_of('SELECT COUNT(*) FROM users u' . $where, $args);
$rows = q('SELECT u.id,u.name,u.email,u.role,u.account_status,u.created_at,u.last_login_at,u.trial_ends_at,u.subscription_status,u.plan_code,u.plan_ends_at,p.phone,p.city,p.country FROM users u LEFT JOIN user_profiles p ON p.user_id=u.id' . $where . " ORDER BY u.created_at DESC, u.id DESC LIMIT $per OFFSET " . (($page - 1) * $per), $args)->fetchAll();
app_start('Utilisateurs', 'utilisateurs', true); flash(); echo alert($error);
?>
<?php if ($code): ?><div class="panel"><h2>Nouveau code pour <?= e($codeFor) ?></h2><p class="muted">Vérifiez l’identité de la personne avant de le lui donner. Il ne sera plus affiché.</p><div class="code-box" id="code"><?= e($code) ?></div><button type="button" class="btn btn-ghost" data-copy="#code">Copier</button></div><?php endif; ?>
<form class="row" method="get" style="margin-bottom:14px"><?= field('Rechercher (nom ou e-mail)', 'q', $s, 'type="search" maxlength="80"') ?><?= select('Type', 'role', ['candidate' => 'Candidats', 'recruiter' => 'Recruteurs'], $roleF, '', 'Tous') ?><button class="btn btn-primary btn-sm">Chercher</button><span class="muted"><?= $total ?> compte<?= $total > 1 ? 's' : '' ?></span></form>
<?php foreach ($rows as $r): $isAdmin = $r['role'] === 'super_admin'; ?>
<div class="panel"><div class="row between"><div><b><?= e($r['name']) ?></b><div class="meta"><?= e($r['email']) ?><?= $r['phone'] ? ' · ' . e($r['phone']) : '' ?></div></div>
<div><?php if ($isAdmin): ?><span class="pill s-interview">Administrateur</span><?php else: ?><?= status_pill($r['account_status'], ['active' => 'Actif', 'suspended' => 'Suspendu']) ?><span class="pill"><?= $r['role'] === 'recruiter' ? 'Recruteur' : 'Candidat' ?></span><span class="pill"><?= e(access_label($r)) ?></span><?php endif; ?></div></div>
<p class="meta">Inscrit le <?= fmt_date($r['created_at']) ?> · dernière connexion : <?= fmt_date($r['last_login_at']) ?></p>
<?php if (!$isAdmin): ?><details><summary>Gérer ce compte</summary><form method="post" class="row" style="margin-top:10px"><?= csrf_field() ?><input type="hidden" name="id" value="<?= (int)$r['id'] ?>">
  <?php if ($r['account_status'] === 'active'): ?><button class="btn btn-sm btn-danger" name="action" value="suspend" data-confirm="Suspendre ce compte ?">Suspendre</button><?php else: ?><button class="btn btn-sm btn-primary" name="action" value="activate">Réactiver</button><?php endif; ?>
  <button class="btn btn-sm btn-ghost" name="action" value="trial">Prolonger l’essai (+<?= (int)setting('trial_days', '7') ?> j)</button></form>
  <form method="post" class="row" style="margin-top:10px"><?= csrf_field() ?><input type="hidden" name="id" value="<?= (int)$r['id'] ?>"><?= select('Formule', 'plan', array_column($allPlans, 'name', 'code'), '', 'required', 'Choisir') ?><?= select('Durée', 'periode', ['week' => 'Une semaine', 'month' => 'Un mois', 'year' => 'Un an'], 'month') ?><button class="btn btn-sm btn-ghost" name="action" value="subscribe" data-confirm="Activer cette formule après réception du paiement ?">Activer la formule</button></form>
  <form method="post" class="row" style="margin-top:10px"><?= csrf_field() ?><input type="hidden" name="id" value="<?= (int)$r['id'] ?>"><?= field('Votre mot de passe administrateur', 'admin_password', '', 'type="password" required autocomplete="current-password"') ?><button class="btn btn-sm btn-ghost" name="action" value="code">Nouveau code de récupération</button></form></details><?php endif; ?></div>
<?php endforeach; ?>
<?php if ($total > $per): ?><p class="row"><?php if ($page > 1): ?><a class="btn btn-ghost" href="utilisateurs.php?<?= e(http_build_query(['q' => $s, 'page' => $page - 1])) ?>">Précédent</a><?php endif; ?><?php if ($page * $per < $total): ?><a class="btn btn-ghost" href="utilisateurs.php?<?= e(http_build_query(['q' => $s, 'page' => $page + 1])) ?>">Suivant</a><?php endif; ?></p><?php endif; ?>
<?php page_end();
