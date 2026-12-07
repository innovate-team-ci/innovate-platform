<?php
define('INV_BASE', '../');
require __DIR__ . '/../inc/boot.php';
$u = require_candidate(); $id = (int)$u['id'];
$p = profile_of($id); $t = talent_of($id); $ws = workspace_of($id); $wp = $ws['profile'] ?? [];
$days = trial_days_left($u); $tier = inv_tier($u); $ent = candidate_ent($u);
$todo = [
    ['Renseigner mon téléphone et ma ville', !empty($p['phone']) && !empty($p['city']), 'app/profil.php'],
    ['Indiquer le poste recherché', !empty($p['job_title']) || !empty($wp['jobTitle']), 'app/profil.php'],
    ['Ajouter une expérience ou une formation à mon CV', !empty($wp['experiences']) || !empty($wp['educations']), 'app/cv.php'],
    ['Ajouter mes compétences', !empty($wp['skills']) || !empty($t['skills']), 'app/cv.php'],
    ['Préparer une lettre de motivation', !empty($ws['letter']['body']), 'app/lettres.php'],
    ['Publier mon profil auprès des recruteurs (facultatif)', !empty($t['visible']), 'app/profil.php#catalogue'],
];
$done = count(array_filter(array_column($todo, 1))); $pct = (int)round($done / count($todo) * 100);
$apps = count_of('SELECT COUNT(*) FROM job_applications WHERE user_id=?', [$id]);
$interviews = count_of("SELECT COUNT(*) FROM job_applications WHERE user_id=? AND status='interview'", [$id]);
$cat = $p['alert_category'] ?? '';
$offers = q("SELECT id,title,company,country,city,contract_type FROM job_offers WHERE status='published'" . ($cat ? ' AND sector=?' : '') . ' ORDER BY published_at DESC LIMIT 4', $cat ? [$cat] : [])->fetchAll();
// Essentiel et Premium : offres classées selon la correspondance avec le profil.
$suggest = $ent['match'] >= 1 ? suggested_offers($id, 4) : [];
$viewsWeek = $ent['stats'] ? count_of('SELECT COALESCE(SUM(n),0) FROM profile_views WHERE user_id=? AND day>=?', [$id, date('Y-m-d', time() - 7 * 86400)]) : 0;
$viewsAll = $ent['stats'] ? count_of('SELECT COALESCE(SUM(n),0) FROM profile_views WHERE user_id=?', [$id]) : 0;
$notes = q('SELECT title,body,link,is_read,created_at FROM user_notifications WHERE user_id=? ORDER BY created_at DESC, id DESC LIMIT 4', [$id])->fetchAll();
$first = preg_split('/\s+/u', trim($u['name']))[0];
$has = function ($rows, $k) { foreach ((array)$rows as $r) if (is_array($r) && trim((string)($r[$k] ?? '')) !== '') return true; return false; };
$cvDone = trim((string)($wp['fullName'] ?? '')) !== '' && ($has($wp['experiences'] ?? [], 'title') || $has($wp['educations'] ?? [], 'degree') || $has($wp['educations'] ?? [], 'school'));
$letterDone = trim((string)($ws['letter']['body'] ?? '')) !== '';
$journey = [
    ['file-text', 'Mon CV', 'Remplissez vos informations, choisissez un modèle, téléchargez.', 'cv.php', $cvDone, 'Créer mon CV'],
    ['mail', 'Ma lettre de motivation', 'Répondez à quelques questions : la lettre s’écrit pour vous.', 'lettres.php', $letterDone, 'Écrire ma lettre'],
    ['briefcase', 'Une offre d’emploi', 'Parcourez les offres et envoyez votre candidature.', '../offres.php', $apps > 0, 'Voir les offres'],
    ['clipboard-list', 'Mes candidatures', 'Retrouvez vos envois et sachez quand relancer.', 'candidatures.php', false, 'Suivre mes candidatures'],
];
$next = null; foreach ($journey as $i => $j) if (!$j[4]) { $next = [$i + 1, $j]; break; }
if (!$next) $next = [4, $journey[3]];
app_start('Accueil', 'accueil');
?>
<div class="welcome"><div><h2>Bonjour <?= e($first) ?> 👋</h2><p><?= e(access_label($u)) ?>.</p></div><?php if ($tier['rank'] < 2 && $tier['source'] !== 'admin'): ?><a class="btn btn-ghost btn-sm" href="abonnement.php"><?= icon('credit-card') ?>Voir les formules</a><?php endif; ?></div>
<?php if ($tier['source'] === 'trial' && $days <= 2): ?><div class="alert info" role="status"><?= icon('clock') ?><span>Votre essai se termine bientôt. Ensuite vous gardez la formule Gratuit : vos CV, lettres et candidatures sont conservés. <a href="abonnement.php">Découvrir les formules</a></span></div><?php endif; ?>
<section class="next-card" aria-labelledby="next-title">
  <p class="eyebrow">Votre prochaine étape</p>
  <h2 id="next-title"><span class="num"><?= $next[0] ?></span><?= e($next[1][1]) ?></h2>
  <p><?= e($next[1][2]) ?></p>
  <a class="btn btn-primary btn-lg" href="<?= e($next[1][3]) ?>"><?= e($next[1][5]) ?><?= icon('arrow-right') ?></a>
</section>
<h2 class="sub-title">Les 4 étapes pour trouver un emploi</h2>
<ol class="journey">
<?php foreach ($journey as $i => $j): ?>
  <li class="<?= $j[4] ? 'done' : '' ?>"><a href="<?= e($j[3]) ?>"><span class="num"><?= $j[4] ? icon('check') : $i + 1 ?></span><span class="jbody"><b><?= e($j[1]) ?></b><span><?= e($j[2]) ?></span></span><span class="state"><?= $j[4] ? 'Fait' : 'À faire' ?></span></a></li>
<?php endforeach; ?>
</ol>
<h2 class="sub-title">Autres outils</h2>
<div class="quick quick-small">
<?php foreach ([['folder-open', 'Mes documents', 'Mes CV et lettres enregistrés', 'cv.php?view=documents'], ['search', 'Analyser mon CV', 'Conseils pour l’améliorer', 'cv.php?view=assistant'], ['palette', 'Studio', 'Affiche, carte de visite, logo', 'cv.php?view=studio']] as $c): ?>
  <a class="tool t-blue" href="<?= $c[3] ?>"><span class="tool-ico"><?= icon($c[0]) ?></span><span class="tool-body"><b><?= $c[1] ?></b><span><?= $c[2] ?></span></span></a>
<?php endforeach; ?>
</div>
<div class="split">
 <div>
  <div class="panel"><div class="row between"><h2><?= icon('badge-check') ?>Profil complété</h2><b><?= $pct ?> %</b></div><div class="progress"><i style="width:<?= $pct ?>%"></i></div>
   <ul class="todo"><?php foreach ($todo as $x): ?><li class="<?= $x[1] ? 'done' : '' ?>"><?= icon($x[1] ? 'circle-check' : 'chevron-right') ?><?php if ($x[1]): ?><span><?= e($x[0]) ?></span><?php else: ?><a href="<?= url($x[2]) ?>"><?= e($x[0]) ?></a><?php endif; ?></li><?php endforeach; ?></ul></div>
  <div class="panel"><div class="row between"><h2><?= icon('briefcase') ?><?= $suggest ? 'Offres qui vous correspondent' : 'Opportunités ' . ($cat ? 'pour vous' : 'récentes') ?></h2><a href="../offres.php">Tout voir</a></div>
   <?php if ($suggest): ?><ul class="list"><?php foreach ($suggest as $o): ?><li><div class="row between"><a href="../offres.php?id=<?= (int)$o['id'] ?>"><b><?= e($o['title']) ?></b></a><?= match_pill($o['match']) ?></div><div class="meta"><?= e($o['company'] . ' · ' . trim($o['city'] . ', ' . $o['country'], ', ')) ?></div></li><?php endforeach; ?></ul>
   <?php elseif ($offers): ?><ul class="list"><?php foreach ($offers as $o): ?><li><a href="../offres.php?id=<?= (int)$o['id'] ?>"><b><?= e($o['title']) ?></b></a><div class="meta"><?= e($o['company'] . ' · ' . trim($o['city'] . ', ' . $o['country'], ', ')) ?><?= $o['contract_type'] ? ' · ' . e($o['contract_type']) : '' ?></div></li><?php endforeach; ?></ul>
   <?php else: echo empty_state('briefcase', 'Pas encore d’offre', 'Vous serez averti dès qu’une offre correspondra à votre domaine.'); endif; ?>
   <?php if ($ent['match'] < 1): ?><p class="muted small" style="margin-top:10px"><?= icon('lock') ?>Offres classées selon votre profil et pourcentage de compatibilité : <a href="abonnement.php">formule Essentiel</a>.</p><?php elseif (!$suggest): ?><p class="muted small" style="margin-top:10px">Ajoutez vos compétences et votre métier visé : les offres qui vous correspondent s’afficheront ici.</p><?php endif; ?></div>
 </div>
 <div>
  <div class="cards-4" style="grid-template-columns:1fr 1fr"><div class="card metric"><?= icon('send') ?><b><?= $apps ?></b><span>Candidatures</span></div><div class="card metric"><?= icon('calendar') ?><b><?= $interviews ?></b><span>Entretiens</span></div></div>
  <div class="panel"><h2><?= icon('badge-check') ?>Visibilité recruteurs</h2>
   <?php if (!empty($t['visible'])): ?><p><?= status_pill($t['status'], TALENT_STATUS) ?></p><?php if ($t['admin_note']): ?><p class="muted"><?= e($t['admin_note']) ?></p><?php endif; ?><a class="btn btn-ghost btn-sm" href="profil.php#catalogue">Gérer</a>
   <?php else: ?><p class="muted">Votre profil est privé. Publiez-le pour que des recruteurs demandent à vous rencontrer, via Innovate.</p><a class="btn btn-primary btn-sm" href="profil.php#catalogue">Publier mon profil</a><?php endif; ?>
   <?php if ($ent['stats'] && !empty($t['visible'])): ?><p class="small" style="margin-top:10px"><b><?= (int)$viewsWeek ?></b> visite<?= $viewsWeek > 1 ? 's' : '' ?> de votre profil cette semaine · <b><?= (int)$viewsAll ?></b> au total</p><?php endif; ?></div>
  <div class="panel"><div class="row between"><h2><?= icon('bell') ?>Notifications</h2><a href="notifications.php">Tout voir</a></div>
   <ul class="list"><?php foreach ($notes as $n): ?><li class="<?= $n['is_read'] ? '' : 'unread' ?>"><b><?= e($n['title']) ?></b><div class="meta"><?= e(ago($n['created_at'])) ?></div></li><?php endforeach; ?><?php if (!$notes): ?><li class="muted">Rien de nouveau.</li><?php endif; ?></ul></div>
 </div>
</div>
<?php page_end();
