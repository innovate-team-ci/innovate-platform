<?php
define('INV_BASE', '../');
require __DIR__ . '/../inc/boot.php';
$u = require_login(); $id = (int)$u['id'];
if (is_post()) { check_post(); q('UPDATE user_notifications SET is_read=1 WHERE user_id=?', [$id]); redirect('app/notifications.php?m=read'); }
if ($open = (int)get('ouvrir', 12)) {
    $n = q('SELECT link FROM user_notifications WHERE id=? AND user_id=?', [$open, $id])->fetch();
    if ($n) { q('UPDATE user_notifications SET is_read=1 WHERE id=?', [$open]); if (preg_match('#^((app|admin|recruteur)/[a-z-]+\.php(\#[a-z]+)?|(offres|actualites)\.php\?id=\d+)$#', (string)$n['link'])) redirect($n['link']); }
    redirect('app/notifications.php');
}
$rows = q('SELECT * FROM user_notifications WHERE user_id=? ORDER BY created_at DESC, id DESC LIMIT 100', [$id])->fetchAll();
app_start('Notifications', 'notifications'); flash();
?>
<?php if (unread_count()): ?><form method="post" style="margin-bottom:14px"><?= csrf_field() ?><button class="btn btn-ghost btn-sm"><?= icon('check') ?>Tout marquer comme lu</button></form><?php endif; ?>
<?php if ($rows): ?><div class="panel"><ul class="list"><?php foreach ($rows as $n): ?><li class="<?= $n['is_read'] ? '' : 'unread' ?>"><a href="notifications.php?ouvrir=<?= (int)$n['id'] ?>"><b><?= e($n['title']) ?></b></a><?php if ($n['body']): ?><div><?= e($n['body']) ?></div><?php endif; ?><div class="meta"><?= e(ago($n['created_at'])) ?></div></li><?php endforeach; ?></ul></div>
<?php else: echo empty_state('bell', 'Aucune notification', 'Les nouvelles offres et les réponses apparaîtront ici.'); endif; page_end();
