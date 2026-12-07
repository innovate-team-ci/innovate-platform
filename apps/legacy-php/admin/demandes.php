<?php
define('INV_BASE', '../');
require __DIR__ . '/../inc/boot.php';
require_admin();
$id = (int)get('id', 10);
if ($id) {
    $r = q('SELECT * FROM contact_requests WHERE id=?', [$id])->fetch();
    if (!$r) redirect('admin/demandes.php');
    $talents = q('SELECT u.id,u.name,u.email,p.phone,t.headline,t.public_id,t.visible FROM contact_request_talents c JOIN users u ON u.id=c.talent_user_id LEFT JOIN user_profiles p ON p.user_id=u.id LEFT JOIN talent_profiles t ON t.user_id=u.id WHERE c.request_id=?', [$id])->fetchAll();
    $ref = 'INV-' . str_pad((string)$id, 4, '0', STR_PAD_LEFT);
    $error = '';
    if (is_post()) {
        check_post();
        $action = post('action', 12);
        if ($action === 'save') {
            $fee = post('fee_amount', 9); $fee = ctype_digit($fee) ? (int)$fee : null;
            $feeStatus = pick(post('fee_status', 16), array_keys(FEE_STATUS), 'none');
            if ($feeStatus !== 'none' && !$fee) $error = 'Indiquez le montant des frais.';
            else {
                q('UPDATE contact_requests SET status=?, fee_amount=?, fee_status=?, admin_note=?, updated_at=? WHERE id=?', [pick(post('status', 20), array_keys(REQUEST_STATUS), 'new'), $fee, $feeStatus, post('admin_note', 3000), time(), $id]);
                audit('request.updated', 'Demande ' . $ref . ' mise à jour');
                redirect('admin/demandes.php?id=' . $id . '&m=saved');
            }
        }
        if ($action === 'notify') {
            $text = post('notice', 600);
            if ($text === '') $error = 'Écrivez le message à envoyer.';
            else {
                foreach ($talents as $t) notify($t['id'], 'Un recruteur s’intéresse à votre profil', $text, 'recruiter', 'app/notifications.php');
                if ($r['status'] === 'new') q("UPDATE contact_requests SET status='in_progress', updated_at=? WHERE id=?", [time(), $id]);
                audit('request.notified', 'Candidats prévenus pour ' . $ref);
                redirect('admin/demandes.php?id=' . $id . '&m=sent');
            }
        }
        if ($action === 'delete') { q('DELETE FROM contact_requests WHERE id=?', [$id]); audit('request.deleted', 'Demande ' . $ref . ' supprimée'); redirect('admin/demandes.php?m=deleted'); }
    }
    app_start('Demande ' . $ref, 'demandes', true); flash(); echo alert($error);
    ?>
    <p><a href="demandes.php">← Toutes les demandes</a></p>
    <div class="split"><div>
      <div class="panel"><h2><?= icon('building-2') ?><?= e($r['company']) ?></h2><p><?= status_pill($r['status'], REQUEST_STATUS) ?> <span class="pill"><?= e($r['need']) ?></span><?php if (!empty($r['org_id'])): ?> <a class="pill" href="organisations.php?id=<?= (int)$r['org_id'] ?>">Organisation vérifiée · voir la fiche</a><?php endif; ?></p>
        <p><?= e($r['contact_name']) ?> · <a href="mailto:<?= e($r['email']) ?>?subject=<?= rawurlencode('Innovate — votre demande ' . $ref) ?>"><?= e($r['email']) ?></a><?= $r['phone'] ? ' · <a href="tel:' . e(preg_replace('/[^\d+]/', '', $r['phone'])) . '">' . e($r['phone']) . '</a>' : '' ?></p>
        <div class="offer-body"><?= e($r['message']) ?></div><p class="meta">Reçue le <?= fmt_date($r['created_at']) ?></p></div>
      <div class="panel"><h2><?= icon('users') ?>Profils demandés <span class="pill">Coordonnées réservées à l’équipe</span></h2><ul class="list"><?php foreach ($talents as $t): ?><li><b><?= e($t['name']) ?></b> — <?= e($t['headline']) ?><div class="meta"><a href="mailto:<?= e($t['email']) ?>"><?= e($t['email']) ?></a><?= $t['phone'] ? ' · ' . e($t['phone']) : '' ?><?php if ($t['public_id']): ?> · <a href="../talent.php?p=<?= e($t['public_id']) ?>">profil</a><?php endif; ?><?= $t['visible'] ? '' : ' · retiré du catalogue' ?></div></li><?php endforeach; ?></ul></div>
      <form method="post" class="panel"><?= csrf_field() ?><h2><?= icon('bell') ?>Prévenir ces candidats</h2><?= area('Notification', 'notice', 'Une organisation souhaite entrer en contact avec vous au sujet d’une opportunité. L’équipe Innovate vous appellera pour recueillir votre accord.', 'maxlength="600"') ?><button class="btn btn-ghost" name="action" value="notify" data-confirm="Envoyer cette notification aux candidats ?">Envoyer la notification</button></form>
    </div><div>
      <form method="post" class="panel"><?= csrf_field() ?><h2><?= icon('pen-line') ?>Suivi</h2>
        <?= select('Statut', 'status', REQUEST_STATUS, $r['status']) ?><?= field('Frais de mise en relation (F CFA)', 'fee_amount', (string)$r['fee_amount'], 'type="number" min="0" max="999999999"') ?><?= select('Paiement', 'fee_status', FEE_STATUS, $r['fee_status']) ?>
        <?= area('Notes internes', 'admin_note', (string)$r['admin_note'], 'maxlength="3000"') ?><button class="btn btn-primary" name="action" value="save">Enregistrer</button></form>
      <form method="post" class="panel" data-confirm="Supprimer définitivement cette demande ?"><?= csrf_field() ?><button class="btn btn-danger btn-sm" name="action" value="delete"><?= icon('trash-2') ?>Supprimer la demande</button></form>
    </div></div>
    <?php page_end(); exit;
}
$st = pick(get('statut', 20), array_keys(REQUEST_STATUS));
$rows = q('SELECT r.*, (SELECT COUNT(*) FROM contact_request_talents c WHERE c.request_id=r.id) n FROM contact_requests r' . ($st ? ' WHERE r.status=?' : '') . ' ORDER BY r.created_at DESC, r.id DESC LIMIT 200', $st ? [$st] : [])->fetchAll();
app_start('Mises en relation', 'demandes', true); flash();
?>
<p><a class="btn btn-sm <?= $st ? 'btn-ghost' : 'btn-primary' ?>" href="demandes.php">Toutes</a> <?php foreach (REQUEST_STATUS as $k => $label): ?><a class="btn btn-sm <?= $st === $k ? 'btn-primary' : 'btn-ghost' ?>" href="demandes.php?statut=<?= $k ?>"><?= e($label) ?></a> <?php endforeach; ?></p>
<?php if ($rows): ?><div class="panel table-wrap"><table><thead><tr><th>Réf.</th><th>Organisation</th><th>Profils</th><th>Statut</th><th>Frais</th><th>Reçue</th></tr></thead><tbody>
<?php foreach ($rows as $r): ?><tr><td><a href="demandes.php?id=<?= (int)$r['id'] ?>"><b>INV-<?= str_pad((string)$r['id'], 4, '0', STR_PAD_LEFT) ?></b></a></td><td><?= e($r['company']) ?><div class="meta"><?= e($r['contact_name']) ?></div></td><td data-label="Profils"><?= (int)$r['n'] ?></td><td><?= status_pill($r['status'], REQUEST_STATUS) ?></td><td data-label="Frais"><?= $r['fee_amount'] ? number_format($r['fee_amount'], 0, ',', ' ') . ' F ' . status_pill($r['fee_status'], FEE_STATUS) : '—' ?></td><td><?= fmt_date($r['created_at']) ?></td></tr><?php endforeach; ?>
</tbody></table></div><?php else: echo empty_state('handshake', 'Aucune demande', 'Les demandes des recruteurs apparaîtront ici.'); endif; page_end();
