<?php
define('INV_BASE', '../');
require __DIR__ . '/../inc/boot.php';
$admin = require_admin();
$id = (int)get('id', 10);
if (is_post()) {
    check_post();
    $oid = (int)post('id', 10); $action = post('action', 12); $note = post('note', 500);
    $o = q('SELECT * FROM organizations WHERE id=?', [$oid])->fetch();
    if (!$o) fail_page(404, 'Organisation introuvable', 'Cette fiche n’existe plus.');
    $now = time(); $owner = (int)$o['owner_id'];
    if ($action === 'verify') {
        q("UPDATE organizations SET status='verified', review_note=NULL, reviewed_at=?, reviewed_by=?, is_partner=?, updated_at=? WHERE id=?", [$now, $admin['id'], empty($_POST['partner']) ? 0 : 1, $now, $oid]);
        notify($owner, 'Organisation vérifiée', 'Vous pouvez publier vos offres et contacter des talents.', 'info', 'recruteur/offres.php?nouvelle=1');
        audit('org.verified', 'Organisation vérifiée : ' . $o['name'], $owner);
    } elseif ($action === 'reject') {
        if ($note === '') redirect('admin/organisations.php?id=' . $oid . '&m=note');
        q("UPDATE organizations SET status='rejected', review_note=?, reviewed_at=?, reviewed_by=?, updated_at=? WHERE id=?", [$note, $now, $admin['id'], $now, $oid]);
        notify($owner, 'Dossier à corriger', $note, 'info', 'recruteur/organisation.php');
        audit('org.rejected', 'Organisation refusée : ' . $o['name'], $owner);
    } elseif ($action === 'suspend') {
        if ($note === '') redirect('admin/organisations.php?id=' . $oid . '&m=note');
        q("UPDATE organizations SET status='suspended', review_note=?, reviewed_at=?, reviewed_by=?, updated_at=? WHERE id=?", [$note, $now, $admin['id'], $now, $oid]);
        q("UPDATE job_offers SET status='closed', updated_at=? WHERE org_id=? AND status IN ('published','pending')", [$now, $oid]);
        notify($owner, 'Organisation suspendue', $note, 'info', 'recruteur/organisation.php');
        audit('org.suspended', 'Organisation suspendue : ' . $o['name'], $owner);
    } elseif ($action === 'partner') {
        q('UPDATE organizations SET is_partner=?, updated_at=? WHERE id=?', [$o['is_partner'] ? 0 : 1, $now, $oid]);
        audit('org.partner', 'Statut partenaire modifié : ' . $o['name'], $owner);
    }
    redirect('admin/organisations.php?id=' . $oid . '&m=saved');
}
app_start($id ? 'Organisation' : 'Organisations', 'organisations', true);
if (get('m', 6) === 'note') echo alert('Indiquez un motif : il sera transmis à l’organisation.'); else flash();
if ($id):
    $o = q('SELECT o.*, u.name owner_name, u.email owner_email, u.created_at owner_since FROM organizations o JOIN users u ON u.id=o.owner_id WHERE o.id=?', [$id])->fetch();
    if (!$o) { echo empty_state('building-2', 'Organisation introuvable', 'Elle a peut-être été supprimée.'); page_end(); return; }
    $docs = org_docs($o['id']); $sig = org_signals($o, $o);
    $offers = q('SELECT id,title,status,views FROM job_offers WHERE org_id=? ORDER BY id DESC LIMIT 10', [$o['id']])->fetchAll();
    $icons = ['ok' => 'circle-check', 'warn' => 'triangle-alert', 'bad' => 'triangle-alert'];
    ?>
    <p><a href="organisations.php">← Toutes les organisations</a></p>
    <div class="panel"><div class="row between"><div class="row"><?= org_logo_html($o, 56) ?><div><h2><?= e($o['name']) ?></h2><p class="muted"><?= e(ORG_KINDS[$o['kind']] ?? '') ?><?= $o['is_partner'] ? ' · Partenaire Innovate' : '' ?></p></div></div><?= org_pill($o['status']) ?></div>
      <dl class="facts">
        <div><dt>Responsable</dt><dd><?= e($o['owner_name']) ?> · <a href="mailto:<?= e($o['owner_email']) ?>"><?= e($o['owner_email']) ?></a> · inscrit le <?= e(fmt_date($o['owner_since'])) ?></dd></div>
        <div><dt>Numéro d’enregistrement</dt><dd><?= e($o['legal_id'] ?: '—') ?></dd></div>
        <div><dt>E-mail de l’organisation</dt><dd><?= e($o['contact_email'] ?: '—') ?></dd></div>
        <div><dt>Téléphone</dt><dd><?= e($o['phone'] ?: '—') ?></dd></div>
        <div><dt>Site web</dt><dd><?php if ($o['website']): ?><a href="<?= e($o['website']) ?>" target="_blank" rel="noopener noreferrer"><?= e($o['website']) ?></a><?php else: ?>—<?php endif; ?></dd></div>
        <div><dt>Lieu</dt><dd><?= e(trim($o['city'] . ', ' . $o['country'], ', ') ?: '—') ?><?= $o['address'] ? ' · ' . e($o['address']) : '' ?></dd></div>
        <div><dt>Domaine</dt><dd><?= e(CATEGORIES[$o['sector']] ?? '—') ?></dd></div>
        <div><dt>Envoyée le</dt><dd><?= e(fmt_date($o['submitted_at'])) ?></dd></div>
      </dl>
      <?php if ($o['description']): ?><p><?= nl2br(e($o['description'])) ?></p><?php endif; ?>
      <?php if ($o['review_note']): ?><p class="small muted"><b>Dernière note :</b> <?= e($o['review_note']) ?></p><?php endif; ?></div>
    <div class="split"><div>
      <div class="panel"><h2><?= icon('shield-check') ?>Points à contrôler</h2><ul class="signals"><?php foreach ($sig as $s): ?><li class="sig-<?= $s[0] ?>"><?= icon($icons[$s[0]]) ?><span><?= e($s[1]) ?></span></li><?php endforeach; ?></ul>
        <p class="small muted">Ces indices aident à décider, ils ne remplacent pas la vérification : comparez le numéro avec le registre officiel du pays, appelez le numéro donné, confirmez l’existence du site.</p></div>
      <div class="panel"><h2><?= icon('folder-open') ?>Justificatifs (<?= count($docs) ?>)</h2>
      <?php if ($docs): ?><ul class="list"><?php foreach ($docs as $d): ?><li><a href="../document.php?id=<?= (int)$d['id'] ?>" target="_blank" rel="noopener"><?= icon('file-text') ?><?= e($d['original_name']) ?></a><div class="meta"><?= e(DOC_KINDS[$d['kind']] ?? 'Document') ?> · <?= e(mb_text($d['size'])) ?> · <?= e(fmt_date($d['created_at'])) ?></div></li><?php endforeach; ?></ul><?php else: echo '<p class="muted">Aucun justificatif joint.</p>'; endif; ?></div>
    </div><div>
      <form method="post" class="panel"><?= csrf_field() ?><input type="hidden" name="id" value="<?= (int)$o['id'] ?>"><h2><?= icon('badge-check') ?>Décision</h2>
        <?= area('Motif ou message pour l’organisation (obligatoire pour refuser ou suspendre)', 'note', '', 'maxlength="500"') ?>
        <?= check('partner', 'Marquer comme partenaire d’Innovate', (bool)$o['is_partner']) ?>
        <div class="row"><?php if ($o['status'] !== 'verified'): ?><button class="btn btn-primary" name="action" value="verify" data-confirm="Confirmer que cette organisation existe bien ?"><?= icon('badge-check') ?>Vérifier</button><?php endif; ?>
        <?php if ($o['status'] !== 'rejected'): ?><button class="btn btn-ghost" name="action" value="reject">Refuser / demander des corrections</button><?php endif; ?>
        <?php if ($o['status'] !== 'suspended'): ?><button class="btn btn-ghost" name="action" value="suspend" data-confirm="Suspendre l’organisation et fermer ses offres ?">Suspendre</button><?php endif; ?>
        <?php if ($o['status'] === 'verified'): ?><button class="btn btn-ghost" name="action" value="partner"><?= $o['is_partner'] ? 'Retirer le statut partenaire' : 'Marquer partenaire' ?></button><?php endif; ?></div></form>
      <div class="panel"><h2><?= icon('briefcase') ?>Offres</h2><?php if ($offers): ?><ul class="list"><?php foreach ($offers as $x): ?><li><div class="row between"><a href="offres.php?modifier=<?= (int)$x['id'] ?>"><?= e($x['title']) ?></a><?= status_pill($x['status'], OFFER_STATUS) ?></div></li><?php endforeach; ?></ul><?php else: echo '<p class="muted">Aucune offre.</p>'; endif; ?></div>
    </div></div>
<?php else:
    $st = pick(get('statut', 12), array_keys(ORG_STATUS), ''); $qs = get('q', 60);
    $where = []; $par = [];
    if ($st) { $where[] = 'o.status=?'; $par[] = $st; }
    if ($qs !== '') { $where[] = '(o.name LIKE ? OR u.email LIKE ?)'; $like = '%' . addcslashes($qs, '%_\\') . '%'; array_push($par, $like, $like); }
    $rows = q('SELECT o.*, u.name owner_name, u.email owner_email FROM organizations o JOIN users u ON u.id=o.owner_id' . ($where ? ' WHERE ' . implode(' AND ', $where) : '') . " ORDER BY (o.status='pending') DESC, o.updated_at DESC LIMIT 200", $par)->fetchAll();
    $counts = []; foreach (q('SELECT status, COUNT(*) n FROM organizations GROUP BY status')->fetchAll() as $c) $counts[$c['status']] = (int)$c['n'];
    ?>
    <form method="get" class="row filters"><a class="btn btn-sm <?= $st ? 'btn-ghost' : 'btn-primary' ?>" href="organisations.php">Toutes</a><?php foreach (ORG_STATUS as $k => $label): ?><a class="btn btn-sm <?= $st === $k ? 'btn-primary' : 'btn-ghost' ?>" href="organisations.php?statut=<?= $k ?>"><?= e($label) ?> (<?= $counts[$k] ?? 0 ?>)</a><?php endforeach; ?>
      <input type="search" name="q" value="<?= e($qs) ?>" placeholder="Nom ou e-mail" aria-label="Rechercher"><button class="btn btn-ghost btn-sm"><?= icon('search') ?></button></form>
    <?php if ($rows): ?><div class="panel table-wrap"><table><thead><tr><th>Organisation</th><th>Type</th><th>Responsable</th><th>Statut</th><th>Dossier</th></tr></thead><tbody>
    <?php foreach ($rows as $o): ?><tr><td><a href="organisations.php?id=<?= (int)$o['id'] ?>"><b><?= e($o['name']) ?></b></a><div class="small muted"><?= e(trim($o['city'] . ', ' . $o['country'], ', ')) ?></div></td><td><?= e(ORG_KINDS[$o['kind']] ?? '') ?><?= $o['is_partner'] ? ' <span class="pill s-interview">Partenaire</span>' : '' ?></td><td><?= e($o['owner_name']) ?><div class="small muted"><?= e($o['owner_email']) ?></div></td><td><?= org_pill($o['status']) ?></td><td><?= $o['submitted_at'] ? e(fmt_date($o['submitted_at'])) : '—' ?></td></tr><?php endforeach; ?></tbody></table></div>
    <?php else: echo empty_state('building-2', 'Aucune organisation', 'Les comptes recruteurs apparaîtront ici avec leur dossier de vérification.'); endif; endif; page_end();
