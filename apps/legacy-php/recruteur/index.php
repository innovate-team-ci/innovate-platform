<?php
define('INV_BASE', '../');
require __DIR__ . '/../inc/boot.php';
$u = require_recruiter(); $id = (int)$u['id'];
$org = org_ensure($u); $acc = user_access($u); $lim = recruiter_limits($u);
$n = function ($sql, $p = []) { return count_of($sql, $p); };
$live = $n("SELECT COUNT(*) FROM job_offers WHERE employer_id=? AND status='published'", [$id]);
$wait = $n("SELECT COUNT(*) FROM job_offers WHERE employer_id=? AND status='pending'", [$id]);
$apps = $n('SELECT COUNT(*) FROM job_applications a JOIN job_offers o ON o.id=a.offer_id WHERE o.employer_id=?', [$id]);
$fresh = $n("SELECT COUNT(*) FROM job_applications a JOIN job_offers o ON o.id=a.offer_id WHERE o.employer_id=? AND a.status='submitted'", [$id]);
$views = $n('SELECT COALESCE(SUM(views),0) FROM job_offers WHERE employer_id=?', [$id]);
$reqs = $n('SELECT COUNT(*) FROM contact_requests WHERE user_id=?', [$id]);
$offers = q("SELECT o.id,o.title,o.status,o.views,o.deadline,(SELECT COUNT(*) FROM job_applications a WHERE a.offer_id=o.id) n FROM job_offers o WHERE o.employer_id=? ORDER BY o.updated_at DESC LIMIT 5", [$id])->fetchAll();
$recent = q('SELECT a.id,a.status,a.created_at,o.title,c.name,(SELECT COUNT(*) FROM job_applications a2 WHERE a2.offer_id=a.offer_id AND (a2.created_at<a.created_at OR (a2.created_at=a.created_at AND a2.id<=a.id))) seq FROM job_applications a JOIN job_offers o ON o.id=a.offer_id JOIN users c ON c.id=a.user_id WHERE o.employer_id=? ORDER BY a.created_at DESC LIMIT 5', [$id])->fetchAll();
$steps = [
    ['Compléter la fiche de mon organisation', $org['status'] !== 'incomplete', 'organisation.php'],
    ['Faire vérifier mon organisation', $org['status'] === 'verified', 'organisation.php#verification'],
    ['Publier ma première offre', (bool)$n('SELECT COUNT(*) FROM job_offers WHERE employer_id=?', [$id]), 'offres.php?nouvelle=1'],
    ['Choisir une formule pour recruter davantage', $lim['rank'] >= 1 && $lim['state'] === 'paid', 'abonnement.php'],
];
app_start('Tableau de bord', 'accueil');
$first = preg_split('/\s+/u', trim($u['name']))[0];
?>
<div class="welcome"><div><h2>Bonjour <?= e($first) ?> 👋</h2><p><?= e($org['name']) ?> · <?= e(access_label($u)) ?></p></div><a class="btn btn-ghost btn-sm" href="abonnement.php"><?= icon('credit-card') ?>Abonnement</a></div>
<?php if ($org['status'] === 'incomplete'): ?><div class="alert info" role="status"><?= icon('building-2') ?><span><b>Votre organisation doit être vérifiée avant de publier une offre.</b> <a href="organisation.php">Compléter la fiche</a> et joindre un justificatif.</span></div>
<?php elseif ($org['status'] === 'pending'): ?><div class="alert info" role="status"><?= icon('clock') ?><span><b>Vérification en cours.</b> L’équipe Innovate contrôle votre dossier (en général sous 48 h). Vous pouvez déjà préparer vos offres en brouillon.</span></div>
<?php elseif ($org['status'] === 'rejected'): ?><div class="alert" role="alert"><?= icon('triangle-alert') ?><span><b>Dossier à corriger.</b> <?= e($org['review_note'] ?: 'Complétez les informations demandées.') ?> <a href="organisation.php">Corriger</a></span></div>
<?php elseif ($org['status'] === 'suspended'): ?><div class="alert" role="alert"><?= icon('triangle-alert') ?><span><b>Organisation suspendue.</b> <?= e($org['review_note'] ?: 'Contactez l’équipe Innovate.') ?> <a href="../contact.php">Nous écrire</a></span></div>
<?php else: ?><div class="alert ok" role="status"><?= icon('badge-check') ?><span><b>Organisation vérifiée.</b> Votre badge s’affiche sur vos offres<?= $org['is_partner'] ? ' ; vous êtes partenaire Innovate' : '' ?>.</span></div><?php endif; ?>
<?php if ($lim['rank'] === 0): ?><div class="alert info" role="status"><?= icon('lock') ?><span><b>Formule Gratuit :</b> <?= e(limit_text($lim['offers'])) ?> offre active, les <?= (int)$lim['visible'] ?> premières candidatures de chaque offre. <a href="abonnement.php">Entreprise</a> ajoute jusqu’à 5 offres, toutes les candidatures, les mises en relation et les statistiques. Vos données sont toujours conservées.</span></div><?php endif; ?>

<div class="cards-4 kpis">
  <div class="card kpi"><p class="muted">Offres en ligne</p><b><?= $live ?></b><small><?= $wait ? $wait . ' en attente de validation' : 'sur ' . e(limit_text($lim['offers'])) . ' autorisées' ?></small></div>
  <div class="card kpi"><p class="muted">Candidatures reçues</p><b><?= $apps ?></b><small><?= $fresh ? $fresh . ' à traiter' : 'Tout est traité' ?></small></div>
  <?php if ($lim['stats'] >= 1): ?><div class="card kpi"><p class="muted">Vues de vos offres</p><b><?= $views ?></b><small>depuis la publication</small></div>
  <?php else: ?><div class="card kpi"><p class="muted">Statistiques</p><b>—</b><small><a href="abonnement.php">Avec Entreprise</a></small></div><?php endif; ?>
  <div class="card kpi"><p class="muted">Mises en relation</p><b><?= $reqs ?></b><small><?= $lim['contacts'] === 0 ? '<a href="abonnement.php">Avec Entreprise</a>' : 'ce mois : ' . contacts_in_use($u) . '/' . e(limit_text($lim['contacts'])) ?></small></div>
</div>

<div class="split">
 <div>
  <div class="panel"><div class="row between"><h2><?= icon('briefcase') ?>Mes offres</h2><a class="btn btn-primary btn-sm" href="offres.php?nouvelle=1"><?= icon('plus') ?>Nouvelle offre</a></div>
  <?php if ($offers): ?><ul class="list"><?php foreach ($offers as $o): ?><li><div class="row between"><a href="offres.php?modifier=<?= (int)$o['id'] ?>"><b><?= e($o['title']) ?></b></a><?= status_pill($o['status'], OFFER_STATUS) ?></div><div class="meta"><?= (int)$o['views'] ?> vue<?= $o['views'] > 1 ? 's' : '' ?> · <?= (int)$o['n'] ?> candidature<?= $o['n'] > 1 ? 's' : '' ?><?= $o['deadline'] ? ' · limite ' . e(fmt_date(strtotime($o['deadline']))) : '' ?></div></li><?php endforeach; ?></ul>
  <?php else: echo empty_state('briefcase', 'Aucune offre', 'Rédigez votre première offre : elle sera relue puis diffusée aux candidats concernés.'); endif; ?></div>
  <div class="panel"><div class="row between"><h2><?= icon('clipboard-list') ?>Dernières candidatures</h2><a href="candidatures.php">Tout voir</a></div>
  <?php if ($recent): ?><ul class="list"><?php foreach ($recent as $a): ?><li><div class="row between"><?php if ($lim['visible'] !== null && (int)$a['seq'] > (int)$lim['visible']): ?><b class="muted"><?= icon('lock') ?>Candidature masquée</b><?php else: ?><b><?= e($a['name']) ?></b><?= status_pill($a['status'], APPLICATION_STATUS) ?><?php endif; ?></div><div class="meta"><?= e($a['title']) ?> · <?= e(ago($a['created_at'])) ?></div></li><?php endforeach; ?></ul>
  <?php else: echo empty_state('clipboard-list', 'Aucune candidature pour l’instant', 'Elles apparaîtront ici dès qu’un candidat répond à l’une de vos offres.'); endif; ?></div>
 </div>
 <div>
  <div class="panel"><h2><?= icon('list-checks') ?>Pour bien démarrer</h2><ul class="todo"><?php foreach ($steps as $s): ?><li class="<?= $s[1] ? 'done' : '' ?>"><?= icon($s[1] ? 'circle-check' : 'chevron-right') ?><?php if ($s[1]): ?><span><?= e($s[0]) ?></span><?php else: ?><a href="<?= e($s[2]) ?>"><?= e($s[0]) ?></a><?php endif; ?></li><?php endforeach; ?></ul></div>
  <div class="panel"><h2><?= icon('users') ?>Trouver des talents</h2><p class="muted">Parcourez le catalogue de profils validés puis demandez une mise en relation : l’équipe Innovate organise le contact.</p><a class="btn btn-ghost" href="../talents.php">Voir le catalogue</a></div>
  <div class="panel"><h2><?= icon('credit-card') ?>Votre formule</h2><p><b><?= e(access_label($u)) ?></b></p><p class="muted small">Offres : <?= offers_in_use($u) ?>/<?= e(limit_text($lim['offers'])) ?> · Demandes de contact (30 jours) : <?= contacts_in_use($u) ?>/<?= e(limit_text($lim['contacts'])) ?></p><a class="btn btn-ghost" href="abonnement.php">Voir les formules</a></div>
 </div>
</div>
<?php page_end();
