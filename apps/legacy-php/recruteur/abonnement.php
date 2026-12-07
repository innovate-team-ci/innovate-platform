<?php
define('INV_BASE', '../');
require __DIR__ . '/../inc/boot.php';
$u = require_recruiter();
render_billing($u, 'recruiter', 'abonnement');
