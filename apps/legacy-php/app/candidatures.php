<?php
define('INV_BASE', '../');
require __DIR__ . '/../inc/boot.php';
$u = require_candidate(); $id = (int)$u['id'];
if (is_post()) {
    check_post();
    $aid = (int)post('id', 12);
    if (post('action', 12) === 'withdraw') q("DELETE FROM job_applications WHERE id=? AND user_id=? AND status='submitted'", [$aid, $id]);
    elseif (post('action', 12) === 'unsave') q('DELETE FROM saved_offers WHERE offer_id=? AND user_id=?', [$aid, $id]);
    redirect('app/candidatures.php?m=deleted');
}
$rows = q('SELECT a.id,a.status,a.created_at,a.updated_at,o.id offer_id,o.title,o.company,o.country,o.city FROM job_applications a JOIN job_offers o ON o.id=a.offer_id WHERE a.user_id=? ORDER BY a.created_at DESC', [$id])->fetchAll();
// Formule Gratuit : les 10 candidatures les plus récentes sont affichées ; les autres sont conservées.
$hist = candidate_ent($u)['history']; $olderHidden = 0;
if ($hist !== null && count($rows) > $hist) { $olderHidden = count($rows) - $hist; $rows = array_slice($rows, 0, $hist); }
$saved = q('SELECT o.id,o.title,o.company,o.country,o.status FROM saved_offers s JOIN job_offers o ON o.id=s.offer_id WHERE s.user_id=? ORDER BY s.created_at DESC', [$id])->fetchAll();
app_start('Mes candidatures', 'candidatures'); flash();
echo intro('Retrouvez ici les candidatures envoyées depuis Innovate et les offres que vous avez gardées de côté.');
?>
<div class="panel"><h2><?= icon('send') ?>Envoyées sur Innovate</h2>
<?php if ($rows): ?><div class="table-wrap"><table><thead><tr><th>Poste</th><th>Envoyée le</th><th>Statut</th><th></th></tr></thead><tbody>
<?php foreach ($rows as $r): ?><tr><td><a href="../offres.php?id=<?= (int)$r['offer_id'] ?>"><b><?= e($r['title']) ?></b></a><div class="meta"><?= e($r['company'] . ' · ' . $r['country']) ?></div></td><td data-label="Envoyée le"><?= fmt_date($r['created_at']) ?></td><td><?= status_pill($r['status'], APPLICATION_STATUS) ?></td>
<td><?php if ($r['status'] === 'submitted'): ?><form method="post" class="inline" data-confirm="Retirer cette candidature ?"><?= csrf_field() ?><input type="hidden" name="id" value="<?= (int)$r['id'] ?>"><button class="btn btn-sm btn-danger" name="action" value="withdraw">Retirer</button></form><?php endif; ?></td></tr><?php endforeach; ?>
</tbody></table></div><?php if ($olderHidden): ?><p class="muted small" style="margin-top:10px"><?= icon('lock') ?><?= $olderHidden ?> candidature<?= $olderHidden > 1 ? 's' : '' ?> plus ancienne<?= $olderHidden > 1 ? 's sont conservées' : ' est conservée' ?>, mais n’<?= $olderHidden > 1 ? 'apparaissent' : 'apparaît' ?> pas dans la formule Gratuit. <a href="abonnement.php">L’historique complet fait partie d’Essentiel.</a></p><?php endif; ?><?php else: echo empty_state('send', 'Aucune candidature pour l’instant', 'Les offres auxquelles vous postulez apparaissent ici avec leur statut.', '<a class="btn btn-primary" href="../offres.php">Voir les offres</a>'); endif; ?></div>
<div class="panel"><h2><?= icon('bookmark') ?>Offres gardées de côté</h2>
<?php if ($saved): ?><ul class="list"><?php foreach ($saved as $o): ?><li class="row between"><span><a href="../offres.php?id=<?= (int)$o['id'] ?>"><b><?= e($o['title']) ?></b></a><span class="meta"><?= e($o['company'] . ' · ' . $o['country']) ?><?= $o['status'] !== 'published' ? ' · clôturée' : '' ?></span></span><form method="post" class="inline"><?= csrf_field() ?><input type="hidden" name="id" value="<?= (int)$o['id'] ?>"><button class="btn btn-sm btn-ghost" name="action" value="unsave">Retirer</button></form></li><?php endforeach; ?></ul>
<?php else: ?><p class="muted">Enregistrez une offre pour la retrouver ici.</p><?php endif; ?></div>
<div class="panel"><h2><?= icon('clipboard-list') ?>Mon carnet de suivi</h2><p class="muted">Vous avez envoyé un CV par e-mail ou en main propre ? Notez-le ici pour savoir quand relancer.</p><a class="btn btn-ghost" href="cv.php?view=candidatures">Ouvrir mon carnet de suivi</a></div>
<?php page_end();
