<?php
define('INV_BASE', '../');
require __DIR__ . '/../inc/boot.php';
$admin = require_admin();
if (is_post()) {
    check_post();
    $pid = (int)post('id', 10); $action = post('action', 10); $note = post('note', 250);
    $p = q('SELECT * FROM payments WHERE id=?', [$pid])->fetch();
    if (!$p) fail_page(404, 'Paiement introuvable', 'Cette ligne n’existe plus.');
    if ($p['status'] === 'pending' && $action === 'approve') {
        $end = activate_plan($p['user_id'], $p['plan_code'], $p['period'], $pid);
        if (!$end) redirect('admin/paiements.php?m=bad');
        q("UPDATE payments SET status='paid', paid_at=?, reviewed_by=?, reviewed_at=?, admin_note=? WHERE id=?", [time(), $admin['id'], time(), $note ?: null, $pid]);
        $pl = plan_of($p['plan_code']);
        notify($p['user_id'], 'Paiement validé', ($pl ? $pl['name'] : 'Votre formule') . ' est active jusqu’au ' . fmt_date($end) . '.', 'info', ((q('SELECT role FROM users WHERE id=?', [$p['user_id']])->fetchColumn() === 'recruiter') ? 'recruteur' : 'app') . '/abonnement.php');
        audit('payment.approved', 'Paiement validé : ' . money($p['amount'], $p['currency']) . ' (' . $p['plan_code'] . ')', $p['user_id']);
    } elseif ($p['status'] === 'pending' && $action === 'reject') {
        if ($note === '') redirect('admin/paiements.php?m=note');
        q("UPDATE payments SET status='rejected', reviewed_by=?, reviewed_at=?, admin_note=? WHERE id=?", [$admin['id'], time(), $note, $pid]);
        notify($p['user_id'], 'Paiement non validé', $note, 'info', ((q('SELECT role FROM users WHERE id=?', [$p['user_id']])->fetchColumn() === 'recruiter') ? 'recruteur' : 'app') . '/abonnement.php');
        audit('payment.rejected', 'Paiement refusé : ' . money($p['amount'], $p['currency']), $p['user_id']);
    }
    redirect('admin/paiements.php?m=saved');
}
$st = pick(get('statut', 10), array_keys(PAY_STATUS), '');
$rows = q('SELECT p.*, u.name, u.email, u.role FROM payments p JOIN users u ON u.id=p.user_id' . ($st ? ' WHERE p.status=?' : '') . " ORDER BY (p.status='pending') DESC, p.id DESC LIMIT 200", $st ? [$st] : [])->fetchAll();
$sum = (int)count_of("SELECT COALESCE(SUM(amount),0) FROM payments WHERE status='paid' AND paid_at>?", [strtotime(date('Y-m-01'))]);
$pending = count_of("SELECT COUNT(*) FROM payments WHERE status='pending'");
app_start('Paiements', 'paiements', true);
if (get('m', 5) === 'note') echo alert('Indiquez un motif : il sera transmis à la personne.'); elseif (get('m', 5) === 'bad') echo alert('Formule ou période inconnue : paiement non activé.'); else flash();
if (!paywall_active()): ?><div class="alert info" role="status"><?= icon('info') ?><span>Le paiement obligatoire est <b>inactif</b> : il s’active quand l’option est cochée dans <a href="parametres.php#paiement">Paramètres</a>, qu’au moins une formule a un prix et qu’un moyen de paiement est renseigné.</span></div><?php endif; ?>
<div class="cards-4 kpis"><div class="card kpi"><p class="muted">À vérifier</p><b><?= $pending ?></b><small>paiements en attente</small></div><div class="card kpi"><p class="muted">Encaissé ce mois</p><b><?= e(money($sum)) ?></b><small>paiements validés</small></div></div>
<p class="row"><a class="btn btn-sm <?= $st ? 'btn-ghost' : 'btn-primary' ?>" href="paiements.php">Tous</a><?php foreach (PAY_STATUS as $k => $label): ?><a class="btn btn-sm <?= $st === $k ? 'btn-primary' : 'btn-ghost' ?>" href="paiements.php?statut=<?= $k ?>"><?= e($label) ?></a><?php endforeach; ?></p>
<?php foreach ($rows as $p): $pl = plan_of($p['plan_code']); ?>
<div class="panel"><div class="row between"><h2><?= e($p['name']) ?> <small class="muted">· <?= $p['role'] === 'recruiter' ? 'Recruteur' : 'Candidat' ?></small></h2><?= status_pill($p['status'], PAY_STATUS) ?></div>
<p class="meta meta-text"><b><?= e(money($p['amount'], $p['currency'])) ?></b> · <?= e($pl ? $pl['name'] : $p['plan_code']) ?> · <?= e(isset(PERIODS[$p['period']]) ? PERIODS[$p['period']][0] : '') ?> · <?= e(PAY_METHODS[$p['provider']] ?? $p['provider']) ?> · réf. <b><?= e($p['reference']) ?></b> · depuis le <?= e($p['payer_phone']) ?> · <?= e(ago($p['created_at'])) ?> · <a href="mailto:<?= e($p['email']) ?>"><?= e($p['email']) ?></a></p>
<?php if ($p['status'] === 'pending'): ?><form method="post" class="row"><?= csrf_field() ?><input type="hidden" name="id" value="<?= (int)$p['id'] ?>"><label class="field inline"><span class="sr">Note</span><input name="note" maxlength="250" placeholder="Note ou motif (obligatoire pour refuser)"></label>
  <button class="btn btn-primary btn-sm" name="action" value="approve" data-confirm="Vérifiez la référence dans votre application Wave (ou Wave Business) avant de valider. Continuer ?"><?= icon('circle-check') ?>Valider et activer</button><button class="btn btn-ghost btn-sm" name="action" value="reject">Refuser</button></form>
<?php elseif ($p['admin_note']): ?><p class="small muted">Note : <?= e($p['admin_note']) ?></p><?php endif; ?></div>
<?php endforeach; if (!$rows) echo empty_state('wallet', 'Aucun paiement', 'Les paiements annoncés par les utilisateurs apparaîtront ici, à vérifier dans votre application Wave.'); page_end();
