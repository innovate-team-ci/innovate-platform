<?php
// Plan du site pour les moteurs de recherche (servi aussi à l'adresse /sitemap.xml, voir .htaccess).
require __DIR__ . '/inc/boot.php';
$root = site_root_url();
header('Content-Type: application/xml; charset=utf-8');
echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n" . '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n";
$out = function ($path, $ts = 0) use ($root) {
    echo '<url><loc>' . htmlspecialchars($root . $path, ENT_XML1, 'UTF-8') . '</loc>' . ($ts ? '<lastmod>' . gmdate('Y-m-d', (int)$ts) . '</lastmod>' : '') . "</url>\n";
};
if ($root !== '') {
    foreach (['', 'fonctionnalites.php', 'tarifs.php', 'offres.php', 'talents.php', 'marches.php', 'actualites.php', 'a-propos.php', 'aide.php', 'contact.php', 'publier-offre.php', 'conditions.php', 'confidentialite.php'] as $path) $out($path);
    if (db()) {
        foreach (q("SELECT id, published_at FROM job_offers WHERE status='published' AND (deadline IS NULL OR deadline='' OR deadline>=?) ORDER BY id DESC LIMIT 1000", [date('Y-m-d')])->fetchAll() as $r) $out('offres.php?id=' . (int)$r['id'], $r['published_at']);
        foreach (q("SELECT id, published_at FROM news_posts WHERE status='published' ORDER BY id DESC LIMIT 1000")->fetchAll() as $r) $out('actualites.php?id=' . (int)$r['id'], $r['published_at']);
    }
}
echo "</urlset>\n";
