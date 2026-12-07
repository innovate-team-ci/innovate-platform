<?php
define('INV_BASE', '../');
require __DIR__ . '/../inc/boot.php';
require_admin();
if (is_post()) {
    check_post(); $id = (int)post('id', 10); $action = post('action', 10);
    if ($action === 'done') q("UPDATE contact_messages SET status='done' WHERE id=?", [$id]);
    if ($action === 'delete') q('DELETE FROM contact_messages WHERE id=?', [$id]);
    redirect('admin/messages.php?m=' . ($action === 'delete' ? 'deleted' : 'saved'));
}
$rows = q("SELECT * FROM contact_messages ORDER BY (status='new') DESC, created_at DESC LIMIT 200")->fetchAll();
app_start('Messages reçus', 'messages', true); flash();
foreach ($rows as $r): ?>
<div class="panel"><div class="row between"><h2><?= e($r['subject']) ?></h2><?= status_pill($r['status'] === 'new' ? 'new' : 'approved', ['new' => 'À traiter', 'approved' => 'Traité']) ?></div>
<p class="meta meta-text"><?= e($r['name']) ?> · <a href="mailto:<?= e($r['email']) ?>?subject=<?= rawurlencode('Re : ' . $r['subject']) ?>"><?= e($r['email']) ?></a> · <?= fmt_date($r['created_at']) ?></p><div class="offer-body"><?= e($r['message']) ?></div>
<form method="post" class="row" style="margin-top:12px"><?= csrf_field() ?><input type="hidden" name="id" value="<?= (int)$r['id'] ?>"><?php if ($r['status'] === 'new'): ?><button class="btn btn-sm btn-primary" name="action" value="done">Marquer comme traité</button><?php endif; ?><button class="btn btn-sm btn-danger" name="action" value="delete" data-confirm="Supprimer ce message ?">Supprimer</button></form></div>
<?php endforeach; if (!$rows) echo empty_state('inbox', 'Aucun message', 'Les messages de la page de contact arrivent ici.'); page_end();
