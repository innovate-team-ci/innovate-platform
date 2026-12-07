<?php
require __DIR__ . '/inc/boot.php';
need_db();
$u = current_user(); $candidate = $u && ($u['role'] ?? 'candidate') === 'candidate'; $recruiter = $u && ($u['role'] ?? '') === 'recruiter';
$money = function ($o) {
    $n = function ($v) { return number_format((int)$v, 0, ',', ' '); };
    if (!$o['salary_min'] && !$o['salary_max']) return '';
    $cur = $o['currency'] === 'XOF' ? 'F CFA' : $o['currency'];
    if ($o['salary_min'] && $o['salary_max']) return $n($o['salary_min']) . ' – ' . $n($o['salary_max']) . ' ' . $cur;
    return ($o['salary_min'] ? 'À partir de ' . $n($o['salary_min']) : 'Jusqu’à ' . $n($o['salary_max'])) . ' ' . $cur;
};

if ($id = (int)get('id', 10)) {
    $o = q('SELECT * FROM job_offers WHERE id=?', [$id])->fetch();
    if (!$o || ($o['status'] !== 'published' && !is_admin() && !($o['status'] === 'closed'))) fail_page(404, 'Offre introuvable', 'Cette annonce n’est plus disponible.');
    $expired = $o['deadline'] && $o['deadline'] < date('Y-m-d');
    $open = $o['status'] === 'published' && !$expired;
    $error = '';
    if (is_post()) {
        require_login(); check_post();
        $action = post('action', 10);
        if ($action === 'save') {
            if (!q('DELETE FROM saved_offers WHERE user_id=? AND offer_id=?', [$u['id'], $id])->rowCount()) q('INSERT INTO saved_offers (user_id,offer_id,created_at) VALUES (?,?,?)', [$u['id'], $id, time()]);
            redirect('offres.php?id=' . $id);
        }
        if ($action === 'apply' && $candidate) {
            $letter = post('cover_letter', 6000);
            if (!$open) $error = 'Les candidatures sont closes pour cette offre.';
            elseif (empty($_POST['share'])) $error = 'Votre accord est nécessaire pour transmettre votre candidature.';
            elseif (!allow_rate('apply|' . $u['id'], 30, 86400)) $error = 'Vous avez atteint la limite de candidatures du jour.';
            else {
                $st = q("INSERT IGNORE INTO job_applications (offer_id,user_id,cover_letter,cv_document,status,created_at,updated_at) VALUES (?,?,?,NULL,'submitted',?,?)", [$id, $u['id'], $letter, time(), time()]);
                if ($st->rowCount()) {
                    notify($u['id'], 'Candidature envoyée', $o['title'] . ' — ' . $o['company'], 'application', 'app/candidatures.php');
                    notify_admins('Nouvelle candidature : ' . $o['title'], $u['name'], 'admin/candidatures.php');
                    if ($o['source'] === 'recruiter' && $o['employer_id']) notify($o['employer_id'], 'Nouvelle candidature : ' . $o['title'], $u['name'], 'application', 'recruteur/candidatures.php?offre=' . $id);
                    audit('application.sent', 'Candidature : ' . $o['title'], $u['id']);
                }
                redirect('offres.php?id=' . $id . '&m=applied');
            }
        }
    }
    $org = !empty($o['org_id']) ? q('SELECT name,status,is_partner,logo FROM organizations WHERE id=?', [(int)$o['org_id']])->fetch() : false;
    $isOwner = $u && (int)$o['employer_id'] === (int)$u['id'];
    if ($o['status'] === 'published' && !$isOwner && !is_admin() && !preg_match('/(^|,)' . $id . '(,|$)/', (string)($_COOKIE['inv_v'] ?? ''))) {
        q('UPDATE job_offers SET views=views+1 WHERE id=?', [$id]);
        $seen = array_slice(array_filter(explode(',', (string)($_COOKIE['inv_v'] ?? '')), 'ctype_digit'), -30); $seen[] = $id;
        if (!headers_sent()) setcookie('inv_v', implode(',', $seen), ['expires' => time() + 86400, 'path' => '/', 'secure' => inv_is_https(), 'httponly' => true, 'samesite' => 'Lax']);
    }
    $applied = $candidate ? q('SELECT status,created_at FROM job_applications WHERE offer_id=? AND user_id=?', [$id, $u['id']])->fetch() : false;
    $saved = $u ? count_of('SELECT COUNT(*) FROM saved_offers WHERE user_id=? AND offer_id=?', [$u['id'], $id]) : 0;
    $prefill = '';
    if ($candidate) { $ws = workspace_of($u['id']); if (!empty($ws['letter']['body']) && ($ws['letter']['company'] ?? '') === $o['company']) $prefill = $ws['letter']['body']; }
    $ld = null;
    if ($o['status'] === 'published' && $open && site_root_url() !== '') {
        $ld = ['@context' => 'https://schema.org', '@type' => 'JobPosting', 'title' => $o['title'], 'description' => text_cut($o['description'], 1500),
            'datePosted' => date('Y-m-d', (int)($o['published_at'] ?: time())), 'hiringOrganization' => ['@type' => 'Organization', 'name' => $o['company']],
            'jobLocation' => ['@type' => 'Place', 'address' => ['@type' => 'PostalAddress', 'addressLocality' => $o['city'], 'addressCountry' => $o['country']]]];
        if ($o['deadline']) $ld['validThrough'] = $o['deadline'];
    }
    open_page($o['title'] . ' — ' . $o['company'], 'offres', ['active' => 'offres', 'desc' => text_cut($o['description'], 150), 'app_title' => 'Offre d’emploi', 'jsonld' => $ld]);
    ?>
    <?php $pills = ''; foreach ([$o['contract_type'], $o['work_mode'], CATEGORIES[$o['sector']] ?? $o['sector'], $money($o)] as $tag) if ($tag) $pills .= '<span class="pill">' . e($tag) . '</span>';
    if ($o['status'] !== 'published') $pills .= status_pill($o['status'], OFFER_STATUS); elseif ($o['deadline']) $pills .= '<span class="pill ' . ($expired ? 's-rejected' : 's-pending') . '">' . ($expired ? 'Clôturée le ' : 'Jusqu’au ') . fmt_date(strtotime($o['deadline'])) . '</span>';
    echo page_head($o['title'], '', ['crumbs' => $u && !is_admin() ? false : [['Offres', 'offres.php']], 'crumb' => 'Offre', 'narrow' => true]); ?>
    <section class="wrap narrow offer-head">
      <p class="meta"><?= $org ? org_logo_html($org, 28) : '' ?><?= icon('building-2') ?><?= e($o['company']) ?><?= $org && $org['status'] === 'verified' ? ' <span class="pill s-approved" title="Existence de l’organisation contrôlée par Innovate">' . icon('badge-check') . 'Organisation vérifiée</span>' : '' ?><?= $org && $org['is_partner'] ? ' <span class="pill s-interview">Partenaire Innovate</span>' : '' ?> &nbsp; <?= icon('map-pin') ?><?= e(trim($o['city'] . ', ' . $o['country'], ', ')) ?></p>
      <p><?= $pills ?></p>
      <?php flash(); echo alert($error); ?>
      <div class="panel offer-body"><?= e($o['description']) ?></div>
<?php if ($candidate && $o['status'] === 'published'): $cEnt = candidate_ent($u); ?>
      <?php if ($cEnt['match'] >= 1): $mp1 = match_profile((int)$u['id']); ?>
        <?php if ($mp1): $m = match_offer($mp1, $o); ?>
        <div class="panel match-panel"><div class="row between"><h2><?= icon('sparkles') ?>Compatibilité avec votre profil</h2><?= match_pill($m['score']) ?></div>
          <?php if ($cEnt['match'] >= 2): ?>
          <ul class="hbars match-parts"><?php foreach ($m['parts'] as $pt): ?><li><span><?= e($pt[0]) ?></span><i style="width:<?= $pt[2] ? round(100 * $pt[1] / $pt[2]) : 0 ?>%"></i><b><?= (int)$pt[1] ?>/<?= (int)$pt[2] ?></b></li><li class="note"><?= e($pt[3]) ?></li><?php endforeach; ?></ul>
          <?php if ($m['found']): ?><p><b>Compétences trouvées dans l’offre :</b> <?= e(implode(', ', $m['found'])) ?>. Citez-les dans votre lettre.</p><?php endif; ?>
          <?php if ($m['unused']): ?><p class="muted small">Compétences de votre profil que l’offre ne mentionne pas : <?= e(implode(', ', $m['unused'])) ?>.</p><?php endif; ?>
          <p class="muted small">Estimation par règles simples (compétences, métier, domaine, lieu). Elle aide à choisir, elle ne prédit pas la décision du recruteur.</p>
          <?php else: ?><p class="muted small">Estimation par règles simples à partir de vos compétences, de votre métier visé et de votre pays. Le détail critère par critère fait partie de la formule Premium.</p><?php endif; ?></div>
        <?php else: ?><div class="panel"><h2><?= icon('sparkles') ?>Compatibilité avec votre profil</h2><p class="muted">Ajoutez vos compétences et votre métier visé dans votre <a href="app/profil.php">profil</a> ou votre <a href="app/cv.php">CV</a> pour voir à quel point cette offre vous correspond.</p></div><?php endif; ?>
      <?php else: ?><div class="panel"><h2><?= icon('sparkles') ?>Compatibilité avec votre profil</h2><p class="muted">Voyez en un coup d’œil si cette offre vous correspond. Cette fonction fait partie de la formule Essentiel. <a href="app/abonnement.php">Voir les formules</a></p></div><?php endif; ?>
<?php endif; ?>
      <?php if ($u): ?><form method="post" class="inline" style="display:block;margin-bottom:16px"><?= csrf_field() ?><button class="btn btn-ghost btn-sm" name="action" value="save"><?= icon('bookmark') ?><?= $saved ? 'Retirer de mes offres gardées' : 'Garder de côté' ?></button></form><?php endif; ?>
      <?php if ($applied): ?><div class="panel"><h2><?= icon('circle-check') ?>Vous avez postulé le <?= fmt_date($applied['created_at']) ?></h2><p><?= status_pill($applied['status'], APPLICATION_STATUS) ?></p><a class="btn btn-ghost" href="app/candidatures.php">Suivre mes candidatures</a></div>
      <?php elseif (!$open): ?><div class="panel center"><p class="muted">Les candidatures sont closes.</p></div>
      <?php elseif ($recruiter || is_admin()): ?><div class="panel center"><p class="muted"><?= $isOwner ? 'Ceci est votre offre.' : 'Seuls les comptes candidats peuvent postuler.' ?></p><?php if ($isOwner): ?><a class="btn btn-ghost" href="recruteur/offres.php?modifier=<?= $id ?>">Modifier l’offre</a><?php endif; ?></div>
      <?php elseif (!$u): ?><div class="panel center"><h2>Postuler</h2><p class="muted">Un compte est nécessaire pour envoyer et suivre votre candidature.</p><div class="row" style="justify-content:center"><a class="btn btn-primary" href="connexion.php?next=<?= rawurlencode('offres.php?id=' . $id) ?>">Se connecter</a><a class="btn btn-ghost" href="inscription.php">Créer un compte</a></div></div>
      <?php elseif ($candidate): ?>
        <form method="post" class="panel"><?= csrf_field() ?><h2><?= icon('send') ?>Postuler</h2>
          <p class="muted">Vérifiez d’abord votre <a href="app/cv.php">CV</a> et votre <a href="app/profil.php">profil</a>. <a href="app/lettres.php?offre=<?= $id ?>">Rédiger une lettre pour cette offre</a>.</p>
          <?= area('Message ou lettre de motivation (facultatif)', 'cover_letter', $prefill, 'class="tall" maxlength="6000"') ?>
          <?= check('share', 'J’accepte que mon nom, mes coordonnées, mon CV et ce message soient transmis à l’équipe Innovate et à l’employeur pour cette candidature.', false, 'required') ?>
          <button class="btn btn-primary btn-lg" name="action" value="apply">Envoyer ma candidature</button>
        </form>
      <?php endif; ?>
      <p class="small muted">Ne payez jamais pour obtenir un emploi. <a href="contact.php?sujet=signalement">Signaler cette annonce</a></p>
    </section>
    <?php page_end(); exit;
}

$f = ['q' => get('q', 80), 'pays' => pick(get('pays', 100), COUNTRIES), 'domaine' => pick(get('domaine', 40), array_keys(CATEGORIES)), 'contrat' => pick(get('contrat', 40), CONTRACTS)];
$where = ["o.status='published'"]; $args = [];
if ($f['q'] !== '') { $like = '%' . addcslashes($f['q'], '%_\\') . '%'; $where[] = '(o.title LIKE ? OR o.company LIKE ? OR o.city LIKE ?)'; array_push($args, $like, $like, $like); }
foreach (['pays' => 'country', 'domaine' => 'sector', 'contrat' => 'contract_type'] as $k => $col) if ($f[$k] !== '') { $where[] = "o.$col=?"; $args[] = $f[$k]; }
$sql = ' FROM job_offers o LEFT JOIN users e ON e.id=o.employer_id WHERE ' . implode(' AND ', $where);
$per = 12; $page = max(1, (int)get('page', 5)); $total = count_of('SELECT COUNT(*)' . $sql, $args);
// Les offres des recruteurs « Entreprise Premium » passent en tête pendant 30 jours, parmi les offres qui correspondent à la recherche.
$feat = '(' . sql_rank_at_least('e', 'recruiter', 2) . ' AND o.published_at>UNIX_TIMESTAMP()-30*86400)';
$rows = q('SELECT o.id,o.title,o.company,o.country,o.city,o.contract_type,o.work_mode,o.sector,o.published_at,o.deadline,o.description,CASE WHEN ' . $feat . ' THEN 1 ELSE 0 END AS featured' . $sql . " ORDER BY featured DESC, o.published_at DESC, o.id DESC LIMIT $per OFFSET " . (($page - 1) * $per), $args)->fetchAll();
$mine = []; $mp = null; $ent = $candidate ? candidate_ent($u) : null;
if ($candidate && $ent['match'] >= 1) $mp = match_profile((int)$u['id']);
if ($candidate) foreach (q('SELECT offer_id FROM job_applications WHERE user_id=?', [$u['id']])->fetchAll() as $r) $mine[(int)$r['offer_id']] = true;
open_page('Offres d’emploi', 'offres', ['active' => 'offres', 'desc' => 'Offres d’emploi, stages et alternances en Afrique et à l’international.']);
?>
<?= page_head('Offres d’emploi', $total ? $total . ' offre' . ($total > 1 ? 's' : '') . ' publiée' . ($total > 1 ? 's' : '') : 'Aucune offre publiée pour le moment', ['eyebrow' => 'Offres', 'crumbs' => $u && !is_admin() ? false : [], 'actions' => '<a class="btn btn-outline" href="publier-offre.php">' . icon('megaphone') . 'Publier une offre</a>']) ?>
<section class="wrap">
<form class="filters" method="get" role="search">
  <?= field('Recherche', 'q', $f['q'], 'type="search" maxlength="80" placeholder="Métier, entreprise, ville"') ?>
  <?= select('Pays', 'pays', COUNTRIES, $f['pays'], 'data-autosubmit', 'Pays') ?>
  <?= select('Domaine', 'domaine', CATEGORIES, $f['domaine'], 'data-autosubmit', 'Domaine') ?>
  <?= select('Contrat', 'contrat', CONTRACTS, $f['contrat'], 'data-autosubmit', 'Contrat') ?>
  <button class="btn btn-primary"><?= icon('search') ?>Chercher</button>
</form>
<?php if ($rows): ?><div class="cards-3"><?php foreach ($rows as $o): ?>
  <a class="card link" href="offres.php?id=<?= (int)$o['id'] ?>"><?php if (!empty($o['featured'])): ?><span class="pill s-interview">À la une</span><?php endif; ?><?php if (isset($mine[(int)$o['id']])): ?><span class="pill s-approved">Candidature envoyée</span><?php endif; ?><span class="pill"><?= e($o['contract_type'] ?: 'Offre') ?></span>
    <?= $mp ? match_pill(match_offer($mp, $o)['score']) : '' ?><h3><?= e($o['title']) ?></h3><p><?= e($o['company']) ?></p><p class="meta"><?= icon('map-pin') ?><?= e(trim($o['city'] . ', ' . $o['country'], ', ')) ?></p><p class="meta"><?= icon('clock') ?><?= e(ago($o['published_at'])) ?></p></a>
<?php endforeach; ?></div>
<?php if ($total > $per): $qs = array_filter($f); ?><p class="row"><?php if ($page > 1): ?><a class="btn btn-ghost" href="offres.php?<?= e(http_build_query($qs + ['page' => $page - 1])) ?>">Précédent</a><?php endif; ?><?php if ($page * $per < $total): ?><a class="btn btn-ghost" href="offres.php?<?= e(http_build_query($qs + ['page' => $page + 1])) ?>">Suivant</a><?php endif; ?></p><?php endif; ?>
<?php else: echo empty_state('briefcase', array_filter($f) ? 'Aucune offre pour ces critères' : 'Les premières offres arrivent', array_filter($f) ? 'Élargissez votre recherche.' : 'Créez votre compte : vous serez averti dès qu’une offre sera publiée.', array_filter($f) ? '<a class="btn btn-ghost" href="offres.php">Effacer les filtres</a>' : ($u ? '' : '<a class="btn btn-primary" href="inscription.php">Créer un compte</a>')); endif; ?>
</section>
<?php page_end();
