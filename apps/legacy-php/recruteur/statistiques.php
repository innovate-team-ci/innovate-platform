<?php
define('INV_BASE', '../');
require __DIR__ . '/../inc/boot.php';
$u = require_recruiter(); $id = (int)$u['id'];
$lim = recruiter_limits($u); $rank = $lim['rank'];
$rows = [];
if ($rank >= 1) {
    $rows = q("SELECT o.id,o.title,o.status,o.views,o.published_at,
        (SELECT COUNT(*) FROM job_applications a WHERE a.offer_id=o.id) AS apps,
        (SELECT COUNT(*) FROM job_applications a WHERE a.offer_id=o.id AND a.status='reviewing') AS s_reviewing,
        (SELECT COUNT(*) FROM job_applications a WHERE a.offer_id=o.id AND a.status='shortlisted') AS s_shortlisted,
        (SELECT COUNT(*) FROM job_applications a WHERE a.offer_id=o.id AND a.status='interview') AS s_interview,
        (SELECT COUNT(*) FROM job_applications a WHERE a.offer_id=o.id AND a.status='accepted') AS s_accepted,
        (SELECT COUNT(*) FROM job_applications a WHERE a.offer_id=o.id AND a.status='rejected') AS s_rejected
        FROM job_offers o WHERE o.employer_id=? ORDER BY o.updated_at DESC LIMIT 100", [$id])->fetchAll();
}
$rate = function ($apps, $views) { return $views > 0 ? number_format(100 * $apps / $views, 1, ',', '') . ' %' : '—'; };
// Rapport à télécharger (formule Entreprise Premium) : un fichier ouvrable dans Excel.
if ($rank >= 2 && get('export', 5) === 'csv') {
    header('Content-Type: text/csv; charset=utf-8');
    header('Content-Disposition: attachment; filename="innovate-statistiques-' . date('Y-m-d') . '.csv"');
    $safe = function ($s) { $s = (string)$s; if ($s !== '' && strpos('=+-@', $s[0]) !== false) $s = "'" . $s; return '"' . str_replace('"', '""', $s) . '"'; };
    echo "\xEF\xBB\xBF" . implode(';', ['Offre', 'Statut', 'Vues', 'Candidatures', 'Taux de candidature', 'En examen', 'Présélectionnées', 'Entretien', 'Retenues', 'Non retenues']) . "\r\n";
    foreach ($rows as $r) echo implode(';', [$safe($r['title']), $safe(OFFER_STATUS[$r['status']] ?? $r['status']), (int)$r['views'], (int)$r['apps'], $safe($rate($r['apps'], $r['views'])), (int)$r['s_reviewing'], (int)$r['s_shortlisted'], (int)$r['s_interview'], (int)$r['s_accepted'], (int)$r['s_rejected']]) . "\r\n";
    exit;
}
app_start('Statistiques', 'statistiques');
if ($rank < 1) {
    echo '<div class="panel center locked">' . icon('lock') . '<h2>Les statistiques font partie de la formule Entreprise</h2><p class="muted">Suivez les vues de vos offres et le nombre de candidatures reçues pour chacune. Avec Entreprise Premium : taux de candidature, avancement de chaque recrutement et rapport à télécharger.</p><p><a class="btn btn-primary btn-lg" href="abonnement.php">' . icon('credit-card') . 'Voir les formules</a></p></div>';
    page_end(); return;
}
$totViews = array_sum(array_column($rows, 'views')); $totApps = array_sum(array_column($rows, 'apps'));
$live = count(array_filter($rows, function ($r) { return $r['status'] === 'published'; }));
?>
<div class="cards-4 kpis">
  <div class="card kpi"><p class="muted">Offres en ligne</p><b><?= $live ?></b><small>sur <?= count($rows) ?> au total</small></div>
  <div class="card kpi"><p class="muted">Vues de vos offres</p><b><?= (int)$totViews ?></b><small>depuis la publication</small></div>
  <div class="card kpi"><p class="muted">Candidatures reçues</p><b><?= (int)$totApps ?></b><small>toutes offres</small></div>
  <?php if ($rank >= 2): ?><div class="card kpi"><p class="muted">Taux de candidature</p><b><?= e($rate($totApps, $totViews)) ?></b><small>candidatures pour 100 vues</small></div><?php endif; ?>
</div>
<div class="panel table-wrap"><div class="row between"><h2><?= icon('chart-column') ?>Par offre</h2><?php if ($rank >= 2): ?><a class="btn btn-ghost btn-sm" href="statistiques.php?export=csv"><?= icon('download') ?>Télécharger le rapport (CSV)</a><?php endif; ?></div>
<?php if ($rows): ?><table><thead><tr><th>Offre</th><th>Statut</th><th>Vues</th><th>Candidatures</th><?php if ($rank >= 2): ?><th>Taux</th><th>En examen</th><th>Présélection</th><th>Entretien</th><th>Retenues</th><th>Non retenues</th><?php endif; ?></tr></thead><tbody>
<?php foreach ($rows as $r): ?><tr><td><b><?= e($r['title']) ?></b></td><td><?= status_pill($r['status'], OFFER_STATUS) ?></td><td><?= (int)$r['views'] ?></td><td><?= (int)$r['apps'] ?></td>
<?php if ($rank >= 2): ?><td><?= e($rate($r['apps'], $r['views'])) ?></td><td><?= (int)$r['s_reviewing'] ?></td><td><?= (int)$r['s_shortlisted'] ?></td><td><?= (int)$r['s_interview'] ?></td><td><?= (int)$r['s_accepted'] ?></td><td><?= (int)$r['s_rejected'] ?></td><?php endif; ?></tr><?php endforeach; ?></tbody></table>
<?php else: echo empty_state('chart-column', 'Aucune offre pour l’instant', 'Les chiffres apparaîtront ici dès votre première offre publiée.'); endif; ?></div>
<?php if ($rank >= 2 && $rows):
    $weeks = array_fill(0, 8, 0);
    foreach (q('SELECT FLOOR((UNIX_TIMESTAMP()-a.created_at)/604800) wk, COUNT(*) n FROM job_applications a JOIN job_offers o ON o.id=a.offer_id WHERE o.employer_id=? AND a.created_at>UNIX_TIMESTAMP()-8*604800 GROUP BY wk', [$id])->fetchAll() as $w) if (isset($weeks[(int)$w['wk']])) $weeks[(int)$w['wk']] = (int)$w['n'];
    $max = max(1, max($weeks)); ?>
<div class="panel"><h2><?= icon('clock') ?>Candidatures reçues, semaine par semaine</h2><ul class="hbars">
<?php foreach ($weeks as $i => $n): ?><li><span><?= $i === 0 ? 'Cette semaine' : 'Il y a ' . $i . ' sem.' ?></span><i style="width:<?= round(100 * $n / $max) ?>%"></i><b><?= $n ?></b></li><?php endforeach; ?></ul></div>
<?php endif; ?>
<?php if ($rank < 2): ?><div class="alert info" role="status"><?= icon('info') ?><span><b>Entreprise Premium</b> ajoute le taux de candidature, l’avancement de chaque recrutement (examen, présélection, entretien, retenue) et un rapport à télécharger. <a href="abonnement.php">Voir les formules</a></span></div><?php endif; ?>
<?php page_end();
