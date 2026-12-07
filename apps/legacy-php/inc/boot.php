<?php
/** Socle commun des pages : configuration, base, session, protections et outils. */
require_once __DIR__ . '/../api/lib.php';
require_once __DIR__ . '/icons.php';
require_once __DIR__ . '/data.php';
require_once __DIR__ . '/layout.php';
require_once __DIR__ . '/billing.php';
require_once __DIR__ . '/billing_ui.php';
require_once __DIR__ . '/matching.php';
require_once __DIR__ . '/media.php';

if (!defined('INV_BASE')) define('INV_BASE', '');

ini_set('display_errors', '0');
ob_start();

$GLOBALS['INV'] = ['db' => null, 'cfg' => null, 'user' => null, 'settings' => []];
try {
    $GLOBALS['INV']['cfg'] = inv_config();
    $GLOBALS['INV']['db'] = inv_db($GLOBALS['INV']['cfg']);
    $GLOBALS['INV']['user'] = inv_current_user($GLOBALS['INV']['db']);
    foreach ($GLOBALS['INV']['db']->query('SELECT setting_key, setting_value FROM app_settings')->fetchAll() as $row) {
        $GLOBALS['INV']['settings'][$row['setting_key']] = $row['setting_value'];
    }
} catch (Throwable $e) {
    error_log('Innovate : ' . $e->getMessage());
    $GLOBALS['INV']['db'] = null;
}

security_headers();
if (!current_user() && !headers_sent()) csrf_token();   // dépose le jeton avant tout affichage

if (setting('maintenance_mode', '0') === '1' && !is_admin()
    && !in_array(basename((string)($_SERVER['SCRIPT_NAME'] ?? '')), ['connexion.php', 'deconnexion.php'], true)) {
    fail_page(503, 'Maintenance en cours', 'Innovate revient très bientôt. Merci pour votre patience.');
}

function db() { return $GLOBALS['INV']['db']; }
function cfg() { return $GLOBALS['INV']['cfg'] ?: []; }
function current_user() { return $GLOBALS['INV']['user']; }
function is_admin() { $u = current_user(); return $u && ($u['role'] ?? '') === 'super_admin'; }
function setting($key, $default = '') { return $GLOBALS['INV']['settings'][$key] ?? $default; }
function ai_active() { return !empty(cfg()['ai_api_key']) && function_exists('curl_init'); }

function security_headers()
{
    if (headers_sent()) return;
    if (!defined('INV_NO_CSP')) header("Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; media-src 'self' https:; font-src 'self' data:; connect-src 'self'; frame-src 'self' https://www.youtube-nocookie.com https://player.vimeo.com; frame-ancestors 'self'; base-uri 'self'; form-action 'self'; object-src 'none'; manifest-src 'self' blob:");
    header('X-Content-Type-Options: nosniff');
    header('X-Frame-Options: SAMEORIGIN');
    header('Referrer-Policy: strict-origin-when-cross-origin');
    header('Permissions-Policy: camera=(), microphone=(self), geolocation=()');
    header('Cache-Control: no-store, max-age=0');
}

/* ---------- Affichage ---------- */
function e($v) { return htmlspecialchars((string)$v, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'); }
function url($path = '') { return INV_BASE . $path; }
function redirect($path) { header('Location: ' . url($path), true, 303); exit; }
function text_cut($s, $n)
{
    $s = (string)$s;
    if (function_exists('mb_substr')) return mb_substr($s, 0, $n, 'UTF-8');
    return preg_match('/^.{0,' . (int)$n . '}/us', $s, $m) ? $m[0] : '';
}
function fmt_date($ts)
{
    if (!$ts) return '—';
    $months = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
    return (int)date('j', (int)$ts) . ' ' . $months[(int)date('n', (int)$ts) - 1] . ' ' . date('Y', (int)$ts);
}
function ago($ts)
{
    $d = time() - (int)$ts;
    if ($d < 90) return 'à l’instant';
    if ($d < 3600) return 'il y a ' . (int)($d / 60) . ' min';
    if ($d < 86400) return 'il y a ' . (int)($d / 3600) . ' h';
    if ($d < 7 * 86400) return 'il y a ' . (int)($d / 86400) . ' j';
    return fmt_date($ts);
}
function initials($name)
{
    $out = '';
    foreach (array_slice(preg_split('/\s+/u', trim((string)$name)), 0, 2) as $w) $out .= text_cut($w, 1);
    return function_exists('mb_strtoupper') ? mb_strtoupper($out, 'UTF-8') : strtoupper($out);
}

/* ---------- Formulaires ---------- */
function is_post() { return ($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'POST'; }
function post($key, $max = 500)
{
    $v = $_POST[$key] ?? '';
    if (!is_string($v)) return '';
    $v = str_replace("\r\n", "\n", $v);
    $v = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/', '', $v);
    return trim(text_cut($v, $max));
}
function get($key, $max = 100) { $v = $_GET[$key] ?? ''; return is_string($v) ? trim(text_cut($v, $max)) : ''; }
function pick($value, array $allowed, $default = '') { return in_array($value, $allowed, true) ? $value : $default; }

function csrf_token()
{
    $session = inv_token();
    if ($session !== '' && current_user()) return hash('sha256', 'csrf|' . $session);
    $c = $_COOKIE['inv_csrf'] ?? '';
    if (!is_string($c) || !preg_match('/^[a-f0-9]{64}$/', $c)) {
        $c = bin2hex(random_bytes(32));
        setcookie('inv_csrf', $c, ['expires' => 0, 'path' => '/', 'secure' => inv_is_https(), 'httponly' => true, 'samesite' => 'Lax']);
        $_COOKIE['inv_csrf'] = $c;
    }
    return $c;
}
function csrf_field() { return '<input type="hidden" name="_csrf" value="' . e(csrf_token()) . '">'; }
/** À appeler au début de tout traitement POST. */
function check_post()
{
    $sent = $_POST['_csrf'] ?? '';
    $site = $_SERVER['HTTP_SEC_FETCH_SITE'] ?? '';
    if (($site !== '' && $site !== 'same-origin' && $site !== 'none') || !is_string($sent) || !hash_equals(csrf_token(), $sent)) {
        fail_page(403, 'Formulaire expiré', 'Revenez à la page précédente, rechargez-la puis recommencez.');
    }
}

/** Limite le nombre d'envois (anti-spam). Retourne false si la limite est atteinte. */
function allow_rate($bucket, $max, $window)
{
    try { inv_throttle_check(db(), $bucket, $max, $window); } catch (InvError $e) { return false; }
    inv_throttle_hit(db(), $bucket);
    return true;
}

/* ---------- Accès ---------- */
function need_db()
{
    if (!db()) fail_page(503, 'Service momentanément indisponible', 'La base de données ne répond pas. Réessayez dans quelques instants.');
}
function require_login()
{
    need_db();
    if (!current_user()) {
        $here = ltrim((string)($_SERVER['REQUEST_URI'] ?? ''), '/');
        $next = preg_match('#((?:app|admin|recruteur)/[a-z-]*(?:\.php)?|offres\.php\?id=\d+)$#', $here, $m) ? $m[1] : '';
        redirect('connexion.php' . ($next ? '?next=' . rawurlencode($next) : ''));
    }
    return current_user();
}
function require_admin()
{
    $u = require_login();
    if (!is_admin()) fail_page(403, 'Accès réservé', 'Cet espace est réservé à l’administration d’Innovate.');
    return $u;
}
function safe_next($next, $fallback)
{
    return preg_match('#^((app|admin|recruteur)/([a-z-]+\.php)?|offres\.php\?id=\d+)$#', (string)$next) ? $next : $fallback;
}
function fail_page($status, $title, $message)
{
    http_response_code($status);
    page_start($title, ['cta' => false, 'noindex' => true]);
    echo '<section class="wrap narrow center-block"><div class="panel center error-panel"><p class="error-code">' . (int)$status . '</p><h1>' . e($title) . '</h1><p class="muted">' . e($message) . '</p>'
        . '<div class="row" style="justify-content:center"><a class="btn btn-primary" href="' . url('index.php') . '">Retour à l’accueil</a><a class="btn btn-ghost" href="' . url('offres.php') . '">Voir les offres</a><a class="btn btn-ghost" href="' . url('contact.php') . '">Nous écrire</a></div></div></section>';
    page_end();
    exit;
}

/* ---------- Données ---------- */
function q($sql, array $params = []) { return inv_query(db(), $sql, $params); }
function count_of($sql, array $params = []) { return (int)q($sql, $params)->fetchColumn(); }
function notify($userId, $title, $body = '', $kind = 'info', $link = null)
{
    q('INSERT INTO user_notifications (user_id,title,body,kind,link,is_read,created_at) VALUES (?,?,?,?,?,0,?)', [(int)$userId, text_cut($title, 180), $body, $kind, $link, time()]);
}
function notify_admins($title, $body, $link)
{
    foreach (q("SELECT id FROM users WHERE role='super_admin' AND account_status='active'")->fetchAll() as $a) notify($a['id'], $title, $body, 'admin', $link);
}
function audit($type, $description, $target = null)
{
    $u = current_user();
    q('INSERT INTO audit_events (actor_user_id,event_type,description,target_user_id,metadata,created_at) VALUES (?,?,?,?,NULL,?)', [$u ? $u['id'] : null, $type, text_cut($description, 255), $target, time()]);
}
/** Prévient les candidats intéressés lorsqu'une offre est publiée. */
function notify_new_offer($offerId)
{
    $o = q('SELECT id,title,company,country,sector FROM job_offers WHERE id=?', [(int)$offerId])->fetch();
    if (!$o) return 0;
    $link = 'offres.php?id=' . (int)$o['id'];
    if (count_of('SELECT COUNT(*) FROM user_notifications WHERE link=? AND kind=?', [$link, 'offer'])) return 0;   // une seule fois
    $st = q("INSERT INTO user_notifications (user_id,title,body,kind,link,is_read,created_at)
        SELECT u.id, ?, ?, 'offer', ?, 0, ? FROM users u LEFT JOIN user_profiles p ON p.user_id=u.id
        WHERE u.role='candidate' AND u.account_status='active' AND COALESCE(p.alert_offers,1)=1 AND " . sql_rank_at_least('u', 'candidate', 1) . "
          AND (COALESCE(p.alert_category,'')='' OR p.alert_category=?)",
        [text_cut('Nouvelle offre : ' . $o['title'], 180), $o['company'] . ' — ' . $o['country'], $link, time(), (string)$o['sector']]);
    return $st->rowCount();
}
function workspace_of($userId)
{
    $raw = q('SELECT data FROM workspaces WHERE user_id=?', [(int)$userId])->fetchColumn();
    $d = $raw ? json_decode($raw, true) : null;
    return is_array($d) ? $d : [];
}
function profile_of($userId)
{
    return q('SELECT * FROM user_profiles WHERE user_id=?', [(int)$userId])->fetch() ?: [];
}
function talent_of($userId)
{
    return q('SELECT * FROM talent_profiles WHERE user_id=?', [(int)$userId])->fetch() ?: [];
}
/** Retire les coordonnées d'un texte public : la mise en relation passe par Innovate. */
function mask_contacts($text)
{
    $text = preg_replace('/[\p{L}\p{N}._%+\-]+\s*(?:@|\(at\)|\[at\])\s*[\p{L}\p{N}.\-]+\.[a-z]{2,}/iu', '[contact masqué]', (string)$text);
    $text = preg_replace('#\b(?:https?://|www\.)\S+#i', '[lien masqué]', $text);
    $text = preg_replace('#\b(?:wa\.me|t\.me|linkedin\.com|facebook\.com|instagram\.com)\S*#i', '[lien masqué]', $text);
    return preg_replace_callback('/\+?\d(?:[\s.\-()\/]*\d){7,}/', function ($m) {
        // Les périodes comme « 2019 - 2023 » sont conservées.
        return preg_match('/^(?:(?:19|20)\d\d[\s.\-()\/]*){2,}$/', $m[0]) ? $m[0] : '[numéro masqué]';
    }, $text);
}
function talent_public_name($name, $mode)
{
    if ($mode === 'full') return $name;
    $parts = preg_split('/\s+/u', trim($name));
    $last = count($parts) > 1 ? ' ' . text_cut(array_pop($parts), 1) . '.' : '';
    // Initiale du dernier mot ; les autres parties restent visibles seulement pour la première.
    return $parts[0] . $last;
}
function age_from($date)
{
    if (!$date) return null;
    try { $a = (new DateTime($date))->diff(new DateTime('today'))->y; } catch (Exception $e) { return null; }
    return $a >= 14 && $a <= 90 ? $a : null;
}
function trial_days_left($u)
{
    $a = inv_access($u);
    return $a['state'] === 'trial' ? $a['days'] : 0;
}
function unread_count()
{
    $u = current_user();
    return $u && db() ? count_of('SELECT COUNT(*) FROM user_notifications WHERE user_id=? AND is_read=0', [$u['id']]) : 0;
}
/** Messages des erreurs de compte. */
function error_message(InvError $e)
{
    $map = [
        'invalid_name' => 'Indiquez votre nom (80 caractères maximum).', 'invalid_email' => 'Adresse e-mail non valide.',
        'password_short' => 'Le mot de passe doit contenir au moins 8 caractères.', 'password_long' => 'Mot de passe trop long (72 caractères maximum).',
        'password_weak' => 'Ce mot de passe est trop facile à deviner.', 'consent_required' => 'Cochez la case d’acceptation pour continuer.',
        'email_taken' => 'Un compte existe déjà avec cette adresse.', 'bad_credentials' => 'E-mail ou mot de passe incorrect.',
        'account_suspended' => 'Ce compte est suspendu. Contactez l’équipe Innovate.', 'too_many' => 'Trop d’essais. Patientez quelques minutes avant de recommencer.',
        'registration_closed' => 'Les inscriptions sont fermées pour le moment.', 'maintenance_mode' => 'Le service est en maintenance.',
        'bad_recovery' => 'Adresse ou code de récupération incorrect.', 'wrong_password' => 'Mot de passe actuel incorrect.',
        'https_required' => 'Ouvrez le site en https:// pour continuer en toute sécurité.',
    ];
    return $map[$e->slug] ?? 'Une erreur est survenue. Réessayez.';
}
