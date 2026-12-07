<?php
define('INV_BASE', rtrim(str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'] ?? '/')), '/') . '/');
require __DIR__ . '/inc/boot.php';
fail_page(404, 'Page introuvable', 'L’adresse demandée n’existe pas ou a changé.');
