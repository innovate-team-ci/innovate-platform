<?php
define('INV_BASE', '../');
require __DIR__ . '/../inc/boot.php';
$u = require_candidate();
render_billing($u, 'candidate', 'abonnement');
