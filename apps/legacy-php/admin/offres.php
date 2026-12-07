<?php
define('INV_BASE', '../');
require __DIR__ . '/../inc/boot.php';
$admin = require_admin();
$keys = ['title' => 180, 'company' => 180, 'sector' => 40, 'country' => 100, 'city' => 120, 'contract_type' => 40, 'work_mode' => 40, 'description' => 8000, 'salary_min' => 9, 'salary_max' => 9, 'deadline' => 10];
$edit = (int)get('modifier', 10); $new = get('nouvelle', 1) === '1'; $error = '';
if (is_post()) {
    check_post();
    $action = post('action', 12); $id = (int)post('id', 10);
    $o = $id ? q('SELECT * FROM job_offers WHERE id=?', [$id])->fetch() : false;
    if ($action === 'save' || $action === 'publish_form') {
        $v = []; foreach ($keys as $k => $max) $v[$k] = post($k, $max);
        $v['sector'] = pick($v['sector'], array_keys(CATEGORIES), $o ? (string)$o['sector'] : ''); $v['country'] = pick($v['country'], COUNTRIES, $o ? $o['country'] : '');
        $v['contract_type'] = pick($v['contract_type'], CONTRACTS); $v['work_mode'] = pick($v['work_mode'], WORK_MODES);
        $v['salary_min'] = ctype_digit($v['salary_min']) ? (int)$v['salary_min'] : null; $v['salary_max'] = ctype_digit($v['salary_max']) ? (int)$v['salary_max'] : null;
        $v['deadline'] = preg_match('/^\d{4}-\d\d-\d\d$/', $v['deadline']) ? $v['deadline'] : null;
        if ($v['title'] === '' || $v['company'] === '' || $v['country'] === '' || $v['description'] === '') { $error = 'Intitulé, entreprise, pays et description sont obligatoires.'; $edit = $id; $new = !$id; }
        else {
            $cols = array_keys($v);
            if ($o) q('UPDATE job_offers SET ' . implode(',', array_map(function ($c) { return "$c=?"; }, $cols)) . ', updated_at=? WHERE id=?', array_merge(array_values($v), [time(), $id]));
            else {
                q('INSERT INTO job_offers (' . implode(',', $cols) . ",employer_id,currency,status,created_at,updated_at,source) VALUES (" . implode(',', array_fill(0, count($cols), '?')) . ",?,'XOF','draft',?,?,'admin')", array_merge(array_values($v), [$admin['id'], time(), time()]));
                $id = (int)db()->lastInsertId();
            }
            audit('offer.saved', 'Offre enregistrée : ' . $v['title']);
            if ($action === 'save') redirect('admin/offres.php?m=saved');
            $o = q('SELECT * FROM job_offers WHERE id=?', [$id])->fetch(); $action = 'publish';
        }
    }
    if ($o && $action === 'publish') {
        // Une offre déposée par un recruteur n'est publiée que si son organisation est encore vérifiée.
        $org = $o['org_id'] ? q('SELECT status FROM organizations WHERE id=?', [(int)$o['org_id']])->fetch() : null;
        if ($o['source'] === 'recruiter' && (!$org || $org['status'] !== 'verified')) { redirect('admin/offres.php?m=orgnotverified'); }
        q("UPDATE job_offers SET status='published', published_at=COALESCE(published_at,?), review_note=NULL, updated_at=? WHERE id=?", [time(), time(), $o['id']]);
        $n = notify_new_offer($o['id']);
        if ($o['source'] === 'recruiter' && $o['employer_id']) notify($o['employer_id'], 'Votre offre est publiée', $o['title'], 'offer', 'offres.php?id=' . (int)$o['id']);
        audit('offer.published', 'Offre publiée : ' . $o['title'] . ' (' . $n . ' candidats avertis)');
        redirect('admin/offres.php?m=published');
    }
    if ($o && $action === 'reject') {
        $note = post('note', 300);
        if ($note === '') redirect('admin/offres.php?m=needreason');
        q("UPDATE job_offers SET status='rejected', review_note=?, updated_at=? WHERE id=?", [$note, time(), $o['id']]);
        if ($o['source'] === 'recruiter' && $o['employer_id']) notify($o['employer_id'], 'Offre refusée : ' . $o['title'], $note, 'offer', 'recruteur/offres.php');
        audit('offer.reject', 'Offre refusée : ' . $o['title']); redirect('admin/offres.php?m=saved');
    }
    if ($o && $action === 'close') {
        q("UPDATE job_offers SET status='closed', updated_at=? WHERE id=?", [time(), $o['id']]);
        if ($o['source'] === 'recruiter' && $o['employer_id']) notify($o['employer_id'], 'Offre clôturée : ' . $o['title'], '', 'offer', 'recruteur/offres.php');
        audit('offer.close', 'Offre clôturée : ' . $o['title']); redirect('admin/offres.php?m=saved');
    }
    if ($o && $action === 'delete') { q('DELETE FROM job_offers WHERE id=?', [$o['id']]); audit('offer.deleted', 'Offre supprimée : ' . $o['title']); redirect('admin/offres.php?m=deleted'); }
}
app_start($new ? 'Nouvelle offre' : ($edit ? 'Modifier l’offre' : 'Offres'), 'offres', true); flash();
if (get('m', 20) === 'orgnotverified') echo alert('Publication impossible : l’organisation de ce recruteur n’est pas (ou plus) vérifiée.');
if (get('m', 20) === 'needreason') echo alert('Indiquez le motif du refus pour que le recruteur puisse corriger son offre.');
echo alert($error);
if ($new || $edit):
    $o = $edit ? q('SELECT * FROM job_offers WHERE id=?', [$edit])->fetch() : false;
    $v = []; foreach ($keys as $k => $max) $v[$k] = is_post() ? post($k, $max) : (string)($o[$k] ?? '');
    ?>
    <p><a href="offres.php">← Toutes les offres</a></p>
    <?php if ($o && $o['source'] === 'recruiter' && $o['org_id']): $org = q('SELECT * FROM organizations WHERE id=?', [(int)$o['org_id']])->fetch(); if ($org): ?><div class="panel"><h2><?= icon('building-2') ?>Déposée par un recruteur</h2><p><b><?= e($org['name']) ?></b> <?= org_pill($org['status']) ?> <span class="pill"><?= e(ORG_KINDS[$org['kind']] ?? $org['kind']) ?></span></p><p class="small muted"><a href="organisations.php?id=<?= (int)$org['id'] ?>">Voir la fiche et les justificatifs</a><?= $o['review_note'] ? ' · Dernier motif de refus : ' . e($o['review_note']) : '' ?></p></div><?php endif; endif; ?>
    <?php if ($o && $o['source'] === 'public'): ?><div class="panel"><h2><?= icon('inbox') ?>Proposée par</h2><p><?= e($o['contact_name']) ?> · <a href="mailto:<?= e($o['contact_email']) ?>"><?= e($o['contact_email']) ?></a> <?= e($o['contact_phone']) ?></p><p class="small muted">Vérifiez l’existence de l’entreprise avant de publier.</p></div><?php endif; ?>
    <form method="post" class="panel" action="offres.php<?= $o ? '?modifier=' . (int)$o['id'] : '?nouvelle=1' ?>"><?= csrf_field() ?><input type="hidden" name="id" value="<?= $o ? (int)$o['id'] : 0 ?>"><div class="form-grid">
      <?= field('Intitulé *', 'title', $v['title'], 'required maxlength="180"') ?><?= field('Entreprise *', 'company', $v['company'], 'required maxlength="180"') ?>
      <?= select('Domaine', 'sector', CATEGORIES, $v['sector'], '', 'Choisir') ?><?= select('Pays *', 'country', in_array($v['country'], COUNTRIES, true) || $v['country'] === '' ? COUNTRIES : array_merge([$v['country']], COUNTRIES), $v['country'], 'required', 'Choisir') ?>
      <?= field('Ville', 'city', $v['city'], 'maxlength="120"') ?><?= select('Contrat', 'contract_type', CONTRACTS, $v['contract_type'], '', 'Choisir') ?>
      <?= select('Organisation', 'work_mode', WORK_MODES, $v['work_mode'], '', 'Choisir') ?><?= field('Date limite', 'deadline', $v['deadline'], 'type="date"') ?>
      <?= field('Salaire minimum (F CFA)', 'salary_min', $v['salary_min'], 'type="number" min="0"') ?><?= field('Salaire maximum', 'salary_max', $v['salary_max'], 'type="number" min="0"') ?>
      <div class="full"><?= area('Description *', 'description', $v['description'], 'required class="tall" maxlength="8000"') ?></div></div>
      <div class="row"><button class="btn btn-ghost" name="action" value="save">Enregistrer</button><button class="btn btn-primary" name="action" value="publish_form">Enregistrer et publier</button></div></form>
    <?php
else:
    $st = pick(get('statut', 20), array_keys(OFFER_STATUS));
    $rows = q('SELECT o.*, g.name org_name, g.status org_status, (SELECT COUNT(*) FROM job_applications a WHERE a.offer_id=o.id) n FROM job_offers o LEFT JOIN organizations g ON g.id=o.org_id' . ($st ? ' WHERE o.status=?' : '') . ' ORDER BY (o.status=\'pending\') DESC, o.updated_at DESC LIMIT 200', $st ? [$st] : [])->fetchAll();
    ?>
    <p><a class="btn btn-primary btn-sm" href="offres.php?nouvelle=1"><?= icon('plus') ?>Nouvelle offre</a> <a class="btn btn-sm btn-ghost" href="offres.php">Toutes</a> <?php foreach (OFFER_STATUS as $k => $label): ?><a class="btn btn-sm <?= $st === $k ? 'btn-primary' : 'btn-ghost' ?>" href="offres.php?statut=<?= $k ?>"><?= e($label) ?></a> <?php endforeach; ?></p>
    <?php if ($rows): ?><div class="panel table-wrap"><table><thead><tr><th>Offre</th><th>Statut</th><th>Candidatures</th><th>Actions</th></tr></thead><tbody>
    <?php foreach ($rows as $o): ?><tr><td><a href="../offres.php?id=<?= (int)$o['id'] ?>"><b><?= e($o['title']) ?></b></a><div class="meta"><?= e($o['company'] . ' · ' . $o['country']) ?><?= $o['source'] === 'public' ? ' · proposée en ligne' : '' ?><?= $o['org_name'] ? ' · <a href="organisations.php?id=' . (int)$o['org_id'] . '">' . e($o['org_name']) . '</a> ' . org_pill($o['org_status']) : '' ?></div><?= $o['status'] === 'rejected' && $o['review_note'] ? '<div class="meta">Motif : ' . e($o['review_note']) . '</div>' : '' ?></td><td><?= status_pill($o['status'], OFFER_STATUS) ?></td><td data-label="Candidatures"><?= (int)$o['n'] ?></td>
      <td><a class="btn btn-sm btn-ghost" href="offres.php?modifier=<?= (int)$o['id'] ?>">Modifier</a>
      <form method="post" class="inline"><?= csrf_field() ?><input type="hidden" name="id" value="<?= (int)$o['id'] ?>">
      <?php if ($o['status'] !== 'published'): ?><button class="btn btn-sm btn-primary" name="action" value="publish">Publier</button><?php else: ?><button class="btn btn-sm btn-ghost" name="action" value="close">Clôturer</button><?php endif; ?>
      <?php if ($o['status'] === 'pending'): ?><input name="note" maxlength="300" placeholder="Motif du refus" aria-label="Motif du refus" style="max-width:190px"><button class="btn btn-sm btn-danger" name="action" value="reject">Refuser</button><?php endif; ?>
      <button class="btn btn-sm btn-danger" name="action" value="delete" data-confirm="Supprimer cette offre et ses candidatures ?" aria-label="Supprimer"><?= icon('trash-2') ?></button></form></td></tr><?php endforeach; ?>
    </tbody></table></div><?php else: echo empty_state('briefcase', 'Aucune offre', 'Créez la première offre.'); endif;
endif; page_end();
