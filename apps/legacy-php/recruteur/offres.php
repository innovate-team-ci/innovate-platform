<?php
define('INV_BASE', '../');
require __DIR__ . '/../inc/boot.php';
$u = require_recruiter(); $id = (int)$u['id'];
$org = org_ensure($u); $lim = recruiter_limits($u); $verified = $org['status'] === 'verified';
$keys = ['title' => 180, 'sector' => 40, 'country' => 100, 'city' => 120, 'contract_type' => 40, 'work_mode' => 40, 'description' => 8000, 'salary_min' => 9, 'salary_max' => 9, 'deadline' => 10];
$edit = (int)get('modifier', 10); $new = get('nouvelle', 1) === '1'; $error = '';
$auto = setting('offers_auto_publish', '0') === '1';

if (is_post()) {
    check_post();
    $action = post('action', 12); $oid = (int)post('id', 10);
    $o = $oid ? q('SELECT * FROM job_offers WHERE id=? AND employer_id=?', [$oid, $id])->fetch() : false;
    if ($oid && !$o) fail_page(404, 'Offre introuvable', 'Cette offre n’existe pas ou ne vous appartient pas.');
    if ($action === 'save' || $action === 'submit') {
        $v = []; foreach ($keys as $k => $max) $v[$k] = post($k, $max);
        $v['sector'] = pick($v['sector'], array_keys(CATEGORIES), ''); $v['country'] = pick($v['country'], COUNTRIES, ''); $v['contract_type'] = pick($v['contract_type'], CONTRACTS, ''); $v['work_mode'] = pick($v['work_mode'], WORK_MODES, '');
        $min = ctype_digit($v['salary_min']) ? (int)$v['salary_min'] : null; $max = ctype_digit($v['salary_max']) ? (int)$v['salary_max'] : null;
        $deadline = preg_match('/^(\d{4})-(\d\d)-(\d\d)$/', $v['deadline'], $m) && checkdate((int)$m[2], (int)$m[3], (int)$m[1]) ? $v['deadline'] : null;
        $isLive = $o && in_array($o['status'], ['published', 'pending'], true);
        if ($v['title'] === '' || $v['country'] === '' || $v['contract_type'] === '') $error = 'Intitulé, pays et type de contrat sont obligatoires.';
        elseif ($action === 'submit' && strlen($v['description']) < 40) $error = 'Décrivez l’offre en 40 caractères au moins pour l’envoyer.';
        elseif ($min !== null && $max !== null && $min > $max) $error = 'Le salaire minimum dépasse le maximum.';
        elseif ($deadline && $deadline < date('Y-m-d') && $action === 'submit') $error = 'La date limite est déjà passée.';
        elseif ($action === 'submit' && !$verified) $error = 'Votre organisation doit d’abord être vérifiée. Enregistrez l’offre en brouillon en attendant.';
        elseif ($action === 'submit' && $lim['offers'] !== null && !$isLive && offers_in_use($u) >= $lim['offers']) $error = 'Vous avez atteint le nombre d’offres actives de votre formule (' . $lim['offers'] . '). Clôturez une offre, ou passez à une formule qui en permet davantage.';
        elseif (!allow_rate('rec-offer|' . $id, 30, 86400)) $error = 'Trop d’enregistrements aujourd’hui. Réessayez demain.';
        else {
            $status = $o ? $o['status'] : 'draft';
            if ($action === 'submit') $status = $auto ? 'published' : 'pending';
            elseif ($o && in_array($o['status'], ['published', 'pending'], true) && !$auto) $status = 'pending';      // une offre modifiée est relue
            if ($o) {
                q('UPDATE job_offers SET title=?,sector=?,country=?,city=?,contract_type=?,work_mode=?,description=?,salary_min=?,salary_max=?,deadline=?,company=?,status=?,published_at=?,review_note=NULL,updated_at=? WHERE id=?',
                    [$v['title'], $v['sector'], $v['country'], $v['city'], $v['contract_type'], $v['work_mode'], $v['description'], $min, $max, $deadline, $org['name'], $status, $status === 'published' ? ($o['published_at'] ?: time()) : $o['published_at'], time(), $o['id']]);
                $oid = (int)$o['id'];
            } else {
                q("INSERT INTO job_offers (employer_id,org_id,title,company,sector,country,city,contract_type,work_mode,description,salary_min,salary_max,currency,status,published_at,created_at,updated_at,source,contact_name,contact_email,contact_phone,deadline)
                   VALUES (?,?,?,?,?,?,?,?,?,?,?,?,'XOF',?,?,?,?,'recruiter',?,?,?,?)",
                    [$id, $org['id'], $v['title'], $org['name'], $v['sector'], $v['country'], $v['city'], $v['contract_type'], $v['work_mode'], $v['description'], $min, $max, $status, $status === 'published' ? time() : null, time(), time(), $u['name'], $org['contact_email'], $org['phone'], $deadline]);
                $oid = (int)db()->lastInsertId();
            }
            audit('offer.recruiter', 'Offre ' . ($action === 'submit' ? 'envoyée' : 'enregistrée') . ' : ' . $v['title']);
            if ($status === 'published') { notify_new_offer($oid); redirect('recruteur/offres.php?m=published'); }
            if ($status === 'pending') { notify_admins('Offre à valider : ' . $v['title'], $org['name'], 'admin/offres.php?statut=pending'); redirect('recruteur/offres.php?m=sent'); }
            redirect('recruteur/offres.php?m=saved');
        }
        $edit = $oid; $new = !$oid;
    }
    if ($o && $action === 'close') { q("UPDATE job_offers SET status='closed', updated_at=? WHERE id=?", [time(), $o['id']]); redirect('recruteur/offres.php?m=saved'); }
    if ($o && $action === 'delete') {
        if (count_of('SELECT COUNT(*) FROM job_applications WHERE offer_id=?', [$o['id']])) { $error = 'Cette offre a reçu des candidatures : clôturez-la plutôt que de la supprimer.'; }
        else { q('DELETE FROM job_offers WHERE id=?', [$o['id']]); audit('offer.deleted', 'Offre supprimée : ' . $o['title']); redirect('recruteur/offres.php?m=deleted'); }
    }
}
app_start($new ? 'Nouvelle offre' : ($edit ? 'Modifier l’offre' : 'Mes offres'), 'offres');
if (get('m', 10) === 'sent') echo '<div class="alert ok" role="status">' . icon('circle-check') . '<span><b>Offre envoyée.</b> L’équipe la relit et la publie (en général sous 24 h). Vous serez prévenu(e).</span></div>';
else flash();
echo alert($error);
if ($new || $edit):
    $o = $edit ? q('SELECT * FROM job_offers WHERE id=? AND employer_id=?', [$edit, $id])->fetch() : false;
    if ($edit && !$o) { echo empty_state('briefcase', 'Offre introuvable', 'Elle n’existe pas ou ne vous appartient pas.'); page_end(); return; }
    $v = []; foreach ($keys as $k => $max) $v[$k] = is_post() ? post($k, $max) : (string)($o[$k] ?? '');
    ?>
    <p><a href="offres.php">← Toutes mes offres</a></p>
    <?php if (!$verified): ?><div class="alert info" role="status"><?= icon('clock') ?><span>Votre organisation n’est pas encore vérifiée : vous pouvez rédiger et enregistrer en brouillon, la publication sera possible après validation. <a href="organisation.php">Voir ma fiche</a></span></div><?php endif; ?>
    <?php if ($o && $o['review_note']): ?><div class="alert" role="alert"><?= icon('triangle-alert') ?><span><b>Remarque de l’équipe :</b> <?= e($o['review_note']) ?></span></div><?php endif; ?>
    <form method="post" class="panel" action="offres.php<?= $o ? '?modifier=' . (int)$o['id'] : '?nouvelle=1' ?>"><?= csrf_field() ?><input type="hidden" name="id" value="<?= $o ? (int)$o['id'] : 0 ?>">
      <p class="muted">Publiée au nom de <b><?= e($org['name']) ?></b><?= $verified ? ' <span class="pill s-approved">Organisation vérifiée</span>' : '' ?>. Ne demandez jamais d’argent aux candidats.</p>
      <div class="form-grid">
      <?= field('Intitulé du poste *', 'title', $v['title'], 'required maxlength="180"') ?><?= select('Domaine', 'sector', CATEGORIES, $v['sector'], '', 'Choisir') ?>
      <?= select('Pays *', 'country', COUNTRIES, $v['country'], 'required', 'Choisir') ?><?= field('Ville', 'city', $v['city'], 'maxlength="120"') ?>
      <?= select('Contrat *', 'contract_type', CONTRACTS, $v['contract_type'], 'required', 'Choisir') ?><?= select('Organisation du travail', 'work_mode', WORK_MODES, $v['work_mode'], '', 'Choisir') ?>
      <?= field('Salaire minimum (F CFA / mois)', 'salary_min', $v['salary_min'], 'type="number" min="0" max="999999999" inputmode="numeric"') ?><?= field('Salaire maximum', 'salary_max', $v['salary_max'], 'type="number" min="0" max="999999999" inputmode="numeric"') ?>
      <?= field('Date limite de candidature', 'deadline', $v['deadline'], 'type="date" min="' . date('Y-m-d') . '"') ?>
      <div class="full"><?= area('Description : missions, profil recherché, conditions', 'description', $v['description'], 'maxlength="8000" class="tall"') ?></div></div>
      <div class="row"><button class="btn btn-ghost" name="action" value="save">Enregistrer en brouillon</button><button class="btn btn-primary" name="action" value="submit" <?= $verified ? '' : 'disabled title="Organisation à vérifier d’abord"' ?>><?= icon('send') ?><?= $auto ? 'Publier' : 'Envoyer pour publication' ?></button></div>
    </form>
<?php else:
    $rows = q('SELECT o.*, (SELECT COUNT(*) FROM job_applications a WHERE a.offer_id=o.id) n FROM job_offers o WHERE o.employer_id=? ORDER BY o.updated_at DESC LIMIT 200', [$id])->fetchAll(); ?>
    <p class="row"><a class="btn btn-primary btn-sm" href="offres.php?nouvelle=1"><?= icon('plus') ?>Nouvelle offre</a><span class="muted small">Offres actives : <?= offers_in_use($u) ?>/<?= e(limit_text($lim['offers'])) ?></span></p>
    <?php if ($rows): ?><div class="panel table-wrap"><table><thead><tr><th>Offre</th><th>Statut</th><th>Vues</th><th>Candidatures</th><th>Actions</th></tr></thead><tbody>
    <?php foreach ($rows as $o): ?><tr><td><b><?= e($o['title']) ?></b><div class="small muted"><?= e(trim($o['city'] . ', ' . $o['country'], ', ')) ?> · <?= e($o['contract_type']) ?></div></td><td><?= status_pill($o['status'], OFFER_STATUS) ?><?= $o['review_note'] && $o['status'] === 'rejected' ? '<div class="small muted">' . e($o['review_note']) . '</div>' : '' ?></td><td><?= (int)$o['views'] ?></td><td><?= $o['n'] ? '<a href="candidatures.php?offre=' . (int)$o['id'] . '">' . (int)$o['n'] . '</a>' : '0' ?></td>
      <td><div class="row"><a class="btn btn-ghost btn-sm" href="offres.php?modifier=<?= (int)$o['id'] ?>"><?= icon('pencil') ?>Modifier</a><?php if ($o['status'] === 'published'): ?><a class="btn btn-ghost btn-sm" href="../offres.php?id=<?= (int)$o['id'] ?>"><?= icon('eye') ?>Voir</a><?php endif; ?>
      <?php if (in_array($o['status'], ['published', 'pending'], true)): ?><form method="post"><?= csrf_field() ?><input type="hidden" name="id" value="<?= (int)$o['id'] ?>"><button class="btn btn-ghost btn-sm" name="action" value="close" data-confirm="Clôturer cette offre ? Elle ne sera plus visible.">Clôturer</button></form><?php endif; ?>
      <?php if (!$o['n']): ?><form method="post"><?= csrf_field() ?><input type="hidden" name="id" value="<?= (int)$o['id'] ?>"><button class="btn btn-ghost btn-sm" name="action" value="delete" data-confirm="Supprimer définitivement cette offre ?" aria-label="Supprimer"><?= icon('trash-2') ?></button></form><?php endif; ?></div></td></tr><?php endforeach; ?></tbody></table></div>
    <?php else: echo empty_state('briefcase', 'Aucune offre', 'Rédigez votre première offre : elle sera relue par l’équipe puis diffusée aux candidats concernés.'); endif; endif; page_end();
