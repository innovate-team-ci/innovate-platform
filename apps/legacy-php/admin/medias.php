<?php
define('INV_BASE', '../');
require __DIR__ . '/../inc/boot.php';
$admin = require_admin();
$error = ''; $lim = media_limits();
if (is_post()) {
    check_post();
    $action = post('action', 10);
    if ($action === 'upload') {
        if (!has_upload('file')) $error = 'Choisissez un fichier sur votre ordinateur ou votre téléphone.';
        else { [$mid, $error] = media_save_upload('file', '', post('title', 160), post('alt', 200)); if (!$error) { audit('media.added', 'Média envoyé #' . $mid); redirect('admin/medias.php?m=saved'); } }
    } elseif ($action === 'link') {
        [$mid, $error] = media_add_url(post('url', 600), pick(post('kind', 8), ['image', 'video'], 'image'), post('title', 160), post('alt', 200));
        if (!$error) { audit('media.added', 'Média ajouté par lien #' . $mid); redirect('admin/medias.php?m=saved'); }
    } elseif ($action === 'delete') {
        media_delete((int)post('id', 10)); audit('media.deleted', 'Média supprimé'); redirect('admin/medias.php?m=deleted');
    } elseif ($action === 'edit') {
        q('UPDATE media_items SET title=?, alt=? WHERE id=?', [post('title', 160), post('alt', 200), (int)post('id', 10)]); redirect('admin/medias.php?m=saved');
    }
}
$rows = q('SELECT m.*, (SELECT COUNT(*) FROM news_posts n WHERE n.cover_media_id=m.id OR n.video_media_id=m.id) used FROM media_items m ORDER BY m.id DESC LIMIT 120')->fetchAll();
app_start('Images et vidéos', 'medias', true); flash(); echo alert($error);
?>
<div class="split">
  <form method="post" enctype="multipart/form-data" class="panel"><?= csrf_field() ?><input type="hidden" name="action" value="upload">
    <h2><?= icon('upload') ?>Depuis mon ordinateur ou mon téléphone</h2>
    <label class="field"><span>Image ou vidéo</span><input type="file" name="file" accept="image/*,video/mp4,video/webm,video/quicktime" required><small>Images : JPG, PNG, WebP, GIF, <?= e(mb_text($lim['image'])) ?> max. Vidéos : MP4, WebM, MOV, <?= e(mb_text($lim['video'])) ?> max. Sur téléphone, vous pouvez choisir dans la galerie ou filmer.</small></label>
    <?= field('Titre (facultatif)', 'title', '', 'maxlength="160"') ?><?= field('Description de l’image (accessibilité)', 'alt', '', 'maxlength="200"') ?>
    <button class="btn btn-primary"><?= icon('upload') ?>Envoyer</button>
    <?php if ($lim['server'] < 100 * 1048576): ?><p class="small muted" style="margin-top:10px">Votre hébergement limite l’envoi à <b><?= e(mb_text($lim['server'])) ?></b> par fichier. Pour une vidéo plus longue, utilisez un lien YouTube ou Vimeo : c’est plus rapide pour vos visiteurs.</p><?php endif; ?></form>
  <form method="post" class="panel"><?= csrf_field() ?><input type="hidden" name="action" value="link">
    <h2><?= icon('external-link') ?>Avec un lien (URL)</h2>
    <?= select('Type', 'kind', ['image' => 'Image', 'video' => 'Vidéo'], 'image') ?>
    <?= field('Adresse du lien (https://…)', 'url', '', 'type="url" required maxlength="600" inputmode="url" placeholder="https://www.youtube.com/watch?v=…"', 'Vidéo : YouTube, Vimeo ou lien direct vers un fichier .mp4 / .webm. Image : lien direct vers l’image.') ?>
    <?= field('Titre (facultatif)', 'title', '', 'maxlength="160"') ?><?= field('Description de l’image (accessibilité)', 'alt', '', 'maxlength="200"') ?>
    <button class="btn btn-primary"><?= icon('plus') ?>Ajouter</button></form>
</div>
<h2 class="sub-title">Bibliothèque (<?= count($rows) ?>)</h2>
<?php if ($rows): ?><div class="media-grid">
<?php foreach ($rows as $m): ?>
  <article class="card media-card"><div class="media-prev"><?= media_html($m) ?: '<span class="muted">Aperçu indisponible</span>' ?></div>
    <p><b><?= e($m['title'] ?: ($m['kind'] === 'image' ? 'Image' : 'Vidéo')) ?></b></p>
    <p class="small muted"><?= $m['kind'] === 'image' ? 'Image' : 'Vidéo' ?> · <?= $m['source'] === 'upload' ? 'envoyée · ' . e(mb_text($m['size'])) : 'lien' ?> · <?= e(fmt_date($m['created_at'])) ?><?= $m['used'] ? ' · utilisée' : '' ?></p>
    <input class="copy-field" readonly id="mu<?= (int)$m['id'] ?>" value="<?= e($m['source'] === 'upload' ? rtrim(site_root_url(), '/') . '/uploads/media/' . $m['file'] : $m['url']) ?>" aria-label="Adresse du fichier">
    <div class="row"><button type="button" class="btn btn-ghost btn-sm" data-copy="#mu<?= (int)$m['id'] ?>"><?= icon('copy') ?>Copier l’adresse</button>
    <form method="post"><?= csrf_field() ?><input type="hidden" name="id" value="<?= (int)$m['id'] ?>"><button class="btn btn-ghost btn-sm" name="action" value="delete" data-confirm="Supprimer ce fichier ? Les actualités qui l’utilisent perdront leur image ou vidéo." aria-label="Supprimer"><?= icon('trash-2') ?></button></form></div></article>
<?php endforeach; ?></div>
<?php else: echo empty_state('folder-open', 'Aucun fichier', 'Envoyez une image ou une vidéo, ou ajoutez un lien : vous pourrez ensuite les utiliser dans les actualités.'); endif; page_end();
