<?php
/** L'atelier (CV, lettres, studio) : réservé aux comptes connectés dont l'essai ou l'abonnement est valide. */
define('INV_NO_CSP', true);
require __DIR__ . '/inc/boot.php';
$ver = INV_ASSET_VERSION;
$u = current_user();
$inFrame = ($_SERVER['HTTP_SEC_FETCH_DEST'] ?? '') === 'iframe';
function atelier_stop($title, $text, $href, $label)
{
    while (ob_get_level()) ob_end_clean();
    http_response_code(403);
    header('Content-Type: text/html; charset=utf-8'); header('Cache-Control: no-store');
    header("Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'; img-src 'self'; base-uri 'none'; form-action 'none'");
    echo '<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>' . e($title) . '</title>'
        . '<style>body{margin:0;background:#060b2a;color:#fff;font:16px/1.55 system-ui,sans-serif;display:grid;place-items:center;min-height:100vh;padding:24px;text-align:center}div{max-width:420px}h1{font-size:22px;margin:0 0 10px}p{color:#bcc6ee;margin:0 0 20px}a{display:inline-block;background:linear-gradient(90deg,#16e7f2,#a855f7);color:#050c2a;font-weight:700;padding:12px 22px;border-radius:12px;text-decoration:none}</style></head>'
        . '<body><div><h1>' . e($title) . '</h1><p>' . e($text) . '</p><a target="_top" href="' . e(url($href)) . '">' . e($label) . '</a></div></body></html>';
    exit;
}
if (!$db = db()) { http_response_code(503); exit('Service momentanément indisponible.'); }
if (!$u) {
    if (!$inFrame) redirect('connexion.php?next=' . rawurlencode('app/cv.php'));
    atelier_stop('Connexion requise', 'Connectez-vous ou créez un compte pour utiliser le CV, les lettres et le Studio.', 'connexion.php?next=' . rawurlencode('app/cv.php'), 'Se connecter');
}
if (($u['role'] ?? '') === 'recruiter') redirect('recruteur/index.php');


header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: no-store, max-age=0');
header("Content-Security-Policy: default-src 'none'; script-src 'self' https://cdnjs.cloudflare.com; style-src 'self' 'unsafe-inline'; img-src data: blob: 'self'; font-src data:; connect-src 'self' https://cdnjs.cloudflare.com; manifest-src 'self'; worker-src 'self' blob:; frame-src 'self' data: blob:; base-uri 'none'; form-action 'none'");
while (ob_get_level()) ob_end_clean();
?><!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="referrer" content="no-referrer">
<meta name="robots" content="noindex,nofollow">
<meta name="theme-color" content="#060b2a">
<meta name="description" content="Créez votre CV et votre lettre de motivation, et téléchargez-les en PDF ou en Word.">
<title>Innovate</title>
<link rel="icon" href="assets/img/innovate-favicon-32.png" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="assets/img/innovate-apple-touch-180.png">
<style>html,body{background:#060b2a;color:#fff}.boot{color:#bcc6ee;font-family:system-ui,sans-serif;text-align:center;margin:30vh 0 0}</style>
<link rel="stylesheet" href="assets/app.css?v=<?= $ver ?>">
<link rel="stylesheet" href="assets/atelier-theme.css?v=<?= $ver ?>">
</head>
<body>
<noscript><p>Innovate a besoin de JavaScript. Activez-le puis rechargez la page.</p></noscript>
<div id="app" data-innovate><p class="boot">Chargement d’Innovate…</p></div>
<script src="assets/fonts.js?v=<?= $ver ?>" defer></script>
<script src="assets/vendor.js?v=<?= $ver ?>" defer></script>
<script src="assets/app.js?v=<?= $ver ?>" defer></script>
</body>
</html>
