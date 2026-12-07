<?php
require __DIR__ . '/inc/boot.php';
need_db();
if ($id = (int)get('id', 10)) {
    $n = q("SELECT * FROM news_posts WHERE id=? AND (status='published' OR ?=1)", [$id, is_admin() ? 1 : 0])->fetch();
    if (!$n) fail_page(404, 'Actualité introuvable', 'Elle a peut-être été retirée.');
    $date = $n['published_at'] ?: $n['created_at'];
    page_start($n['title'], ['desc' => $n['excerpt'] ?: $n['title'], 'cta' => true]);
    echo page_head($n['title'], '', ['crumbs' => [['Actualités', 'actualites.php']], 'crumb' => 'Article', 'narrow' => true]);
    ?>
    <article class="wrap article">
      <p class="meta"><?= icon('calendar') ?><?= fmt_date($date) ?><?= $n['status'] !== 'published' ? ' · brouillon' : '' ?></p>
      <?php if ($cover = media_row($n['cover_media_id'] ?? 0)) echo '<figure class="article-cover">' . media_html($cover) . '</figure>'; ?>
      <div class="panel"><div class="article-body"><?php foreach (preg_split('/\n\s*\n/', trim((string)$n['body'])) as $para) echo '<p>' . nl2br(e(trim($para))) . '</p>'; ?></div></div>
      <?php if ($vid = media_row($n['video_media_id'] ?? 0)) echo '<figure class="article-video">' . media_html($vid) . '</figure>'; ?>
      <p><a class="btn btn-ghost" href="actualites.php"><?= icon('arrow-left') ?>Toutes les actualités</a></p>
    </article>
    <?php page_end(); exit;
}
$page = max(1, (int)get('page', 5)); $per = 12;
$total = count_of("SELECT COUNT(*) FROM news_posts WHERE status='published'");
$rows = q("SELECT n.id,n.title,n.excerpt,n.published_at,m.kind mk,m.source ms,m.file mf,m.url mu,m.title mt,m.alt ma FROM news_posts n LEFT JOIN media_items m ON m.id=n.cover_media_id AND m.kind='image' WHERE n.status='published' ORDER BY n.published_at DESC, n.id DESC LIMIT $per OFFSET " . (($page - 1) * $per))->fetchAll();
page_start('Actualités', ['desc' => 'Actualités emploi, formation et technologie.']);
echo page_head('Actualités', 'Emploi, formation, conseils et nouveautés.', ['eyebrow' => 'Actualités']);
?>
<section class="wrap">
<?php if ($rows): ?><div class="cards-3"><?php foreach ($rows as $n): ?>
  <a class="card link news-card" href="actualites.php?id=<?= (int)$n['id'] ?>"><?php if ($n['mk']) echo media_html(['kind' => $n['mk'], 'source' => $n['ms'], 'file' => $n['mf'], 'url' => $n['mu'], 'title' => (string)$n['mt'], 'alt' => (string)$n['ma']], 'news-thumb'); ?><p class="meta"><?= icon('calendar') ?><?= fmt_date($n['published_at']) ?></p><h3><?= e($n['title']) ?></h3><p><?= e($n['excerpt']) ?></p><span class="more">Lire<?= icon('arrow-right') ?></span></a>
<?php endforeach; ?></div>
<?php if ($total > $per): ?><p class="row" style="margin-top:18px"><?php if ($page > 1): ?><a class="btn btn-ghost" href="actualites.php?page=<?= $page - 1 ?>">Plus récentes</a><?php endif; ?><?php if ($page * $per < $total): ?><a class="btn btn-ghost" href="actualites.php?page=<?= $page + 1 ?>">Plus anciennes</a><?php endif; ?></p><?php endif; ?>
<?php else: echo empty_state('newspaper', 'Aucune actualité pour le moment', 'Les premières publications arrivent bientôt. En attendant, découvrez les offres ou préparez votre CV.', '<div class="row" style="justify-content:center"><a class="btn btn-primary" href="offres.php">Voir les offres</a><a class="btn btn-ghost" href="inscription.php">Créer mon compte</a></div>'); endif; ?>
</section>
<?php page_end();
