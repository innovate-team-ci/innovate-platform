<?php
require __DIR__ . '/inc/boot.php';
$site = $_SERVER['HTTP_SEC_FETCH_SITE'] ?? '';
if (db() && ($site === '' || $site === 'same-origin' || $site === 'none')) inv_route_logout(db());
redirect('index.php');
