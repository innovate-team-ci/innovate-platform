<?php
/** En-têtes, menus et pieds de page : site public, espace candidat et administration. */
const INV_ASSET_VERSION = '9.0.0';
/** Nombre de modèles de CV proposés dans l'atelier (annoncé sur la page Tarifs). */
const INV_CV_TEMPLATES = 20;

function asset($path) { return url('assets/' . $path) . '?v=' . INV_ASSET_VERSION; }

function brand($href = 'index.php')
{
    return '<a class="brand" href="' . url($href) . '"><img src="' . asset('img/innovate-logo-128.png') . '" alt="" width="40" height="40"><span><b>Innovate</b><small>Carrière &amp; Opportunités</small></span></a>';
}

function html_head($title, $desc, $bodyClass, $extra = '')
{
    $full = $title === '' ? 'Innovate — Carrière & Opportunités' : $title . ' · Innovate';
    echo '<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
        . '<title>' . e($full) . '</title><meta name="description" content="' . e($desc) . '"><meta name="theme-color" content="#060b2a">'
        . '<meta property="og:title" content="' . e($full) . '"><meta property="og:description" content="' . e($desc) . '">'
        . '<link rel="icon" href="' . asset('img/innovate-favicon-32.png') . '" type="image/png" sizes="32x32"><link rel="icon" href="' . asset('img/innovate-favicon-48.png') . '" type="image/png" sizes="48x48">'
        . '<link rel="shortcut icon" href="' . url('favicon.ico') . '"><link rel="apple-touch-icon" href="' . asset('img/innovate-apple-touch-180.png') . '">'
        . '<link rel="preload" href="' . url('assets/fonts/poppins-latin-700-normal.woff2') . '" as="font" type="font/woff2" crossorigin>'
        . '<link rel="stylesheet" href="' . asset('css/site.css') . '"><script src="' . asset('js/site.js') . '" defer></script>' . $extra . '</head>'
        . '<body class="' . e($bodyClass) . '" data-base="' . e(INV_BASE) . '"><a class="skip" href="#contenu">Aller au contenu</a>';
}

/* Menu du site : exactement les mêmes mots dans l'en-tête, le menu du téléphone et le pied de page.
   [nom, adresse, icône] */
const PUBLIC_NAV = [
    'accueil' => ['Accueil', 'index.php', 'house'],
    'offres' => ['Offres d’emploi', 'offres.php', 'briefcase'],
    'fonctionnalites' => ['Fonctionnalités', 'fonctionnalites.php', 'layout-grid'],
    'tarifs' => ['Tarifs', 'tarifs.php', 'credit-card'],
    'recruteurs' => ['Recruteurs', 'talents.php', 'users'],
    'aide' => ['Aide', 'aide.php', 'circle-help'],
];
/** Pages complémentaires : menu « Menu » du téléphone et pied de page. */
const PUBLIC_MORE = [
    'marches' => ['Marchés', 'marches.php', 'globe'],
    'actualites' => ['Actualités', 'actualites.php', 'newspaper'],
    'apropos' => ['À propos', 'a-propos.php', 'info'],
    'contact' => ['Contact', 'contact.php', 'mail'],
];

/** Adresse complète du site (https://domaine/dossier/), ou '' si l'hôte est inhabituel. */
function site_root_url()
{
    $host = $_SERVER['HTTP_HOST'] ?? '';
    if (!preg_match('/^[a-z0-9.-]+(:\d{2,5})?$/i', $host)) return '';
    $https = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https');
    $dir = str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'] ?? '/'));
    for ($i = substr_count(INV_BASE, '../'); $i > 0; $i--) $dir = dirname($dir);
    return ($https ? 'https' : 'http') . '://' . $host . rtrim($dir === '.' ? '' : $dir, '/') . '/';
}

/** Balises utiles au référencement et au partage (lien canonique, aperçu sur les réseaux, données structurées). */
function head_extras($title, $desc, array $o)
{
    $h = '';
    $root = site_root_url();
    if (!empty($o['noindex'])) return '<meta name="robots" content="noindex,nofollow">';
    if ($root === '') return '';
    if (INV_BASE === '') {
        $self = basename($_SERVER['SCRIPT_NAME'] ?? 'index.php');
        $canon = $root . ($self === 'index.php' ? '' : $self);
        $id = isset($_GET['id']) && is_string($_GET['id']) && ctype_digit($_GET['id']) ? (int)$_GET['id'] : 0;
        if ($id) $canon .= '?id=' . $id;
        $h .= '<link rel="canonical" href="' . e($canon) . '"><meta property="og:url" content="' . e($canon) . '">';
    }
    $full = $title === '' ? 'Innovate — Carrière & Opportunités' : $title . ' · Innovate';
    $img = $root . 'assets/img/innovate-og-1200.png';
    $h .= '<meta property="og:type" content="website"><meta property="og:site_name" content="Innovate"><meta property="og:locale" content="fr_FR">'
        . '<meta property="og:image" content="' . e($img) . '"><meta name="twitter:card" content="summary_large_image">'
        . '<meta name="twitter:title" content="' . e($full) . '"><meta name="twitter:description" content="' . e($desc) . '"><meta name="twitter:image" content="' . e($img) . '">';
    if (!empty($o['jsonld'])) $h .= '<script type="application/ld+json">' . json_encode($o['jsonld'], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP) . '</script>';
    return $h;
}

function page_start($title, array $o = [])
{
    $GLOBALS['INV_LAYOUT'] = empty($o['bare']) ? 'public' : 'bare';
    $GLOBALS['INV_CTA'] = !empty($o['bare']) ? false : ($o['cta'] ?? true);
    $active = $o['active'] ?? '';
    $desc = $o['desc'] ?? 'Créez votre CV et vos lettres de motivation, suivez vos candidatures et découvrez des opportunités en Afrique et à l’international.';
    html_head($title, $desc, ($o['body'] ?? '') . ' public', head_extras($title, $desc, $o));
    $user = function_exists('current_user') ? current_user() : null;
    $home = $user ? home_for($user) : '';
    echo '<header class="site-header"><div class="wrap header-row">' . brand();
    echo '<nav class="main-nav" aria-label="Navigation principale">';
    foreach (PUBLIC_NAV as $k => $n) echo '<a href="' . url($n[1]) . '"' . ($k === $active ? ' class="on" aria-current="page"' : '') . '>' . e($n[0]) . '</a>';
    echo '</nav><div class="header-actions">';
    if ($user) echo '<a class="btn btn-ghost" href="' . url('deconnexion.php') . '">' . icon('log-out') . 'Quitter</a><a class="btn btn-primary" href="' . url($home) . '">' . icon('layout-dashboard') . 'Mon espace</a>';
    else echo '<a class="btn btn-ghost" href="' . url('connexion.php') . '">' . icon('user') . 'Se connecter</a><a class="btn btn-primary" href="' . url('inscription.php') . '">' . icon('user-plus') . 'Créer un compte</a>';
    echo '</div><div class="mobile-actions"><a class="icon-btn" href="' . url($user ? $home : 'connexion.php') . '" aria-label="' . ($user ? 'Mon espace' : 'Se connecter') . '">' . icon('user') . '</a>'
        . '<button class="burger" type="button" data-menu-open aria-label="Ouvrir le menu" aria-controls="menu-mobile" aria-expanded="false">' . icon('menu') . '<span>Menu</span></button></div></div></header>';
    mobile_menu($user, $home);
    echo '<main id="contenu">';
}

/** Titre d'une page publique : fil d'Ariane, titre, phrase d'explication, actions. Même présentation sur tous les écrans.
    Options : eyebrow (petit titre), crumbs (liste [nom, adresse] ou false), actions (HTML), center. */
function page_head($title, $lead = '', array $o = [])
{
    $crumbs = $o['crumbs'] ?? [];
    $h = '<section class="wrap page-head' . (!empty($o['center']) ? ' page-head-center' : '') . (!empty($o['narrow']) ? ' narrow' : '') . '">';
    if ($crumbs !== false) {
        $h .= '<nav class="crumbs" aria-label="Fil d’Ariane"><a href="' . url('index.php') . '">Accueil</a>';
        foreach ($crumbs as $c) $h .= '<i aria-hidden="true">›</i><a href="' . url($c[1]) . '">' . e($c[0]) . '</a>';
        $h .= '<i aria-hidden="true">›</i><span aria-current="page">' . e($o['crumb'] ?? $title) . '</span></nav>';
    }
    $h .= '<div class="page-head-row"><div>';
    if (!empty($o['eyebrow'])) $h .= '<p class="eyebrow">' . e($o['eyebrow']) . '</p>';
    $h .= '<h1>' . e($title) . '</h1>' . ($lead !== '' ? '<p class="lead-sm">' . e($lead) . '</p>' : '') . '</div>';
    if (!empty($o['actions'])) $h .= '<div class="page-head-actions">' . $o['actions'] . '</div>';
    return $h . '</div></section>';
}

/** Une question et sa réponse, repliables sans JavaScript. */
function faq_item($question, $answerHtml)
{
    return '<details class="faq"><summary><span>' . e($question) . '</span>' . icon('chevron-down') . '</summary><div class="faq-body">' . $answerHtml . '</div></details>';
}

/** Bandeau final : une seule invitation à agir, adaptée à la personne (visiteur ou membre). */
function cta_band()
{
    $user = function_exists('current_user') ? current_user() : null;
    if ($user && ($user['role'] ?? '') === 'super_admin') return;
    $trial = (int)setting('trial_days', '7');
    $rec = $user && ($user['role'] ?? '') === 'recruiter';
    echo '<section class="wrap block"><div class="cta-band"><div><h2>' . ($user ? 'Reprenez là où vous vous êtes arrêté' : 'Prêt à préparer votre prochaine candidature ?') . '</h2>'
        . '<p>' . ($rec ? 'Vos offres, vos candidatures reçues et votre vérification vous attendent.' : ($user ? 'Votre CV, vos lettres et vos candidatures vous attendent.' : 'Créez votre compte en une minute : ' . $trial . ' jours d’essai, sans carte bancaire.')) . '</p></div><div class="cta-actions">';
    if ($user) echo '<a class="btn btn-primary btn-lg" href="' . url(home_for($user)) . '">Ouvrir mon espace' . icon('arrow-right') . '</a>';
    else echo '<a class="btn btn-primary btn-lg" href="' . url('inscription.php') . '">Créer mon compte gratuit' . icon('arrow-right') . '</a><a class="btn btn-outline btn-lg" href="' . url('inscription.php?type=recruteur') . '">Je recrute</a>';
    echo '</div></div></section>';
}

/** Page ouverte à tous (ex. les offres) : un membre connecté la voit dans son espace, avec le même menu. */
function open_page($title, $active, array $o = [])
{
    $user = function_exists('current_user') ? current_user() : null;
    if ($user && ($user['role'] ?? '') !== 'super_admin') app_start($o['app_title'] ?? $title, ($user['role'] ?? '') === 'recruiter' ? '' : $active);
    else page_start($title, $o);
}

/** Menu du téléphone : mon espace (si connecté), puis le site, avec les mêmes mots que l'en-tête de l'ordinateur. */
function mobile_menu($user, $home)
{
    echo '<div class="drawer" id="menu-mobile" hidden><div class="drawer-back" data-menu-close></div><div class="drawer-panel" role="dialog" aria-modal="true" aria-label="Menu">'
        . '<div class="drawer-head"><div><b>INNOVATE</b><small>MENU</small></div><button type="button" data-menu-close aria-label="Fermer le menu">' . icon('x') . '</button></div>';
    if ($user && $user['role'] !== 'super_admin') {
        echo '<p class="drawer-title">Mon espace</p><nav>';
        foreach ($user['role'] === 'recruiter' ? REC_NAV : APP_NAV as $k => $n) echo '<a href="' . url($n[2]) . '">' . icon($n[0]) . '<span>' . e($n[1]) . '</span>' . nav_lock($k, $user) . '</a>';
        echo '</nav>';
    } elseif ($user) {
        echo '<p class="drawer-title">Administration</p><nav><a href="' . url($home) . '">' . icon('layout-dashboard') . '<span>Vue d’ensemble</span></a></nav>';
    } else {
        echo '<div class="drawer-user"><b>Rejoignez Innovate</b><a class="btn btn-teal" href="' . url('inscription.php') . '">Créer un compte</a><a class="btn btn-ghost" href="' . url('connexion.php') . '">Se connecter</a><a class="btn btn-ghost" href="' . url('inscription.php?type=recruteur') . '">Je recrute</a></div>';
    }
    echo '<p class="drawer-title">Le site</p><nav>';
    foreach (PUBLIC_NAV + PUBLIC_MORE as $l) { if ($user && $l[1] === 'offres.php' && $user['role'] === 'candidate') continue; echo '<a href="' . url($l[1]) . '">' . icon($l[2]) . '<span>' . e($l[0]) . '</span></a>'; }
    echo '</nav>';
    if ($user) echo '<div class="drawer-user"><a class="btn btn-ghost" href="' . url('deconnexion.php') . '">' . icon('log-out') . 'Se déconnecter</a></div>';
    echo '<p class="drawer-extra"><a href="' . url('conditions.php') . '">Conditions</a> · <a href="' . url('confidentialite.php') . '">Confidentialité</a></p>'
        . '<button type="button" class="btn btn-ghost install" data-install hidden>' . icon('download') . 'Installer l’application</button></div></div>';
}

/** Pied de page : mêmes colonnes et mêmes mots sur téléphone et sur ordinateur (la grille s'adapte, rien n'est caché). */
function site_footer()
{
    $cols = [
        'Candidats' => [['Créer mon CV', 'inscription.php'], ['Offres d’emploi', 'offres.php'], ['Fonctionnalités', 'fonctionnalites.php'], ['Tarifs', 'tarifs.php'], ['Créer un compte', 'inscription.php']],
        'Recruteurs' => [['Créer un compte recruteur', 'inscription.php?type=recruteur'], ['Publier une offre', 'publier-offre.php'], ['Voir les talents', 'talents.php'], ['Tarifs recruteurs', 'tarifs.php?public=recruteur']],
        'Innovate' => [['À propos', 'a-propos.php'], ['Actualités', 'actualites.php'], ['Aide', 'aide.php'], ['Contact', 'contact.php'], ['Conditions', 'conditions.php'], ['Confidentialité', 'confidentialite.php']],
    ];
    echo '<footer class="site-footer"><div class="wrap"><div class="footer-grid"><div class="footer-about">' . brand()
        . '<p>Votre CV, vos lettres et vos candidatures au même endroit, pour les talents d’Afrique et d’ailleurs.</p><div class="socials">';
    // Chaque icône apparaît dès que son lien est saisi dans Administration > Paramètres.
    foreach (['linkedin' => 'LinkedIn', 'youtube' => 'YouTube', 'facebook' => 'Facebook', 'twitter-x' => 'X', 'whatsapp' => 'WhatsApp'] as $k => $label) {
        $link = function_exists('setting') ? setting('social_' . $k) : '';
        if ($link && preg_match('#^https://#', $link)) echo '<a href="' . e($link) . '" rel="noopener noreferrer" target="_blank" aria-label="' . $label . '">' . social_icon($k) . '</a>';
    }
    echo '</div></div>';
    foreach ($cols as $title => $links) {
        echo '<nav class="footer-col" aria-label="' . e($title) . '"><h2>' . e($title) . '</h2><ul>';
        foreach ($links as $l) echo '<li><a href="' . url($l[1]) . '">' . e($l[0]) . '</a></li>';
        echo '</ul></nav>';
    }
    echo '</div><div class="footer-bottom"><p>© ' . date('Y') . ' Innovate. Tous droits réservés.</p><p class="footer-note">Ne payez jamais pour obtenir un emploi.</p></div></div></footer>';
}

/* Un seul vocabulaire partout : menu latéral, titre de la page, menu du téléphone et barre du bas.
   [icône, nom complet (= titre de la page), adresse, nom court pour la barre du bas ('' = pas dans la barre)] */
const APP_NAV = [
    'accueil' => ['house', 'Accueil', 'app/index.php', 'Accueil'], 'cv' => ['file-text', 'Mon CV', 'app/cv.php', 'Mon CV'],
    'lettres' => ['mail', 'Mes lettres', 'app/lettres.php', 'Lettres'], 'studio' => ['palette', 'Studio', 'app/cv.php?view=studio', ''], 'offres' => ['briefcase', 'Offres d’emploi', 'offres.php', 'Offres'],
    'candidatures' => ['clipboard-list', 'Mes candidatures', 'app/candidatures.php', 'Candidatures'], 'profil' => ['user', 'Mon profil', 'app/profil.php', ''],
    'notifications' => ['bell', 'Notifications', 'app/notifications.php', ''], 'abonnement' => ['credit-card', 'Abonnement', 'app/abonnement.php', ''], 'compte' => ['settings', 'Mon compte', 'app/compte.php', ''],
];
const REC_NAV = [
    'accueil' => ['layout-dashboard', 'Tableau de bord', 'recruteur/index.php', 'Accueil'], 'organisation' => ['building-2', 'Mon organisation', 'recruteur/organisation.php', 'Organisation'],
    'offres' => ['briefcase', 'Mes offres', 'recruteur/offres.php', 'Offres'], 'candidatures' => ['clipboard-list', 'Candidatures reçues', 'recruteur/candidatures.php', 'Candidats'],
    'statistiques' => ['chart-column', 'Statistiques', 'recruteur/statistiques.php', ''], 'demandes' => ['handshake', 'Mises en relation', 'recruteur/demandes.php', ''], 'talents' => ['users', 'Catalogue de talents', 'talents.php', ''],
    'abonnement' => ['credit-card', 'Abonnement', 'recruteur/abonnement.php', 'Abonnement'], 'notifications' => ['bell', 'Notifications', 'app/notifications.php', ''],
    'compte' => ['settings', 'Mon compte', 'app/compte.php', ''],
];
const ADMIN_NAV = [
    'accueil' => ['layout-dashboard', 'Vue d’ensemble', 'admin/index.php', 'Accueil'], 'demandes' => ['handshake', 'Mises en relation', 'admin/demandes.php', 'Relations'],
    'organisations' => ['building-2', 'Organisations', 'admin/organisations.php', 'Organisations'], 'talents' => ['badge-check', 'Profils talents', 'admin/talents.php', ''],
    'offres' => ['briefcase', 'Offres', 'admin/offres.php', 'Offres'], 'paiements' => ['wallet', 'Paiements', 'admin/paiements.php', 'Paiements'],
    'candidatures' => ['clipboard-list', 'Candidatures', 'admin/candidatures.php', ''], 'utilisateurs' => ['users', 'Utilisateurs', 'admin/utilisateurs.php', ''],
    'actualites' => ['newspaper', 'Actualités', 'admin/actualites.php', ''], 'medias' => ['folder-open', 'Images et vidéos', 'admin/medias.php', ''], 'messages' => ['inbox', 'Messages reçus', 'admin/messages.php', ''],
    'parametres' => ['settings', 'Paramètres', 'admin/parametres.php', ''], 'journal' => ['activity', 'Journal', 'admin/journal.php', ''],
];

/** Bandeau « étapes » : 1 Écrire — 2 Aperçu. $current commence à 1. */
function steps(array $labels, $current)
{
    $h = '<ol class="steps" aria-label="Étapes">';
    foreach ($labels as $i => $label) {
        $n = $i + 1; $cls = $n < $current ? 'done' : ($n === $current ? 'now' : '');
        $h .= '<li class="' . $cls . '"' . ($n === $current ? ' aria-current="step"' : '') . '><i>' . ($n < $current ? icon('check') : $n) . '</i><span>' . e($label) . '</span></li>';
    }
    return $h . '</ol>';
}
/** Phrase d'aide sous le titre : ce que l'on fait ici, en mots simples. */
function intro($text) { return '<p class="intro">' . e($text) . '</p>'; }
/** Lien « retour » placé avant le contenu. */
function back_link($label, $href) { return '<p class="back"><a href="' . url($href) . '">' . icon('arrow-left') . e($label) . '</a></p>'; }

/** Petit cadenas à côté d'une entrée du menu quand la formule du compte ne l'inclut pas (aujourd'hui : le Studio, réservé à Premium). */
function nav_lock($key, $user)
{
    if ($key !== 'studio' || !$user || ($user['role'] ?? '') === 'recruiter' || !function_exists('candidate_ent')) return '';
    $ent = candidate_ent($user);
    return empty($ent['studio']) ? '<i class="nav-lock" title="Formule Premium">' . icon('lock') . '<b class="sr-only">Formule Premium</b></i>' : '';
}

function app_start($title, $active, $admin = false)
{
    $GLOBALS['INV_LAYOUT'] = 'app';
    $user = current_user();
    $rec = !$admin && ($user['role'] ?? '') === 'recruiter';
    $nav = $admin ? ADMIN_NAV : ($rec ? REC_NAV : APP_NAV);
    $home = $admin ? 'admin/index.php' : ($rec ? 'recruteur/index.php' : 'app/index.php');
    html_head($title, 'Votre espace Innovate.', 'app' . ($admin ? ' admin' : '') . ($rec ? ' recruiter' : ''), '<meta name="robots" content="noindex,nofollow">');
    $unread = unread_count();
    $badge = $unread ? '<i class="badge">' . ($unread > 99 ? '99+' : $unread) . '</i>' : '';
    echo '<div class="shell"><aside class="side">' . brand($home) . '<nav aria-label="Navigation de l’espace">';
    foreach ($nav as $k => $n) echo '<a href="' . url($n[2]) . '"' . ($k === $active ? ' class="on" aria-current="page"' : '') . '>' . icon($n[0]) . '<span>' . e($n[1]) . '</span>' . ($k === 'notifications' ? $badge : nav_lock($k, $admin ? null : $user)) . '</a>';
    echo '</nav><div class="side-foot"><a href="' . url('index.php') . '">' . icon('globe') . '<span>Voir le site</span></a><a href="' . url('deconnexion.php') . '">' . icon('log-out') . '<span>Se déconnecter</span></a></div></aside>';
    echo '<div class="main"><header class="topbar"><a class="topbar-brand" href="' . url($home) . '"><img src="' . asset('img/innovate-logo-128.png') . '" alt="Innovate" width="36" height="36"></a><h1>' . e($title) . '</h1>'
        . '<div class="topbar-actions"><a class="icon-btn" href="' . url('app/notifications.php') . '" aria-label="Notifications' . ($unread ? ' : ' . $unread . ' non lues' : '') . '">' . icon('bell') . $badge . '</a>'
        . '<a class="avatar" href="' . url('app/compte.php') . '" aria-label="Mon compte">' . e(initials($user['name'])) . '</a>'
        . '<button class="burger" type="button" data-menu-open aria-label="Ouvrir le menu" aria-controls="menu-app" aria-expanded="false">' . icon('menu') . '<span>Menu</span></button></div></header>';
    echo '<div class="drawer" id="menu-app" hidden><div class="drawer-back" data-menu-close></div><div class="drawer-panel" role="dialog" aria-modal="true" aria-label="Menu"><div class="drawer-head"><div><b>INNOVATE</b><small>' . ($admin ? 'ADMINISTRATION' : ($rec ? 'ESPACE RECRUTEUR' : 'MENU')) . '</small></div><button type="button" data-menu-close aria-label="Fermer le menu">' . icon('x') . '</button></div><nav>';
    foreach ($nav as $k => $n) echo '<a href="' . url($n[2]) . '"' . ($k === $active ? ' class="on" aria-current="page"' : '') . '>' . icon($n[0]) . '<span>' . e($n[1]) . '</span>' . nav_lock($k, $admin ? null : $user) . '</a>';
    echo '</nav><div class="drawer-user"><a class="btn btn-ghost" href="' . url('index.php') . '">' . icon('globe') . 'Voir le site</a><a class="btn btn-ghost" href="' . url('deconnexion.php') . '">' . icon('log-out') . 'Se déconnecter</a></div><button type="button" class="btn btn-ghost install" data-install hidden>' . icon('download') . 'Installer l’application</button></div></div>';
    $tabs = array_filter($nav, function ($n) { return $n[3] !== ''; });
    $GLOBALS['INV_TABS'] = '<nav class="tabbar" aria-label="Raccourcis">';
    foreach ($tabs as $k => $n) $GLOBALS['INV_TABS'] .= '<a href="' . url($n[2]) . '"' . ($k === $active ? ' class="on" aria-current="page"' : '') . '>' . icon($n[0]) . '<span>' . e($n[3]) . '</span></a>';
    $GLOBALS['INV_TABS'] .= '</nav>';
    echo '<main id="contenu" class="content">';
}

function page_end()
{
    $layout = $GLOBALS['INV_LAYOUT'] ?? 'public';
    echo '</main>';
    if ($layout === 'app') echo '</div></div>' . $GLOBALS['INV_TABS'];
    elseif ($layout === 'public') { if (!empty($GLOBALS['INV_CTA'])) cta_band(); site_footer(); }
    echo '</body></html>';
}

/** Message de confirmation après un enregistrement (liste fermée). */
function flash()
{
    $all = ['saved' => 'Enregistré.', 'sent' => 'Envoyé.', 'published' => 'Offre publiée et candidats concernés avertis.', 'deleted' => 'Supprimé.',
        'applied' => 'Candidature envoyée.', 'pending' => 'Profil enregistré. Il sera visible après validation par l’équipe.', 'password' => 'Mot de passe modifié.', 'read' => 'Tout est marqué comme lu.'];
    $k = isset($_GET['m']) && is_string($_GET['m']) ? $_GET['m'] : '';
    if (isset($all[$k])) echo '<div class="alert ok" role="status">' . icon('circle-check') . '<span>' . e($all[$k]) . '</span></div>';
}
function alert($message, $type = 'error')
{
    if ($message === '') return '';
    return '<div class="alert ' . $type . '" role="alert">' . icon($type === 'ok' ? 'circle-check' : 'triangle-alert') . '<span>' . e($message) . '</span></div>';
}

/* ---------- Champs de formulaire ---------- */
function field($label, $name, $value = '', $attrs = '', $hint = '')
{
    return '<label class="field"><span>' . e($label) . '</span><input name="' . e($name) . '" value="' . e($value) . '" ' . $attrs . '>' . ($hint ? '<small>' . e($hint) . '</small>' : '') . '</label>';
}
function area($label, $name, $value = '', $attrs = '', $hint = '')
{
    return '<label class="field"><span>' . e($label) . '</span><textarea name="' . e($name) . '" ' . $attrs . '>' . e($value) . '</textarea>' . ($hint ? '<small>' . e($hint) . '</small>' : '') . '</label>';
}
function select($label, $name, array $options, $value = '', $attrs = '', $empty = null)
{
    // Une liste simple utilise la valeur comme libellé.
    $list = array_keys($options) === range(0, count($options) - 1) ? array_combine($options, $options) : $options;
    $h = '<label class="field"><span>' . e($label) . '</span><select name="' . e($name) . '" ' . $attrs . '>';
    if ($empty !== null) $h .= '<option value="">' . e($empty) . '</option>';
    foreach ($list as $k => $v) $h .= '<option value="' . e($k) . '"' . ((string)$k === (string)$value ? ' selected' : '') . '>' . e($v) . '</option>';
    return $h . '</select></label>';
}
function check($name, $label, $checked = false, $attrs = '')
{
    return '<label class="check"><input type="checkbox" name="' . e($name) . '" value="1"' . ($checked ? ' checked' : '') . ' ' . $attrs . '><span>' . e($label) . '</span></label>';
}
function status_pill($status, array $labels)
{
    return '<span class="pill s-' . e($status) . '">' . e($labels[$status] ?? $status) . '</span>';
}
function empty_state($iconName, $title, $text, $cta = '')
{
    return '<div class="empty">' . icon($iconName) . '<h3>' . e($title) . '</h3><p>' . e($text) . '</p>' . $cta . '</div>';
}
