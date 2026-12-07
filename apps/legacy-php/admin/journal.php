<?php
define('INV_BASE', '../');
require __DIR__ . '/../inc/boot.php';
require_admin();
$per = 50; $page = max(1, (int)get('page', 6));
$rows = q("SELECT a.*, u.name FROM audit_events a LEFT JOIN users u ON u.id=a.actor_user_id ORDER BY a.created_at DESC, a.id DESC LIMIT $per OFFSET " . (($page - 1) * $per))->fetchAll();
$total = count_of('SELECT COUNT(*) FROM audit_events');
app_start('Journal d’activité', 'journal', true);
?>
<div class="panel table-wrap"><table><thead><tr><th>Date</th><th>Par</th><th>Action</th></tr></thead><tbody><?php foreach ($rows as $r): ?><tr><td><?= fmt_date($r['created_at']) ?> <?= date('H:i', (int)$r['created_at']) ?></td><td><?= e($r['name'] ?: '—') ?></td><td><?= e($r['description']) ?><div class="meta"><?= e($r['event_type']) ?></div></td></tr><?php endforeach; ?></tbody></table></div>
<p class="row"><?php if ($page > 1): ?><a class="btn btn-ghost" href="journal.php?page=<?= $page - 1 ?>">Plus récent</a><?php endif; ?><?php if ($page * $per < $total): ?><a class="btn btn-ghost" href="journal.php?page=<?= $page + 1 ?>">Plus ancien</a><?php endif; ?></p>
<?php page_end();
