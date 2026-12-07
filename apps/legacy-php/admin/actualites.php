<?php
define('INV_BASE', '../');
require __DIR__ . '/../inc/boot.php';
require_admin();
$edit = (int)get('modifier', 10); $new = get('nouvelle', 1) === '1'; $error = '';
if (is_post()) {
    check_post();
    $id = (int)post('id', 10); $action = post('action', 12);
    $n = $id ? q('SELECT * FROM news_posts WHERE id=?', [$id])->fetch() : false;
    if ($action === 'delete' && $n) { q('DELETE FROM news_posts WHERE id=?', [$id]); q('DELETE FROM user_notifications WHERE link=?', ['actualites.php?id=' . $id]); audit('news.deleted', 'Actualité supprimée : ' . $n['title']); redirect('admin/actualites.php?m=deleted'); }
    if ($action === 'draft' || $action === 'publish') {
        $title = post('title', 180); $excerpt = post('excerpt', 300); $body = post('body', 20000);
        if ($title === '' || $body === '') { $error = 'Titre et texte sont obligatoires.'; $edit = $id; $new = !$id; }
        else {
            // Image de couverture et vidéo : fichier envoyé, lien ou élément de la bibliothèque.
            $res = ['cover' => $n ? (int)$n['cover_media_id'] : 0, 'video' => $n ? (int)$n['video_media_id'] : 0]; $mediaErr = '';
            foreach (['cover' => 'image', 'video' => 'video'] as $kname => $kind) {
                if (!empty($_POST[$kname . '_remove'])) $res[$kname] = 0;
                elseif (has_upload($kname . '_file')) { [$mid, $err] = media_save_upload($kname . '_file', $kind, $title); if ($err) $mediaErr = $err; else $res[$kname] = $mid; }
                elseif (post($kname . '_url', 600) !== '') { [$mid, $err] = media_add_url(post($kname . '_url', 600), $kind, $title); if ($err) $mediaErr = $err; else $res[$kname] = $mid; }
                elseif (($pickId = (int)post($kname . '_pick', 10)) && ($pm = media_row($pickId)) && $pm['kind'] === $kind) $res[$kname] = $pickId;
            }
            $cover = $res['cover']; $video = $res['video'];
            if ($mediaErr) { $error = $mediaErr; $edit = $id; $new = !$id; goto render; }
            $status = $action === 'publish' ? 'published' : 'draft';
            if (!$excerpt) $excerpt = text_cut(preg_replace('/\s+/u', ' ', $body), 180);
            if ($n) q('UPDATE news_posts SET title=?,excerpt=?,body=?,status=?,published_at=COALESCE(published_at,?),updated_at=?,cover_media_id=?,video_media_id=? WHERE id=?', [$title, $excerpt, $body, $status, $status === 'published' ? time() : null, time(), $cover ?: null, $video ?: null, $id]);
            else { q('INSERT INTO news_posts (title,excerpt,body,status,published_at,created_at,updated_at,cover_media_id,video_media_id) VALUES (?,?,?,?,?,?,?,?,?)', [$title, $excerpt, $body, $status, $status === 'published' ? time() : null, time(), time(), $cover ?: null, $video ?: null]); $id = (int)db()->lastInsertId(); }
            $link = 'actualites.php?id=' . $id;
            if ($status === 'published' && !empty($_POST['notify']) && !count_of('SELECT COUNT(*) FROM user_notifications WHERE link=?', [$link]))
                q("INSERT INTO user_notifications (user_id,title,body,kind,link,is_read,created_at) SELECT id, ?, ?, 'news', ?, 0, ? FROM users WHERE role='candidate' AND account_status='active'", [text_cut('Actualité : ' . $title, 180), $excerpt, $link, time()]);
            audit('news.saved', 'Actualité enregistrée : ' . $title);
            redirect('admin/actualites.php?m=saved');
        }
    }
}
render:
app_start('Actualités', 'actualites', true); flash(); echo alert($error);
if ($new || $edit):
    $n = $edit ? q('SELECT * FROM news_posts WHERE id=?', [$edit])->fetch() : false;
    $v = []; foreach (['title' => 180, 'excerpt' => 300, 'body' => 20000] as $k => $max) $v[$k] = is_post() ? post($k, $max) : (string)($n[$k] ?? '');
    ?>
    <p><a href="actualites.php">← Toutes les actualités</a></p>
    <form method="post" class="panel" enctype="multipart/form-data" action="actualites.php<?= $n ? '?modifier=' . (int)$n['id'] : '?nouvelle=1' ?>"><?= csrf_field() ?><input type="hidden" name="id" value="<?= $n ? (int)$n['id'] : 0 ?>">
      <?= field('Titre *', 'title', $v['title'], 'required maxlength="180"') ?><?= field('Résumé (facultatif)', 'excerpt', $v['excerpt'], 'maxlength="300"') ?><?= area('Texte *', 'body', $v['body'], 'required class="tall" maxlength="20000"') ?>
      <?php $lim = media_limits(); $lib = ['image' => [], 'video' => []]; foreach (q('SELECT id,kind,title,created_at FROM media_items ORDER BY id DESC LIMIT 80')->fetchAll() as $mm) $lib[$mm['kind']][$mm['id']] = ($mm['title'] ?: ($mm['kind'] === 'image' ? 'Image' : 'Vidéo')) . ' · ' . fmt_date($mm['created_at']);
      foreach (['cover' => ['image', 'Image de couverture', 'image/*'], 'video' => ['video', 'Vidéo (facultatif)', 'video/mp4,video/webm,video/quicktime']] as $kn => $mt): $cur = $n ? media_row($n[$kn . '_media_id']) : null; ?>
      <fieldset class="media-pick"><legend><?= e($mt[1]) ?></legend>
        <?php if ($cur): ?><div class="media-prev"><?= media_html($cur) ?></div><?= check($kn . '_remove', 'Retirer ' . ($mt[0] === 'image' ? 'cette image' : 'cette vidéo'), false) ?><?php endif; ?>
        <div class="form-grid"><label class="field"><span>Depuis mon ordinateur ou mon téléphone</span><input type="file" name="<?= $kn ?>_file" accept="<?= e($mt[2]) ?>"><small><?= $mt[0] === 'image' ? 'JPG, PNG, WebP ou GIF, ' . e(mb_text($lim['image'])) . ' max.' : 'MP4, WebM ou MOV, ' . e(mb_text($lim['video'])) . ' max.' ?></small></label>
        <?= field('Ou avec un lien (https://…)', $kn . '_url', '', 'type="url" maxlength="600" inputmode="url"', $mt[0] === 'video' ? 'YouTube, Vimeo ou fichier .mp4 / .webm.' : '') ?></div>
        <?php if ($lib[$mt[0]]): ?><?= select('Ou choisir dans la bibliothèque', $kn . '_pick', $lib[$mt[0]], '', '', 'Garder le choix actuel') ?><?php endif; ?></fieldset>
      <?php endforeach; ?>
      <?= check('notify', 'Avertir les candidats par une notification (une seule fois)', false) ?>
      <div class="row"><button class="btn btn-ghost" name="action" value="draft">Enregistrer en brouillon</button><button class="btn btn-primary" name="action" value="publish">Publier</button></div></form>
<?php else: $rows = q('SELECT id,title,status,published_at,updated_at FROM news_posts ORDER BY updated_at DESC LIMIT 200')->fetchAll(); ?>
    <p><a class="btn btn-primary btn-sm" href="actualites.php?nouvelle=1"><?= icon('plus') ?>Nouvelle actualité</a></p>
    <?php if ($rows): ?><div class="panel table-wrap"><table><thead><tr><th>Titre</th><th>Statut</th><th>Date</th><th>Actions</th></tr></thead><tbody><?php foreach ($rows as $n): ?><tr><td><a href="../actualites.php?id=<?= (int)$n['id'] ?>"><b><?= e($n['title']) ?></b></a></td><td><?= status_pill($n['status'], ['published' => 'Publiée', 'draft' => 'Brouillon']) ?></td><td><?= fmt_date($n['published_at'] ?: $n['updated_at']) ?></td><td><a class="btn btn-sm btn-ghost" href="actualites.php?modifier=<?= (int)$n['id'] ?>">Modifier</a> <form method="post" class="inline" data-confirm="Supprimer cette actualité ?"><?= csrf_field() ?><input type="hidden" name="id" value="<?= (int)$n['id'] ?>"><button class="btn btn-sm btn-danger" name="action" value="delete">Supprimer</button></form></td></tr><?php endforeach; ?></tbody></table></div>
    <?php else: echo empty_state('newspaper', 'Aucune actualité', 'Publiez la première.'); endif; endif; page_end();
