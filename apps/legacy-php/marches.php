<?php
require __DIR__ . '/inc/boot.php';
$counts = []; $talents = [];
if (db()) {
    foreach (q("SELECT country, COUNT(*) n FROM job_offers WHERE status='published' GROUP BY country")->fetchAll() as $r) $counts[$r['country']] = (int)$r['n'];
    foreach (q("SELECT t.country, COUNT(*) n FROM talent_profiles t JOIN users u ON u.id=t.user_id WHERE t.visible=1 AND t.status='approved' AND u.account_status='active' GROUP BY t.country")->fetchAll() as $r) $talents[$r['country']] = (int)$r['n'];
}
// Les pays qui ont déjà des offres ou des profils sont mis en avant ; les autres restent accessibles, en plus discret.
$active = []; $others = [];
foreach (COUNTRIES as $c) {
    if ($c === 'Autre pays') continue;
    $n = $counts[$c] ?? 0; $t = $talents[$c] ?? 0;
    if ($n || $t) $active[] = [$c, $n, $t]; else $others[] = $c;
}
usort($active, function ($a, $b) { return ($b[1] * 1000 + $b[2]) <=> ($a[1] * 1000 + $a[2]); });
page_start('Marchés', ['desc' => 'Offres d’emploi et talents par pays, en Afrique et à l’international.']);
echo page_head('Des marchés ouverts', 'Choisissez un pays pour voir ses offres et ses profils. Les chiffres reflètent ce qui est publié aujourd’hui sur Innovate.', ['eyebrow' => 'Marchés']);
?>
<section class="wrap">
<?php if ($active): ?>
  <div class="market-grid">
  <?php foreach ($active as $m): ?>
    <article class="market"><h3><?= icon('map-pin') ?><?= e($m[0]) ?></h3>
      <div class="market-stats"><span><b><?= $m[1] ?></b>offre<?= $m[1] > 1 ? 's' : '' ?></span><span><b><?= $m[2] ?></b>talent<?= $m[2] > 1 ? 's' : '' ?></span></div>
      <div class="row"><a class="btn btn-sm <?= $m[1] ? 'btn-primary' : 'btn-ghost' ?>" href="offres.php?pays=<?= rawurlencode($m[0]) ?>">Voir les offres</a><a class="btn btn-sm btn-ghost" href="talents.php?pays=<?= rawurlencode($m[0]) ?>">Voir les talents</a></div></article>
  <?php endforeach; ?>
  </div>
<?php else: ?>
  <?= empty_state('globe', 'Les marchés s’ouvrent', 'Les premières offres et les premiers profils publiés apparaîtront ici, pays par pays.', '<a class="btn btn-primary" href="' . (current_user() ? 'app/index.php' : 'inscription.php') . '">' . (current_user() ? 'Ouvrir mon espace' : 'Créer mon compte') . '</a>') ?>
<?php endif; ?>
</section>
<?php if ($others): ?>
<section class="wrap block">
  <h2><?= $active ? 'Autres pays couverts' : 'Pays couverts' ?></h2>
  <p class="muted">Pas encore d’offre ni de profil publiés dans ces pays. Ils s’ouvrent dès la première publication.</p>
  <div class="chips-row"><?php foreach ($others as $c): ?><a href="offres.php?pays=<?= rawurlencode($c) ?>"><?= e($c) ?></a><?php endforeach; ?></div>
</section>
<?php endif; ?>
<?php page_end();
