<?php
require __DIR__ . '/inc/boot.php';
need_db();
$f = ['q' => get('q', 80), 'domaine' => pick(get('domaine', 40), array_keys(CATEGORIES)), 'pays' => pick(get('pays', 100), COUNTRIES),
    'niveau' => pick(get('niveau', 20), array_keys(LEVELS)), 'dispo' => pick(get('dispo', 20), array_keys(AVAILABILITY))];
$where = ["t.visible=1", "t.status='approved'", "u.account_status='active'"]; $args = [];
if ($f['q'] !== '') { $like = '%' . addcslashes($f['q'], '%_\\') . '%'; $where[] = '(t.headline LIKE ? OR t.skills LIKE ? OR t.city LIKE ? OR t.summary LIKE ?)'; array_push($args, $like, $like, $like, $like); }
foreach (['domaine' => 't.category', 'pays' => 't.country', 'niveau' => 't.level', 'dispo' => 't.availability'] as $k => $col) if ($f[$k] !== '') { $where[] = "$col=?"; $args[] = $f[$k]; }
$sql = ' FROM talent_profiles t JOIN users u ON u.id=t.user_id WHERE ' . implode(' AND ', $where);
$per = 18; $page = max(1, (int)get('page', 5)); $total = count_of('SELECT COUNT(*)' . $sql, $args);
// Parmi les profils qui correspondent à la recherche : mise en avant en cours, puis profils Premium, puis les plus récents.
$prem = sql_rank_at_least('u', 'candidate', 2);
$rows = q('SELECT t.*, u.name, CASE WHEN COALESCE(t.boost_until,0)>UNIX_TIMESTAMP() THEN 1 ELSE 0 END AS boosted, CASE WHEN ' . $prem . ' THEN 1 ELSE 0 END AS premium' . $sql . " ORDER BY boosted DESC, premium DESC, t.approved_at DESC, t.user_id DESC LIMIT $per OFFSET " . (($page - 1) * $per), $args)->fetchAll();
$byCat = [];
foreach (q("SELECT t.category c, COUNT(*) n FROM talent_profiles t JOIN users u ON u.id=t.user_id WHERE t.visible=1 AND t.status='approved' AND u.account_status='active' GROUP BY t.category ORDER BY n DESC")->fetchAll() as $r) $byCat[$r['c']] = (int)$r['n'];
page_start('Catalogue des talents', ['active' => 'recruteurs', 'desc' => 'Trouvez des profils par domaine, pays et niveau. Mise en relation encadrée par Innovate.']);
?>
<?= page_head('Catalogue des talents', 'Sélectionnez les profils qui vous intéressent, puis envoyez une seule demande. Notre équipe organise la mise en relation : les coordonnées ne sont pas publiques. L’envoi d’une demande est réservé aux organisations vérifiées.', ['eyebrow' => 'Recruteurs']) ?>
<?php if ($byCat): ?><section class="wrap"><div class="chips-row"><?php foreach ($byCat as $c => $n) if (isset(CATEGORIES[$c])) echo '<a href="talents.php?domaine=' . e($c) . '">' . e(CATEGORIES[$c]) . ' · ' . $n . '</a>'; ?></div></section><?php endif; ?>
<section class="wrap">
<form class="filters" method="get" role="search">
  <?= field('Recherche', 'q', $f['q'], 'type="search" maxlength="80" placeholder="Compétence, métier, ville"') ?>
  <?= select('Domaine', 'domaine', CATEGORIES, $f['domaine'], 'data-autosubmit', 'Domaine') ?>
  <?= select('Pays', 'pays', COUNTRIES, $f['pays'], 'data-autosubmit', 'Pays') ?>
  <?= select('Niveau', 'niveau', LEVELS, $f['niveau'], 'data-autosubmit', 'Niveau') ?>
  <button class="btn btn-primary"><?= icon('search') ?>Chercher</button>
  <?php if ($f['dispo']): ?><input type="hidden" name="dispo" value="<?= e($f['dispo']) ?>"><?php endif; ?>
</form>
<?php if ($rows): ?><div class="cards-3"><?php foreach ($rows as $t): $name = talent_public_name($t['name'], $t['display_mode']); ?>
  <article class="card talent" data-talent="<?= e($t['public_id']) ?>">
    <div class="top"><span class="avatar"><?= e(initials($name)) ?></span><div><h3><a href="talent.php?p=<?= e($t['public_id']) ?>"><?= e($name) ?></a></h3><?php if ($t['premium']): ?><span class="pill s-interview"><?= icon('star') ?>Premium</span><?php endif; ?><?php if ($t['boosted']): ?> <span class="pill s-approved">À la une</span><?php endif; ?><p class="meta"><?= icon('map-pin') ?><?= e(trim($t['city'] . ', ' . $t['country'], ', ')) ?></p></div></div>
    <p><b><?= e($t['headline']) ?></b></p>
    <p><?php foreach (array_filter([LEVELS[$t['level']] ?? '', AVAILABILITY[$t['availability']] ?? '', $t['contract_wanted']]) as $tag) echo '<span class="pill">' . e($tag) . '</span>'; ?></p>
    <p class="small muted"><?= e(text_cut(implode(', ', array_slice(array_filter(array_map('trim', preg_split('/[,;\n]+/u', (string)$t['skills']))), 0, 5)), 120)) ?></p>
    <div class="row between"><a class="btn btn-ghost btn-sm" href="talent.php?p=<?= e($t['public_id']) ?>">Voir le profil</a><button type="button" class="btn btn-primary btn-sm" data-select hidden>Sélectionner</button><noscript><a class="btn btn-primary btn-sm" href="demande-contact.php?t=<?= e($t['public_id']) ?>">Contacter</a></noscript></div>
  </article>
<?php endforeach; ?></div>
<?php if ($total > $per): $qs = array_filter($f); ?><p class="row"><?php if ($page > 1): ?><a class="btn btn-ghost" href="talents.php?<?= e(http_build_query($qs + ['page' => $page - 1])) ?>">Précédent</a><?php endif; ?><?php if ($page * $per < $total): ?><a class="btn btn-ghost" href="talents.php?<?= e(http_build_query($qs + ['page' => $page + 1])) ?>">Suivant</a><?php endif; ?></p><?php endif; ?>
<?php else: echo empty_state('users', array_filter($f) ? 'Aucun profil pour ces critères' : 'Le catalogue se remplit', array_filter($f) ? 'Élargissez votre recherche.' : 'Les premiers profils validés apparaîtront ici.', array_filter($f) ? '<a class="btn btn-ghost" href="talents.php">Effacer les filtres</a>' : '<a class="btn btn-primary" href="' . (current_user() ? 'app/profil.php#catalogue' : 'inscription.php') . '">Publier mon profil</a>'); endif; ?>
<div class="selection-bar" data-selection hidden><b data-count></b><div class="row"><button type="button" class="btn btn-ghost btn-sm" data-clear>Effacer</button><a class="btn btn-primary" data-request href="demande-contact.php">Demander la mise en relation</a></div></div>
</section>
<?php page_end();
