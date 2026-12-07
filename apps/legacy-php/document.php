<?php
/** Justificatif d'organisation : visible seulement par son propriétaire et par l'administration. */
require __DIR__ . '/inc/boot.php';
$u = require_login();
$d = q('SELECT d.*, o.owner_id FROM org_documents d JOIN organizations o ON o.id=d.org_id WHERE d.id=?', [(int)get('id', 10)])->fetch();
if (!$d || (!is_admin() && (int)$d['owner_id'] !== (int)$u['id'])) fail_page(404, 'Document introuvable', 'Ce justificatif n’existe pas ou ne vous est pas accessible.');
$path = private_dir() . $d['stored_name'];
if (!preg_match('/^[a-f0-9]{32}\.[a-z]{3,4}$/', $d['stored_name']) || !is_file($path)) fail_page(404, 'Document introuvable', 'Le fichier n’est plus disponible.');
while (ob_get_level()) ob_end_clean();
header('Content-Type: ' . $d['mime']);
header('Content-Length: ' . filesize($path));
header('Content-Disposition: inline; filename="justificatif-' . (int)$d['id'] . '.' . pathinfo($d['stored_name'], PATHINFO_EXTENSION) . '"');
header('X-Content-Type-Options: nosniff');
header("Content-Security-Policy: default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; frame-ancestors 'self'");
header('Cache-Control: private, no-store');
readfile($path);
exit;
