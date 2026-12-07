<?php
/**
 * Innovate : serveur des comptes.
 * Compatible PHP 7.4 et plus récent. Base MySQL ou MariaDB.
 */

const INV_API_VERSION   = 1;
const INV_SESSION_DAYS  = 30;
const INV_MAX_DATA      = 5242880;   // 5 Mo de données par compte
const INV_MAX_BODY      = 8388608;   // 8 Mo reçus au maximum (données échappées en JSON)
const INV_COOKIE        = 'inv_session';
const INV_CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';   // 32 signes, sans I, O, 0, 1

/** Erreur prévue : son code est envoyé au navigateur, jamais de détail technique. */
class InvError extends Exception
{
    public $status;
    public $slug;
    public $extra;

    public function __construct(int $status, string $slug, array $extra = [])
    {
        parent::__construct($slug);
        $this->status = $status;
        $this->slug   = $slug;
        $this->extra  = $extra;
    }
}

/* ------------------------------------------------------------------ Point d'entrée */

function inv_run(): void
{
    ini_set('display_errors', '0');
    ob_start();
    try {
        $route  = isset($_GET['r']) && is_string($_GET['r']) && $_GET['r'] !== '' ? $_GET['r'] : 'health';
        $method = isset($_SERVER['REQUEST_METHOD']) ? $_SERVER['REQUEST_METHOD'] : 'GET';

        $routes = [
            'health'         => ['GET',  'inv_route_health'],
            'me'             => ['GET',  'inv_route_me'],
            'register'       => ['POST', 'inv_route_register'],
            'login'          => ['POST', 'inv_route_login'],
            'logout'         => ['POST', 'inv_route_logout'],
            'recover'        => ['POST', 'inv_route_recover'],
            'password'       => ['POST', 'inv_route_password'],
            'recovery-code'  => ['POST', 'inv_route_recovery_code'],
            'delete-account' => ['POST', 'inv_route_delete_account'],
            'data'           => ['ANY',  'inv_route_data'],
        ];
        if (!isset($routes[$route])) {
            throw new InvError(404, 'unknown_route');
        }
        [$expected, $handler] = $routes[$route];
        if ($method !== 'GET' && $method !== 'POST') {
            throw new InvError(405, 'method_not_allowed');
        }
        if ($expected !== 'ANY' && $method !== $expected) {
            throw new InvError(405, 'method_not_allowed');
        }

        inv_check_origin($method);
        $config = inv_config();
        $db     = inv_db($config);
        $GLOBALS['INV']['db'] = $db; // permet à inv_paywall_active() / inv_tier() de lire les réglages sans passer la base
        $body   = $method === 'POST' ? inv_read_body() : null;

        $result = $handler($db, $config, $body, $method);
        inv_send(isset($result['_status']) ? $result['_status'] : 200, array_diff_key($result, ['_status' => 1]));
    } catch (InvError $e) {
        inv_send($e->status, ['error' => $e->slug] + $e->extra);
    } catch (Throwable $e) {
        error_log('Innovate API : ' . get_class($e) . ' : ' . $e->getMessage() . ' (' . basename($e->getFile()) . ':' . $e->getLine() . ')');
        inv_send(500, ['error' => 'server']);
    }
}

function inv_send(int $status, array $payload): void
{
    while (ob_get_level() > 0) {
        ob_end_clean();
    }
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    header('Referrer-Policy: no-referrer');
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
}

/* ------------------------------------------------------------------ Configuration et base */

function inv_config(): array
{
    $defaults = [
        'db_dsn'             => '',
        'db_user'            => null,
        'db_pass'            => null,
        'require_https'      => true,
        'allow_registration' => true,
        'install_key' => '',
    ];
    $file = getenv('INNOVATE_CONFIG') ?: __DIR__ . '/config.php';
    if (is_file($file)) {
        $loaded = require $file;
        if (!is_array($loaded)) {
            throw new InvError(503, 'not_configured');
        }
        return array_merge($defaults, $loaded);
    }
    throw new InvError(503, 'not_configured');
}

function inv_db(array $config): PDO
{
    try {
        $db = new PDO((string) $config['db_dsn'], $config['db_user'], $config['db_pass'], [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
        ]);
        $db->exec('SET NAMES utf8mb4');
        require_once __DIR__ . '/../inc/schema.php';
        app_migrate($db);
        return $db;
    } catch (PDOException $e) {
        error_log('Innovate API : base indisponible : ' . $e->getMessage());
        throw new InvError(503, 'db_unavailable');
    }
}

function inv_query(PDO $db, string $sql, array $params = []): PDOStatement
{
    $st = $db->prepare($sql);
    $st->execute($params);
    return $st;
}

/* ------------------------------------------------------------------ Contrôles de la requête */

/** Bloque les requêtes envoyées par un autre site (CSRF). */
function inv_check_origin(string $method): void
{
    $site = isset($_SERVER['HTTP_SEC_FETCH_SITE']) ? $_SERVER['HTTP_SEC_FETCH_SITE'] : '';
    if ($site !== '' && $site !== 'same-origin' && $site !== 'none') {
        throw new InvError(403, 'forbidden_origin');
    }
    if ($method !== 'POST') {
        return;
    }
    // Un formulaire d'un autre site ne peut pas ajouter cet en-tête.
    if (!isset($_SERVER['HTTP_X_INNOVATE']) || $_SERVER['HTTP_X_INNOVATE'] !== '1') {
        throw new InvError(403, 'forbidden_origin');
    }
    $type = isset($_SERVER['CONTENT_TYPE']) ? strtolower($_SERVER['CONTENT_TYPE']) : '';
    if (strpos($type, 'application/json') !== 0) {
        throw new InvError(415, 'json_required');
    }
    if (!empty($_SERVER['HTTP_ORIGIN'])) {
        $parts  = parse_url($_SERVER['HTTP_ORIGIN']);
        $origin = isset($parts['host']) ? strtolower($parts['host']) . (isset($parts['port']) ? ':' . $parts['port'] : '') : '';
        $host   = isset($_SERVER['HTTP_HOST']) ? strtolower($_SERVER['HTTP_HOST']) : '';
        $host   = preg_replace('/:(80|443)$/', '', $host);
        $origin = preg_replace('/:(80|443)$/', '', $origin);
        if ($origin === '' || $origin !== $host) {
            throw new InvError(403, 'forbidden_origin');
        }
    }
}

function inv_read_body(): stdClass
{
    $length = isset($_SERVER['CONTENT_LENGTH']) ? (int) $_SERVER['CONTENT_LENGTH'] : 0;
    if ($length > INV_MAX_BODY) {
        throw new InvError(413, 'too_large');
    }
    $raw = file_get_contents('php://input', false, null, 0, INV_MAX_BODY + 1);
    if ($raw === false) {
        throw new InvError(400, 'bad_request');
    }
    if (strlen($raw) > INV_MAX_BODY) {
        throw new InvError(413, 'too_large');
    }
    $body = json_decode($raw === '' ? '{}' : $raw, false, 16);
    if (!($body instanceof stdClass)) {
        throw new InvError(400, 'bad_request');
    }
    return $body;
}

function inv_str(stdClass $body, string $key, int $max = 500): string
{
    $v = isset($body->$key) ? $body->$key : '';
    if (!is_string($v) || strlen($v) > $max) {
        throw new InvError(400, 'bad_request', ['field' => $key]);
    }
    return $v;
}

function inv_is_https(): bool
{
    if (!empty($_SERVER['HTTPS']) && strtolower((string) $_SERVER['HTTPS']) !== 'off') {
        return true;
    }
    if (isset($_SERVER['SERVER_PORT']) && (string) $_SERVER['SERVER_PORT'] === '443') {
        return true;
    }
    return isset($_SERVER['HTTP_X_FORWARDED_PROTO']) && strtolower($_SERVER['HTTP_X_FORWARDED_PROTO']) === 'https';
}

function inv_is_local(): bool
{
    $ip   = isset($_SERVER['REMOTE_ADDR']) ? $_SERVER['REMOTE_ADDR'] : '';
    $host = isset($_SERVER['HTTP_HOST']) ? strtolower($_SERVER['HTTP_HOST']) : '';
    return in_array($ip, ['127.0.0.1', '::1'], true) && preg_match('/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/', $host) === 1;
}

/** Un mot de passe ne doit jamais circuler sans chiffrement. */
function inv_require_secure(array $config): void
{
    if (!empty($config['require_https']) && !inv_is_https() && !inv_is_local()) {
        throw new InvError(403, 'https_required');
    }
}

/* ------------------------------------------------------------------ Limitation des essais */

function inv_bucket(string $name): string
{
    return hash('sha256', $name);
}

function inv_client_ip(): string
{
    return isset($_SERVER['REMOTE_ADDR']) ? (string) $_SERVER['REMOTE_ADDR'] : 'inconnue';
}

function inv_throttle_check(PDO $db, string $bucket, int $max, int $window): void
{
    $row = inv_query($db, 'SELECT COUNT(*) AS n, MIN(hit_at) AS first FROM throttle WHERE bucket = ? AND hit_at > ?', [inv_bucket($bucket), time() - $window])->fetch();
    if ((int) $row['n'] >= $max) {
        $wait = max(60, (int) $row['first'] + $window - time());
        throw new InvError(429, 'too_many', ['retry_after' => $wait]);
    }
}

function inv_throttle_hit(PDO $db, string $bucket): void
{
    inv_query($db, 'INSERT INTO throttle (bucket, hit_at) VALUES (?, ?)', [inv_bucket($bucket), time()]);
    if (random_int(1, 40) === 1) {
        inv_query($db, 'DELETE FROM throttle WHERE hit_at < ?', [time() - 86400]);
        inv_query($db, 'DELETE FROM sessions WHERE expires_at < ?', [time()]);
    }
}

function inv_throttle_clear(PDO $db, string $bucket): void
{
    inv_query($db, 'DELETE FROM throttle WHERE bucket = ?', [inv_bucket($bucket)]);
}

/* ------------------------------------------------------------------ Comptes */

function inv_email(string $value): string
{
    $email = strtolower(trim($value));
    if (strlen($email) > 190 || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        throw new InvError(422, 'invalid_email');
    }
    return $email;
}

function inv_new_password(string $password, string $email): string
{
    if (strlen($password) < 8) {
        throw new InvError(422, 'password_short');
    }
    // bcrypt ignore tout ce qui dépasse 72 octets.
    if (strlen($password) > 72) {
        throw new InvError(422, 'password_long');
    }
    $weak = ['12345678', '123456789', '1234567890', 'password', 'password1', 'azertyui', 'azerty123', 'azertyuiop', 'qwertyui', 'qwerty123', 'motdepasse', '00000000', '11111111', 'abcd1234', 'innovate', 'innovate1'];
    $low  = strtolower($password);
    if (in_array($low, $weak, true) || $low === $email || preg_match('/^(.)\1+$/', $password)) {
        throw new InvError(422, 'password_weak');
    }
    return $password;
}

/** Même durée de calcul que le compte existe ou non. */
function inv_verify(string $secret, ?string $hash): bool
{
    if ($hash === null) {
        password_hash($secret, PASSWORD_DEFAULT);
        return false;
    }
    return password_verify($secret, $hash);
}

function inv_make_code(): string
{
    $code = '';
    for ($i = 0; $i < 16; $i++) {
        $code .= INV_CODE_ALPHABET[random_int(0, 31)];
    }
    return implode('-', str_split($code, 4));
}

function inv_normalize_code(string $code): string
{
    return preg_replace('/[^A-Z0-9]/', '', strtoupper($code));
}

/**
 * Les formules sont-elles appliquées ? Oui par défaut (v9) : Gratuit, Essai de 7 jours, Essentiel, Premium ont de vraies différences.
 * L'administrateur peut décocher « Activer les abonnements » pour revenir à un mode « lancement » où tout le monde a l'Essentiel.
 * Il n'est plus nécessaire qu'un moyen de paiement soit renseigné : tant que Wave n'est pas ouvert, la page Abonnement l'indique clairement.
 */
function inv_paywall_active(?PDO $db = null): bool
{
    static $cache = null;
    if ($cache !== null) return $cache;
    $db = $db ?: (isset($GLOBALS['INV']['db']) ? $GLOBALS['INV']['db'] : null);
    if (!$db) return false; // pas de base disponible : on ne mémorise pas ce faux résultat
    try {
        $on = inv_query($db, "SELECT setting_value FROM app_settings WHERE setting_key='paywall_enabled'")->fetchColumn();
        if ($on === '0') return $cache = false;
        $priced = (int) inv_query($db, "SELECT COUNT(*) FROM plans WHERE is_active=1 AND code<>'free_trial' AND (price_week>0 OR price_month>0 OR price_year>0)")->fetchColumn();
        return $cache = ($priced > 0);
    } catch (Throwable $e) {
        return $cache = false;
    }
}

/** État du compte : trial (essai en cours), paid (formule active) ou expired (essai terminé, rien de payé). */
function inv_access(array $row): array
{
    $now = time();
    if (($row['role'] ?? '') === 'super_admin') return ['state' => 'paid', 'plan' => 'admin', 'ends' => 0, 'days' => 0];
    $plan = isset($row['plan_code']) ? (string) $row['plan_code'] : 'free_trial';
    $pe = (int) ($row['plan_ends_at'] ?? 0);
    if ($plan !== 'free_trial' && ($row['subscription_status'] ?? '') === 'active' && ($pe === 0 || $pe > $now)) {
        return ['state' => 'paid', 'plan' => $plan, 'ends' => $pe, 'days' => $pe ? (int) ceil(($pe - $now) / 86400) : 0];
    }
    $te = (int) ($row['trial_ends_at'] ?? 0);
    if ($te > $now) return ['state' => 'trial', 'plan' => 'free_trial', 'ends' => $te, 'days' => (int) ceil(($te - $now) / 86400)];
    return ['state' => 'expired', 'plan' => $plan, 'ends' => $pe ?: $te, 'days' => 0];
}

/** Depuis la v8, un compte n'est plus jamais bloqué : sans formule, il garde la formule gratuite (permanente). */
function inv_has_access(array $row): bool
{
    return true;
}

/**
 * Niveau d'un compte : 0 = gratuit, 1 = Essentiel (candidat) ou Entreprise (recruteur), 2 = Premium ou Entreprise Premium.
 * Source : admin, paid (formule active), trial (essai de départ), launch (paiements pas encore ouverts : tout le monde a le niveau 1), free.
 */
function inv_tier(array $row): array
{
    $aud = (($row['role'] ?? '') === 'recruiter') ? 'recruiter' : 'candidate';
    $names = $aud === 'recruiter' ? ['free', 'business', 'business_plus'] : ['free', 'essential', 'premium'];
    $a = inv_access($row);
    if (($row['role'] ?? '') === 'super_admin') return ['audience' => 'candidate', 'rank' => 2, 'tier' => 'premium', 'source' => 'admin'];
    if ($a['state'] === 'paid') {
        $map = ['starter' => 1, 'professional' => 2, 'business' => 1, 'business_plus' => 2];
        $rank = isset($map[$a['plan']]) ? $map[$a['plan']] : 1;
        $period = isset($row['plan_period']) ? (string) $row['plan_period'] : '';
        return ['audience' => $aud, 'rank' => $rank, 'tier' => $names[$rank], 'source' => 'paid', 'period' => in_array($period, ['week', 'month', 'year'], true) ? $period : 'month'];
    }
    if ($a['state'] === 'trial') return ['audience' => $aud, 'rank' => 1, 'tier' => $names[1], 'source' => 'trial'];
    if (!inv_paywall_active()) return ['audience' => $aud, 'rank' => 1, 'tier' => $names[1], 'source' => 'launch'];
    return ['audience' => $aud, 'rank' => 0, 'tier' => $names[0], 'source' => 'free'];
}

/**
 * Droits d'un candidat. null = illimité. Trois choses les déterminent : le niveau (0 Gratuit, 1 Essentiel, 2 Premium),
 * la source (l'essai de 7 jours est plus restreint que la formule payante qu'il fait goûter) et la durée payée (semaine, mois, an).
 * Les droits d'un recruteur (offres, contacts…) viennent de la table des formules.
 */
function inv_entitlements(int $rank, string $source = 'paid', string $period = ''): array
{
    $all = ['pdf', 'docx', 'txt', 'html', 'png'];
    $t = [
        // Gratuit : permanent, jamais bloquant
        0 => ['cvMax' => 1, 'lettersPerMonth' => 1, 'templates' => 0, 'trialTemplates' => false, 'watermark' => true, 'word' => false, 'formats' => ['pdf'],
              'studio' => false, 'assistant' => false, 'dictation' => false, 'alerts' => false, 'match' => 0, 'statusNotify' => false, 'history' => 5,
              'boost' => false, 'stats' => false, 'badge' => false, 'exportsPerWeek' => null, 'zipBackup' => false],
        // Essentiel
        1 => ['cvMax' => 5, 'lettersPerMonth' => 5, 'templates' => 1, 'trialTemplates' => false, 'watermark' => false, 'word' => true, 'formats' => $all,
              'studio' => false, 'assistant' => false, 'dictation' => false, 'alerts' => true, 'match' => 1, 'statusNotify' => true, 'history' => null,
              'boost' => false, 'stats' => false, 'badge' => false, 'exportsPerWeek' => null, 'zipBackup' => false],
        // Premium
        2 => ['cvMax' => null, 'lettersPerMonth' => null, 'templates' => 2, 'trialTemplates' => false, 'watermark' => false, 'word' => true, 'formats' => $all,
              'studio' => true, 'assistant' => true, 'dictation' => true, 'alerts' => true, 'match' => 2, 'statusNotify' => true, 'history' => null,
              'boost' => true, 'stats' => true, 'badge' => true, 'exportsPerWeek' => null, 'zipBackup' => false],
    ];
    $e = $t[max(0, min(2, $rank))];
    if ($source === 'trial') {
        // Essai de 7 jours : on goûte, sans les sorties Word/image, ni Studio, ni dictée. Après l'essai, retour à Gratuit (rien n'est supprimé).
        $e = array_merge($t[0], ['cvMax' => 2, 'lettersPerMonth' => 2, 'trialTemplates' => true, 'history' => 10, 'alerts' => true, 'formats' => ['pdf', 'txt']]);
    } elseif ($source === 'paid') {
        if ($period === 'week') {
            // Formule à la semaine : tout le niveau, mais avec un plafond de téléchargements pour que la différence se sente.
            $e['exportsPerWeek'] = 10;
        } elseif ($period === 'year') {
            $e['zipBackup'] = true;
        }
    }
    return $e;
}

function inv_public_user(array $row): array
{
    $a = inv_access($row);
    $tier = inv_tier($row);
    $paywall = inv_paywall_active();
    return [
        'id' => (int) $row['id'], 'name' => $row['name'], 'email' => $row['email'],
        'role' => isset($row['role']) ? $row['role'] : 'candidate',
        'accountStatus' => isset($row['account_status']) ? $row['account_status'] : 'active',
        'trialStartedAt' => isset($row['trial_started_at']) ? (int) $row['trial_started_at'] : null,
        // Tant que le paiement n'est pas activé, aucune date limite n'est transmise à l'atelier.
        'trialEndsAt' => $paywall && isset($row['trial_ends_at']) ? (int) $row['trial_ends_at'] : null,
        'planCode' => isset($row['plan_code']) ? $row['plan_code'] : 'free_trial',
        'subscriptionStatus' => $a['state'] === 'paid' ? 'active' : ($a['state'] === 'trial' ? 'trial' : 'expired'),
        'tier' => $tier['tier'], 'tierRank' => $tier['rank'], 'tierSource' => $tier['source'],
        'tierPeriod' => isset($tier['period']) ? $tier['period'] : '',
        'planEndsAt' => $a['state'] === 'paid' && $a['ends'] ? (int) $a['ends'] : null,
        'entitlements' => inv_entitlements($tier['rank'], $tier['source'], isset($tier['period']) ? $tier['period'] : ''),
    ];
}

function inv_cookie_path(): string
{
    // Le cookie doit être lisible par le portail, l'atelier et l'espace administrateur.
    return '/';
}

function inv_set_cookie(string $value, int $expires): void
{
    setcookie(INV_COOKIE, $value, [
        'expires'  => $expires,
        'path'     => inv_cookie_path(),
        'secure'   => inv_is_https(),
        'httponly' => true,
        'samesite' => 'Lax',   // Lax : on reste connecté en arrivant depuis WhatsApp ou un e-mail.
    ]);
}

function inv_open_session(PDO $db, int $userId): void
{
    inv_close_session($db);
    $token   = bin2hex(random_bytes(32));
    $now     = time();
    $expires = $now + INV_SESSION_DAYS * 86400;
    inv_query($db, 'INSERT INTO sessions (token_hash, user_id, created_at, seen_at, expires_at) VALUES (?, ?, ?, ?, ?)', [hash('sha256', $token), $userId, $now, $now, $expires]);
    inv_query($db, 'UPDATE users SET last_login_at = ? WHERE id = ?', [$now, $userId]);
    inv_set_cookie($token, $expires);
}

function inv_token(): string
{
    $t = isset($_COOKIE[INV_COOKIE]) && is_string($_COOKIE[INV_COOKIE]) ? $_COOKIE[INV_COOKIE] : '';
    return preg_match('/^[a-f0-9]{64}$/', $t) ? $t : '';
}

function inv_close_session(PDO $db): void
{
    $token = inv_token();
    if ($token !== '') {
        inv_query($db, 'DELETE FROM sessions WHERE token_hash = ?', [hash('sha256', $token)]);
    }
}

/** Utilisateur connecté, ou null. La session se prolonge tant qu'elle sert. */
function inv_current_user(PDO $db): ?array
{
    $token = inv_token();
    if ($token === '') {
        return null;
    }
    $hash = hash('sha256', $token);
    $row  = inv_query($db, 'SELECT u.*, s.seen_at, s.expires_at FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ?', [$hash])->fetch();
    if (!$row) {
        return null;
    }
    $now = time();
    // Un compte suspendu perd immédiatement l'accès, même avec une session déjà ouverte.
    if (isset($row['account_status']) && $row['account_status'] !== 'active') {
        inv_query($db, 'DELETE FROM sessions WHERE token_hash = ?', [$hash]);
        return null;
    }
    if ((int) $row['expires_at'] < $now) {
        inv_query($db, 'DELETE FROM sessions WHERE token_hash = ?', [$hash]);
        return null;
    }
    if ($now - (int) $row['seen_at'] > 3600) {
        $expires = $now + INV_SESSION_DAYS * 86400;
        inv_query($db, 'UPDATE sessions SET seen_at = ?, expires_at = ? WHERE token_hash = ?', [$now, $expires, $hash]);
        inv_set_cookie($token, $expires);
    }
    return $row;
}

function inv_require_user(PDO $db): array
{
    $user = inv_current_user($db);
    if ($user === null) {
        throw new InvError(401, 'not_logged_in');
    }
    return $user;
}

/** Les actions sensibles redemandent le mot de passe. */
function inv_confirm_password(PDO $db, array $user, string $password): void
{
    $bucket = 'confirm|' . $user['id'];
    inv_throttle_check($db, $bucket, 8, 900);
    if (!password_verify($password, $user['pass_hash'])) {
        inv_throttle_hit($db, $bucket);
        throw new InvError(403, 'wrong_password');
    }
    inv_throttle_clear($db, $bucket);
}

/* ------------------------------------------------------------------ Routes */

function inv_route_health(PDO $db, array $config): array
{
    return ['ok' => true, 'api' => INV_API_VERSION, 'registration' => !empty($config['allow_registration']), 'secure' => empty($config['require_https']) || inv_is_https() || inv_is_local()];
}

function inv_route_me(PDO $db, array $config): array
{
    $user = inv_current_user($db);
    $version = 0;
    if ($user) {
        $v = inv_query($db, 'SELECT version FROM workspaces WHERE user_id = ?', [$user['id']])->fetchColumn();
        $version = $v === false ? 0 : (int) $v;
    }
    return ['user' => $user ? inv_public_user($user) : null, 'version' => $version, 'registration' => !empty($config['allow_registration'])];
}

function inv_route_register(PDO $db, array $config, stdClass $body): array
{
    inv_require_secure($config);
    $registrationOpen = !empty($config['allow_registration']);
    try { $setting = inv_query($db, "SELECT setting_value FROM app_settings WHERE setting_key='registration_open'")->fetchColumn(); if ($setting !== false) $registrationOpen = $setting === '1'; } catch (Throwable $e) { /* configuration antérieure */ }
    try { $maintenance = inv_query($db, "SELECT setting_value FROM app_settings WHERE setting_key='maintenance_mode'")->fetchColumn(); } catch (Throwable $e) { $maintenance = '0'; }
    if ($maintenance === '1') {
        throw new InvError(503, 'maintenance_mode');
    }
    if (!$registrationOpen) {
        throw new InvError(403, 'registration_closed');
    }
    $name = trim(preg_replace('/[\x00-\x1F\x7F]+/', ' ', inv_str($body, 'name', 320)));
    // 80 caractères au maximum, sans exiger l'extension mbstring.
    if ($name === '' || preg_match('/^.{1,80}$/u', $name) !== 1) {
        throw new InvError(422, 'invalid_name');
    }
    $email    = inv_email(inv_str($body, 'email'));
    $password = inv_new_password(inv_str($body, 'password'), $email);
    if (!isset($body->accept) || $body->accept !== true) {
        throw new InvError(422, 'consent_required');
    }
    // Large : de nombreuses personnes partagent la même adresse IP (école, réseau mobile).
    $ipBucket = 'register|' . inv_client_ip();
    inv_throttle_check($db, $ipBucket, 30, 3600);
    inv_throttle_hit($db, $ipBucket);

    if (inv_query($db, 'SELECT id FROM users WHERE email = ?', [$email])->fetch()) {
        throw new InvError(409, 'email_taken');
    }
    $code = inv_make_code();
    $now = time();
    $role = (isset($body->account) && $body->account === 'recruiter') ? 'recruiter' : 'candidate';
    $trialDays = 7;
    try { $setting = inv_query($db, "SELECT setting_value FROM app_settings WHERE setting_key='trial_days'")->fetchColumn(); if ($setting !== false) $trialDays = max(1, min(90, (int)$setting)); } catch (Throwable $e) { /* durée par défaut */ }
    try {
        inv_query($db, "INSERT INTO users (email, name, pass_hash, recovery_hash, created_at, role, account_status, trial_started_at, trial_ends_at, plan_code, subscription_status) VALUES (?, ?, ?, ?, ?, ?, 'active', ?, ?, 'free_trial', 'trial')", [
            $email, $name, password_hash($password, PASSWORD_DEFAULT), password_hash(inv_normalize_code($code), PASSWORD_DEFAULT), $now, $role, $now, $now + $trialDays * 86400,
        ]);
    } catch (PDOException $e) {
        if ($e->getCode() === '23000') {
            throw new InvError(409, 'email_taken');
        }
        throw $e;
    }
    $id = (int) $db->lastInsertId();
    try { inv_query($db, 'INSERT INTO audit_events (actor_user_id,event_type,description,target_user_id,metadata,created_at) VALUES (?,?,?,?,?,?)', [$id, 'user.signup', $role === 'recruiter' ? 'Nouvelle inscription recruteur' : 'Nouvelle inscription candidat', $id, null, $now]); } catch (Throwable $e) { /* l'inscription reste prioritaire si le journal est indisponible */ }
    inv_open_session($db, $id);
    $newUser = inv_query($db, 'SELECT * FROM users WHERE id = ?', [$id])->fetch();
    return ['_status' => 201, 'user' => inv_public_user($newUser), 'recoveryCode' => $code, 'version' => 0];
}

function inv_route_login(PDO $db, array $config, stdClass $body): array
{
    inv_require_secure($config);
    $email    = strtolower(trim(inv_str($body, 'email')));
    $password = inv_str($body, 'password');
    $pair     = 'login|' . inv_client_ip() . '|' . $email;
    $ip       = 'login-ip|' . inv_client_ip();
    $account  = 'login-account|' . $email;
    inv_throttle_check($db, $pair, 6, 900);
    inv_throttle_check($db, $account, 25, 3600);
    inv_throttle_check($db, $ip, 60, 900);

    $row = inv_query($db, 'SELECT * FROM users WHERE email = ?', [$email])->fetch();
    if (!inv_verify($password, $row ? $row['pass_hash'] : null)) {
        inv_throttle_hit($db, $pair);
        inv_throttle_hit($db, $account);
        inv_throttle_hit($db, $ip);
        throw new InvError(401, 'bad_credentials');
    }
    inv_throttle_clear($db, $pair);
    if (isset($row['account_status']) && $row['account_status'] !== 'active') throw new InvError(403, 'account_suspended');
    if (password_needs_rehash($row['pass_hash'], PASSWORD_DEFAULT)) {
        inv_query($db, 'UPDATE users SET pass_hash = ? WHERE id = ?', [password_hash($password, PASSWORD_DEFAULT), $row['id']]);
    }
    inv_open_session($db, (int) $row['id']);
    try { inv_query($db, 'INSERT INTO audit_events (actor_user_id,event_type,description,target_user_id,metadata,created_at) VALUES (?,?,?,?,?,?)', [(int)$row['id'], 'user.login', 'Connexion utilisateur', (int)$row['id'], null, time()]); } catch (Throwable $e) { /* journal facultatif */ }
    $freshUser = inv_query($db, 'SELECT * FROM users WHERE id = ?', [$row['id']])->fetch();
    $v = inv_query($db, 'SELECT version FROM workspaces WHERE user_id = ?', [$row['id']])->fetchColumn();
    return ['user' => inv_public_user($freshUser), 'version' => $v === false ? 0 : (int) $v];
}

function inv_route_logout(PDO $db): array
{
    inv_close_session($db);
    inv_set_cookie('', time() - 3600);
    return ['ok' => true];
}

/** Mot de passe oublié : e-mail et code de récupération remis à l'inscription. */
function inv_route_recover(PDO $db, array $config, stdClass $body): array
{
    inv_require_secure($config);
    $email    = inv_email(inv_str($body, 'email'));
    $code     = inv_normalize_code(inv_str($body, 'code', 100));
    $password = inv_new_password(inv_str($body, 'password'), $email);
    $pair     = 'recover|' . $email;
    $ip       = 'recover-ip|' . inv_client_ip();
    inv_throttle_check($db, $pair, 6, 3600);
    inv_throttle_check($db, $ip, 30, 3600);

    $row  = inv_query($db, 'SELECT * FROM users WHERE email = ?', [$email])->fetch();
    if (!inv_verify($code, $row ? $row['recovery_hash'] : null)) {
        inv_throttle_hit($db, $pair);
        inv_throttle_hit($db, $ip);
        throw new InvError(401, 'bad_recovery');
    }
    $next = inv_make_code();
    inv_query($db, 'UPDATE users SET pass_hash = ?, recovery_hash = ? WHERE id = ?', [
        password_hash($password, PASSWORD_DEFAULT), password_hash(inv_normalize_code($next), PASSWORD_DEFAULT), $row['id'],
    ]);
    inv_query($db, 'DELETE FROM sessions WHERE user_id = ?', [$row['id']]);
    inv_throttle_clear($db, $pair);
    inv_throttle_clear($db, 'login-account|' . $email);
    inv_throttle_clear($db, 'login|' . inv_client_ip() . '|' . $email);
    inv_open_session($db, (int) $row['id']);
    $v = inv_query($db, 'SELECT version FROM workspaces WHERE user_id = ?', [$row['id']])->fetchColumn();
    return ['user' => inv_public_user($row), 'recoveryCode' => $next, 'version' => $v === false ? 0 : (int) $v];
}

function inv_route_password(PDO $db, array $config, stdClass $body): array
{
    inv_require_secure($config);
    $user = inv_require_user($db);
    inv_confirm_password($db, $user, inv_str($body, 'current'));
    $next = inv_new_password(inv_str($body, 'next'), $user['email']);
    inv_query($db, 'UPDATE users SET pass_hash = ? WHERE id = ?', [password_hash($next, PASSWORD_DEFAULT), $user['id']]);
    // Les autres appareils sont déconnectés.
    inv_query($db, 'DELETE FROM sessions WHERE user_id = ? AND token_hash <> ?', [$user['id'], hash('sha256', inv_token())]);
    return ['ok' => true];
}

function inv_route_recovery_code(PDO $db, array $config, stdClass $body): array
{
    inv_require_secure($config);
    $user = inv_require_user($db);
    inv_confirm_password($db, $user, inv_str($body, 'password'));
    $code = inv_make_code();
    inv_query($db, 'UPDATE users SET recovery_hash = ? WHERE id = ?', [password_hash(inv_normalize_code($code), PASSWORD_DEFAULT), $user['id']]);
    return ['recoveryCode' => $code];
}

function inv_route_delete_account(PDO $db, array $config, stdClass $body): array
{
    inv_require_secure($config);
    $user = inv_require_user($db);
    inv_confirm_password($db, $user, inv_str($body, 'password'));
    $db->beginTransaction();
    try {
        inv_query($db, 'DELETE FROM workspaces WHERE user_id = ?', [$user['id']]);
        inv_query($db, 'DELETE FROM sessions WHERE user_id = ?', [$user['id']]);
        inv_query($db, 'DELETE FROM users WHERE id = ?', [$user['id']]);
        $db->commit();
    } catch (Throwable $e) {
        $db->rollBack();
        throw $e;
    }
    inv_set_cookie('', time() - 3600);
    return ['ok' => true];
}

/**
 * Données du compte. Chaque enregistrement indique la version sur laquelle il se base :
 * si un autre appareil a enregistré entre-temps, rien n'est écrasé et le navigateur doit choisir.
 */
function inv_sync_portal_profile(PDO $db, int $userId, stdClass $data, int $now): void
{
    $profile = isset($data->profile) && $data->profile instanceof stdClass ? $data->profile : new stdClass();
    $get = static function (string $key, int $max) use ($profile): string {
        $value = isset($profile->$key) && is_string($profile->$key) ? trim($profile->$key) : '';
        if (function_exists('mb_substr')) return mb_substr($value, 0, $max, 'UTF-8');
        return preg_match('/^.{0,' . $max . '}/us', $value, $m) ? $m[0] : '';
    };
    $birth = $get('birthDate', 10);
    if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $birth) || !checkdate((int) substr($birth, 5, 2), (int) substr($birth, 8, 2), (int) substr($birth, 0, 4))) $birth = null;
    // Seuls les champs encore vides du profil sont complétés à partir de l'atelier.
    inv_query($db, "INSERT INTO user_profiles (user_id,phone,country,city,job_title,birth_date,show_birth_date,bio,updated_at) VALUES (?,?,?,?,?,?,0,?,?)
        ON DUPLICATE KEY UPDATE
        phone=IF(COALESCE(phone,'')='',VALUES(phone),phone),
        job_title=IF(COALESCE(job_title,'')='',VALUES(job_title),job_title),
        birth_date=COALESCE(birth_date,VALUES(birth_date)),
        bio=IF(COALESCE(bio,'')='',VALUES(bio),bio),
        updated_at=VALUES(updated_at)",
        [$userId, $get('phone', 40), '', '', $get('jobTitle', 160), $birth, $get('summary', 3000), $now]);
    // Compétences : donnée dérivée, toujours remise à jour (sert à la correspondance avec les offres).
    $names = [];
    if (isset($profile->skills) && is_array($profile->skills)) {
        foreach ($profile->skills as $sk) {
            $n = is_object($sk) && isset($sk->name) && is_string($sk->name) ? trim($sk->name) : (is_string($sk) ? trim($sk) : '');
            if ($n !== '' && count($names) < 40) $names[] = function_exists('mb_substr') ? mb_substr($n, 0, 60, 'UTF-8') : substr($n, 0, 60);
        }
    }
    try {
        inv_query($db, 'UPDATE user_profiles SET skills_text = ? WHERE user_id = ?', [implode("\n", $names), $userId]);
    } catch (Throwable $e) { /* colonne ajoutée par la migration : sans conséquence avant */ }
}

function inv_route_data(PDO $db, array $config, ?stdClass $body, string $method): array
{
    inv_require_secure($config);
    $user = inv_require_user($db);
    $id   = (int) $user['id'];

    if ($method === 'GET') {
        $row = inv_query($db, 'SELECT version, data, updated_at FROM workspaces WHERE user_id = ?', [$id])->fetch();
        return $row
            ? ['user' => $id, 'version' => (int) $row['version'], 'updatedAt' => (int) $row['updated_at'], 'data' => $row['data']]
            : ['user' => $id, 'version' => 0, 'updatedAt' => 0, 'data' => null];
    }

    // Le navigateur précise le compte visé : un autre onglet a pu changer de compte.
    if (!isset($body->user) || $body->user !== $id) {
        throw new InvError(409, 'other_account');
    }
    if (!isset($body->base) || !is_int($body->base) || $body->base < 0) {
        throw new InvError(400, 'bad_request', ['field' => 'base']);
    }
    $data = isset($body->data) ? $body->data : null;
    if (!is_string($data)) {
        throw new InvError(400, 'bad_request', ['field' => 'data']);
    }
    if (strlen($data) > INV_MAX_DATA) {
        throw new InvError(413, 'too_large');
    }
    $parsed = json_decode($data, false, 32);
    if (!($parsed instanceof stdClass) || !isset($parsed->schema) || $parsed->schema !== 2 || !isset($parsed->profile) || !($parsed->profile instanceof stdClass)) {
        throw new InvError(422, 'invalid_data');
    }

    $now = time();
    if ($body->base === 0) {
        if (!inv_query($db, 'SELECT 1 FROM workspaces WHERE user_id = ?', [$id])->fetch()) {
            try {
                inv_query($db, 'INSERT INTO workspaces (user_id, version, data, updated_at) VALUES (?, 1, ?, ?)', [$id, $data, $now]);
                inv_sync_portal_profile($db, $id, $parsed, $now);
                return ['version' => 1, 'updatedAt' => $now];
            } catch (PDOException $e) {
                if ($e->getCode() !== '23000') {
                    throw $e;
                }
            }
        }
    } else {
        $st = inv_query($db, 'UPDATE workspaces SET data = ?, version = version + 1, updated_at = ? WHERE user_id = ? AND version = ?', [$data, $now, $id, $body->base]);
        if ($st->rowCount() === 1) {
            inv_sync_portal_profile($db, $id, $parsed, $now);
            return ['version' => $body->base + 1, 'updatedAt' => $now];
        }
    }
    $row = inv_query($db, 'SELECT version, updated_at FROM workspaces WHERE user_id = ?', [$id])->fetch();
    throw new InvError(409, 'conflict', ['version' => $row ? (int) $row['version'] : 0, 'updatedAt' => $row ? (int) $row['updated_at'] : 0]);
}
