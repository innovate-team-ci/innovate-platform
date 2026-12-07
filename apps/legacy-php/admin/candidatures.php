<?php
define('INV_BASE', '../');
require __DIR__ . '/../inc/boot.php';
require_admin();
if (is_post()) {
    check_post();
    $aid = (int)post('id', 12); $status = pick(post('status', 20), array_keys(APPLICATION_STATUS));
    $a = q('SELECT a.id,a.user_id,a.status,o.title FROM job_applications a JOIN job_offers o ON o.id=a.offer_id WHERE a.id=?', [$aid])->fetch();
    if ($a && $status && $status !== $a['status']) {
        q('UPDATE job_applications SET status=?, updated_at=? WHERE id=?', [$status, time(), $aid]);
        notify($a['user_id'], 'Candidature : ' . APPLICATION_STATUS[$status], $a['title'], 'application', 'app/candidatures.php');
        audit('application.status', 'Candidature mise à jour : ' . $a['title'], $a['user_id']);
    }
    redirect('admin/candidatures.php?m=saved');
}
$st = pick(get('statut', 20), array_keys(APPLICATION_STATUS));
$rows = q('SELECT a.*, o.title, o.company, u.name, u.email, p.phone FROM job_applications a JOIN job_offers o ON o.id=a.offer_id JOIN users u ON u.id=a.user_id LEFT JOIN user_profiles p ON p.user_id=u.id' . ($st ? ' WHERE a.status=?' : '') . ' ORDER BY a.created_at DESC LIMIT 200', $st ? [$st] : [])->fetchAll();
app_start('Candidatures', 'candidatures', true); flash();
?>
<p><a class="btn btn-sm <?= $st ? 'btn-ghost' : 'btn-primary' ?>" href="candidatures.php">Toutes</a> <?php foreach (APPLICATION_STATUS as $k => $label): ?><a class="btn btn-sm <?= $st === $k ? 'btn-primary' : 'btn-ghost' ?>" href="candidatures.php?statut=<?= $k ?>"><?= e($label) ?></a> <?php endforeach; ?></p>
<?php foreach ($rows as $a): ?><div class="panel"><div class="row between"><h2><?= e($a['name']) ?> → <?= e($a['title']) ?></h2><?= status_pill($a['status'], APPLICATION_STATUS) ?></div>
<p class="meta meta-text"><?= e($a['company']) ?> · <a href="mailto:<?= e($a['email']) ?>"><?= e($a['email']) ?></a><?= $a['phone'] ? ' · ' . e($a['phone']) : '' ?> · <?= fmt_date($a['created_at']) ?></p>
<?php if ($a['cover_letter']): ?><details><summary>Lire le message</summary><div class="offer-body"><?= e($a['cover_letter']) ?></div></details><?php endif; ?>
<form method="post" class="row" style="margin-top:12px"><?= csrf_field() ?><input type="hidden" name="id" value="<?= (int)$a['id'] ?>"><?= select('Statut', 'status', APPLICATION_STATUS, $a['status']) ?><button class="btn btn-primary btn-sm">Mettre à jour</button><a class="btn btn-ghost btn-sm" href="fiche.php?id=<?= (int)$a['id'] ?>"><?= icon('file-text') ?>Fiche du candidat</a></form></div>
<?php endforeach; if (!$rows) echo empty_state('send', 'Aucune candidature', 'Les candidatures reçues apparaîtront ici.'); page_end();
