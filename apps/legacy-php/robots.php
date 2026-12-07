<?php
// Servi à l'adresse /robots.txt (voir .htaccess). L'adresse du plan du site suit le domaine utilisé.
require __DIR__ . '/inc/boot.php';
header('Content-Type: text/plain; charset=utf-8');
$root = site_root_url();
echo "User-agent: *\n";
foreach (['app/', 'admin/', 'api/', 'inc/', 'connexion.php', 'inscription.php', 'recuperation.php', 'deconnexion.php', 'demande-contact.php', 'atelier.php', 'atelier.html', 'recruteur/', 'uploads/private/', 'document.php'] as $path) echo 'Disallow: /' . $path . "\n";
echo "Allow: /\n";
if ($root !== '') echo "\nSitemap: " . $root . "sitemap.xml\n";
