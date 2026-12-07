<?php
define('INV_BASE', '../');
require __DIR__ . '/../inc/boot.php';
$u = require_recruiter(); $id = (int)$u['id']; $lim = recruiter_limits($u);
$rows = q('SELECT r.*, (SELECT COUNT(*) FROM contact_request_talents t WHERE t.request_id=r.id) n FROM contact_requests r WHERE r.user_id=? ORDER BY r.created_at DESC LIMIT 100', [$id])->fetchAll();
app_start('Mises en relation', 'demandes'); flash();
?>
<p class="row"><a class="btn btn-primary btn-sm" href="../talents.php"><?= icon('users') ?>Parcourir les talents</a><span class="muted small">Demandes sur 30 jours : <?= contacts_in_use($u) ?>/<?= e(limit_text($lim['contacts'])) ?></span></p>
<?php if ($rows): ?><div class="panel table-wrap"><table><thead><tr><th>Référence</th><th>Besoin</th><th>Profils</th><th>Statut</th><th>Date</th></tr></thead><tbody>
<?php foreach ($rows as $r): ?><tr><td><b>INV-<?= str_pad((string)(int)$r['id'], 4, '0', STR_PAD_LEFT) ?></b></td><td><?= e($r['need']) ?></td><td><?= (int)$r['n'] ?></td><td><?= status_pill($r['status'], REQUEST_STATUS) ?></td><td><?= e(fmt_date($r['created_at'])) ?></td></tr><?php endforeach; ?></tbody></table></div>
<p class="muted small">L’équipe Innovate contacte les candidats concernés, puis vous met en relation. Aucun frais n’est facturé sans votre accord.</p>
<?php else: echo empty_state('handshake', 'Aucune demande', 'Choisissez des profils dans le catalogue puis demandez une mise en relation.', '<p><a class="btn btn-primary" href="../talents.php">Voir le catalogue</a></p>'); endif; page_end();
