<?php
define('INV_BASE', '../');
require __DIR__ . '/../inc/boot.php';
$u = require_recruiter(); $id = (int)$u['id'];
$lim = recruiter_limits($u);
// Gratuit : gestion de base (examen, refus). Entreprise et au-delà : présélection, entretien, retenue.
$statuses = $lim['pipeline']
    ? ['reviewing' => 'En cours d’examen', 'shortlisted' => 'Présélectionnée', 'interview' => 'Entretien', 'accepted' => 'Retenue', 'rejected' => 'Non retenue']
    : ['reviewing' => 'En cours d’examen', 'rejected' => 'Non retenue'];
// Rang d'arrivée d'une candidature parmi celles de la même offre : seules les premières sont visibles en formule Gratuit.
$seqSql = '(SELECT COUNT(*) FROM job_applications a2 WHERE a2.offer_id=a.offer_id AND (a2.created_at<a.created_at OR (a2.created_at=a.created_at AND a2.id<=a.id)))';
if (is_post()) {
    check_post();
    $aid = (int)post('id', 12); $action = post('action', 10);
    $a = q("SELECT a.id,a.user_id,a.status,$seqSql AS seq,o.title,o.company FROM job_applications a JOIN job_offers o ON o.id=a.offer_id WHERE a.id=? AND o.employer_id=?", [$aid, $id])->fetch();
    if (!$a) fail_page(404, 'Candidature introuvable', 'Cette candidature ne concerne pas une de vos offres.');
    if ($lim['visible'] !== null && (int)$a['seq'] > (int)$lim['visible']) fail_page(403, 'Candidature masquée', 'Cette candidature fait partie de celles que la formule Gratuit ne permet pas de consulter. Passez à la formule Entreprise pour les voir toutes.');
    $back = 'recruteur/candidatures.php?m=saved' . (get('offre', 10) ? '&offre=' . (int)get('offre', 10) : '');
    if ($action === 'fav') {
        if (!$lim['favs']) fail_page(403, 'Favoris', 'Les favoris font partie de la formule Entreprise.');
        if (count_of('SELECT COUNT(*) FROM recruiter_favs WHERE user_id=? AND application_id=?', [$id, $aid])) q('DELETE FROM recruiter_favs WHERE user_id=? AND application_id=?', [$id, $aid]);
        else q('INSERT INTO recruiter_favs (user_id, application_id, created_at) VALUES (?,?,?)', [$id, $aid, time()]);
        redirect($back);
    }
    $status = post('status', 20);
    if ($status !== '' && !isset($statuses[$status])) fail_page(403, 'Statut', 'Ce statut fait partie de la formule Entreprise : présélection, entretien et retenue.');
    if ($status && $status !== $a['status']) {
        q('UPDATE job_applications SET status=?, updated_at=? WHERE id=?', [$status, time(), $aid]);
        // Le candidat voit toujours le statut dans son suivi ; la notification est une fonction des formules payantes.
        if (candidate_ent_of($a['user_id'])['statusNotify']) notify($a['user_id'], 'Candidature : ' . APPLICATION_STATUS[$status], $a['title'] . ' — ' . $a['company'], 'application', 'app/candidatures.php');
        audit('application.status', 'Candidature mise à jour : ' . $a['title'], $a['user_id']);
    }
    redirect($back);
}
$offerId = (int)get('offre', 10); $st = pick(get('statut', 20), array_keys(APPLICATION_STATUS)); $onlyFav = $lim['favs'] && get('favoris', 2) === '1';
$mine = q('SELECT id,title FROM job_offers WHERE employer_id=? ORDER BY updated_at DESC', [$id])->fetchAll();
$where = 'o.employer_id=?'; $par = [$id];
if ($offerId) { $where .= ' AND o.id=?'; $par[] = $offerId; }
if ($st) { $where .= ' AND a.status=?'; $par[] = $st; }
if ($onlyFav) { $where .= ' AND a.id IN (SELECT application_id FROM recruiter_favs WHERE user_id=?)'; $par[] = $id; }
$rows = q("SELECT a.*, $seqSql AS seq, o.title, c.name, c.email, p.phone, p.city, p.country, p.job_title, (SELECT COUNT(*) FROM recruiter_favs f WHERE f.user_id=? AND f.application_id=a.id) AS fav FROM job_applications a JOIN job_offers o ON o.id=a.offer_id JOIN users c ON c.id=a.user_id LEFT JOIN user_profiles p ON p.user_id=c.id WHERE " . $where . ' ORDER BY a.created_at DESC LIMIT 200', array_merge([$id], $par))->fetchAll();
$hidden = 0;
foreach ($rows as &$r) {
    $r['hidden'] = $lim['visible'] !== null && (int)$r['seq'] > (int)$lim['visible'];
    if ($r['hidden']) { $hidden++; foreach (['name', 'email', 'phone', 'city', 'country', 'job_title', 'cover_letter'] as $k) $r[$k] = null; }
}
unset($r);
app_start('Candidatures reçues', 'candidatures'); flash();
if ($hidden) echo '<div class="alert info" role="status">' . icon('lock') . '<span><b>' . $hidden . ' candidature' . ($hidden > 1 ? 's' : '') . ' de plus ' . ($hidden > 1 ? 'sont reçues' : 'est reçue') . '.</b> La formule Gratuit permet de consulter les ' . (int)$lim['visible'] . ' premières de chaque offre. <a href="abonnement.php">Passez à Entreprise</a> pour voir toutes les candidatures : rien n’est perdu, elles sont conservées.</span></div>';
?>
<form method="get" class="row filters"><label class="field inline"><span class="sr">Offre</span><select name="offre" onchange="this.form.submit()"><option value="">Toutes mes offres</option><?php foreach ($mine as $m): ?><option value="<?= (int)$m['id'] ?>"<?= $offerId === (int)$m['id'] ? ' selected' : '' ?>><?= e($m['title']) ?></option><?php endforeach; ?></select></label>
<?php foreach (['' => 'Toutes'] + ($lim['pipeline'] ? APPLICATION_STATUS : array_intersect_key(APPLICATION_STATUS, ['submitted' => 1, 'reviewing' => 1, 'rejected' => 1])) as $k => $label): ?><a class="btn btn-sm <?= $st === $k && !$onlyFav ? 'btn-primary' : 'btn-ghost' ?>" href="candidatures.php?statut=<?= $k ?><?= $offerId ? '&amp;offre=' . $offerId : '' ?>"><?= e($label) ?></a><?php endforeach; ?>
<?php if ($lim['favs']): ?><a class="btn btn-sm <?= $onlyFav ? 'btn-primary' : 'btn-ghost' ?>" href="candidatures.php?favoris=1<?= $offerId ? '&amp;offre=' . $offerId : '' ?>"><?= icon('star') ?>Favoris</a><?php endif; ?></form>
<?php foreach ($rows as $a): ?>
<?php if ($a['hidden']): ?><div class="panel locked-app"><div class="row between"><h2><?= icon('lock') ?>Candidature n° <?= (int)$a['seq'] ?><small class="muted"> → <?= e($a['title']) ?></small></h2><span class="pill">Masquée</span></div>
<p class="meta meta-text">Reçue <?= e(ago($a['created_at'])) ?> · le nom, les coordonnées et le message du candidat s’affichent avec la formule Entreprise.</p></div>
<?php continue; endif; ?>
<div class="panel"><div class="row between"><h2><?= e($a['name']) ?><small class="muted"> → <?= e($a['title']) ?></small></h2><?= status_pill($a['status'], APPLICATION_STATUS) ?></div>
<p class="meta meta-text"><?= e(trim(($a['job_title'] ?: '') . ' ' . ($a['city'] ? '· ' . $a['city'] . ', ' . $a['country'] : ''))) ?> · reçue <?= e(ago($a['created_at'])) ?></p>
<p class="meta meta-text"><?= icon('mail') ?><a href="mailto:<?= e($a['email']) ?>"><?= e($a['email']) ?></a><?= $a['phone'] ? ' · ' . icon('phone') . e($a['phone']) : '' ?></p>
<?php if ($a['cover_letter']): ?><details><summary>Lire le message du candidat</summary><div class="offer-body"><?= nl2br(e($a['cover_letter'])) ?></div></details><?php endif; ?>
<form method="post" class="row" style="margin-top:12px"><?= csrf_field() ?><input type="hidden" name="id" value="<?= (int)$a['id'] ?>"><?= select('Statut', 'status', $statuses, isset($statuses[$a['status']]) ? $a['status'] : '', '', 'Nouveau') ?><button class="btn btn-primary btn-sm" name="action" value="status">Mettre à jour</button>
<?php if ($lim['favs']): ?><button class="btn btn-ghost btn-sm" name="action" value="fav" aria-pressed="<?= $a['fav'] ? 'true' : 'false' ?>"><?= icon('star') ?><?= $a['fav'] ? 'Retirer des favoris' : 'Ajouter aux favoris' ?></button><?php endif; ?></form>
<?php if (!$lim['pipeline']): ?><p class="muted small" style="margin-top:8px">Présélection, entretien, retenue et favoris : formule Entreprise.</p><?php endif; ?></div>
<?php endforeach; if (!$rows) echo empty_state('clipboard-list', 'Aucune candidature', 'Les candidatures à vos offres apparaîtront ici. Chaque candidat a accepté de transmettre son dossier.'); page_end();
