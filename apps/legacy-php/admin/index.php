<?php
define('INV_BASE', '../');
require __DIR__ . '/../inc/boot.php';
require_admin();
$now = time();
$m = [
    ['users', 'Candidats', count_of("SELECT COUNT(*) FROM users WHERE role='candidate'"), 'utilisateurs.php?role=candidate'],
    ['building-2', 'Organisations vérifiées', count_of("SELECT COUNT(*) FROM organizations WHERE status='verified'"), 'organisations.php?statut=verified'],
    ['user-plus', 'Inscrits sur 7 jours', count_of("SELECT COUNT(*) FROM users WHERE role<>'super_admin' AND created_at>?", [$now - 7 * 86400]), 'utilisateurs.php'],
    ['wallet', 'Encaissé ce mois (F CFA)', number_format(count_of("SELECT COALESCE(SUM(amount),0) FROM payments WHERE status='paid' AND paid_at>?", [strtotime(date('Y-m-01'))]), 0, ',', ' '), 'paiements.php'],
    ['badge-check', 'Profils publiés', count_of("SELECT COUNT(*) FROM talent_profiles WHERE visible=1 AND status='approved'"), 'talents.php'],
    ['briefcase', 'Offres en ligne', count_of("SELECT COUNT(*) FROM job_offers WHERE status='published'"), 'offres.php'],
    ['send', 'Candidatures', count_of('SELECT COUNT(*) FROM job_applications'), 'candidatures.php'],
    ['handshake', 'Mises en relation', count_of('SELECT COUNT(*) FROM contact_requests'), 'demandes.php'],
    ['credit-card', 'Frais de mise en relation encaissés', number_format(count_of("SELECT COALESCE(SUM(fee_amount),0) FROM contact_requests WHERE fee_status='paid'"), 0, ',', ' '), 'demandes.php'],
];
$todo = array_filter([
    ['building-2', 'organisation(s) à vérifier', count_of("SELECT COUNT(*) FROM organizations WHERE status='pending'"), 'organisations.php?statut=pending'],
    ['wallet', 'paiement(s) à vérifier', count_of("SELECT COUNT(*) FROM payments WHERE status='pending'"), 'paiements.php?statut=pending'],
    ['handshake', 'demande(s) de recruteurs à traiter', count_of("SELECT COUNT(*) FROM contact_requests WHERE status='new'"), 'demandes.php?statut=new'],
    ['badge-check', 'profil(s) à valider', count_of("SELECT COUNT(*) FROM talent_profiles WHERE visible=1 AND status='pending'"), 'talents.php'],
    ['briefcase', 'offre(s) à valider', count_of("SELECT COUNT(*) FROM job_offers WHERE status='pending'"), 'offres.php?statut=pending'],
    ['send', 'candidature(s) à examiner', count_of("SELECT COUNT(*) FROM job_applications WHERE status='submitted'"), 'candidatures.php?statut=submitted'],
    ['inbox', 'message(s) non traité(s)', count_of("SELECT COUNT(*) FROM contact_messages WHERE status='new'"), 'messages.php'],
], function ($t) { return $t[2] > 0; });
$days = []; $names = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'];
for ($i = 6; $i >= 0; $i--) {
    $start = strtotime('today', $now) - $i * 86400;
    $days[] = [$names[(int)date('w', $start)], count_of("SELECT COUNT(*) FROM users WHERE role='candidate' AND created_at>=? AND created_at<?", [$start, $start + 86400])];
}
$max = max(1, max(array_column($days, 1)));
$events = q('SELECT a.description,a.created_at,u.name FROM audit_events a LEFT JOIN users u ON u.id=a.actor_user_id ORDER BY a.created_at DESC, a.id DESC LIMIT 8')->fetchAll();
app_start('Vue d’ensemble', 'accueil', true);
?>
<div class="cards-4 stats"><?php foreach ($m as $x): ?><a class="card link metric" href="<?= $x[3] ?>"><?= icon($x[0]) ?><b><?= e($x[2]) ?></b><span><?= e($x[1]) ?></span></a><?php endforeach; ?></div>
<div class="split">
<div>
  <div class="panel"><h2><?= icon('triangle-alert') ?>À traiter</h2><?php if ($todo): ?><ul class="list"><?php foreach ($todo as $t): ?><li><a href="<?= $t[3] ?>"><?= icon($t[0]) ?> <b><?= (int)$t[2] ?></b> <?= e($t[1]) ?></a></li><?php endforeach; ?></ul><?php else: ?><p class="muted">Tout est à jour.</p><?php endif; ?></div>
  <div class="panel"><h2><?= icon('chart-column') ?>Inscriptions des 7 derniers jours</h2><div class="bars"><?php foreach ($days as $d): ?><div><b><?= $d[1] ?></b><i style="height:<?= round($d[1] / $max * 100) ?>%"></i><span><?= $d[0] ?></span></div><?php endforeach; ?></div></div>
</div>
<div>
  <div class="panel"><h2><?= icon('plus') ?>Actions rapides</h2><p><a class="btn btn-primary btn-sm" href="offres.php?nouvelle=1">Nouvelle offre</a> <a class="btn btn-ghost btn-sm" href="actualites.php?nouvelle=1">Nouvelle actualité</a> <a class="btn btn-ghost btn-sm" href="medias.php">Images et vidéos</a> <a class="btn btn-ghost btn-sm" href="parametres.php">Paramètres</a></p></div>
  <div class="panel"><div class="row between"><h2><?= icon('activity') ?>Activité récente</h2><a href="journal.php">Journal</a></div><ul class="list"><?php foreach ($events as $ev): ?><li><?= e($ev['description']) ?><div class="meta"><?= e(($ev['name'] ?: 'Système') . ' · ' . ago($ev['created_at'])) ?></div></li><?php endforeach; ?></ul></div>
</div>
</div>
<?php page_end();
