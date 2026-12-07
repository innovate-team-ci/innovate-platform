<?php
define('INV_BASE', '../');
require __DIR__ . '/../inc/boot.php';
$u = require_recruiter(); $id = (int)$u['id'];
$org = org_ensure($u); $error = ''; $notice = '';
$keys = ['kind' => 16, 'name' => 180, 'legal_id' => 120, 'country' => 100, 'city' => 100, 'sector' => 40, 'website' => 190, 'contact_email' => 190, 'phone' => 40, 'address' => 255, 'description' => 1500];
$v = []; foreach ($keys as $k => $max) $v[$k] = (string)($org[$k] ?? '');
$locked = in_array($org['status'], ['suspended'], true);
if (is_post() && !$locked) {
    check_post();
    $action = post('action', 12); $now = time();
    if ($action === 'doc_add') {
        [$did, $err] = org_save_document($org['id'], 'doc', post('doc_kind', 20));
        if ($err) $error = $err; else { audit('org.doc', 'Justificatif ajouté : ' . $org['name']); redirect('recruteur/organisation.php?m=saved#verification'); }
    } elseif ($action === 'doc_del') {
        org_delete_document((int)post('doc_id', 10), $org['id']); redirect('recruteur/organisation.php?m=deleted#verification');
    } elseif ($action === 'save' || $action === 'submit') {
        foreach ($keys as $k => $max) $v[$k] = post($k, $max);
        $v['kind'] = pick($v['kind'], array_keys(ORG_KINDS), 'entreprise'); $v['sector'] = pick($v['sector'], array_keys(CATEGORIES), '');
        $site = $v['website'];
        if ($site !== '' && !preg_match('#^https?://#i', $site)) $site = 'https://' . $site;
        if ($site !== '' && !preg_match('#^https?://[^\s"<>]{3,}\.[^\s"<>]{2,}$#i', $site)) $error = 'Adresse du site non valide (exemple : https://www.mon-entreprise.ci).';
        elseif ($v['name'] === '') $error = 'Le nom de l’organisation est obligatoire.';
        elseif ($v['contact_email'] !== '' && !filter_var($v['contact_email'], FILTER_VALIDATE_EMAIL)) $error = 'E-mail de l’organisation non valide.';
        else {
            $v['website'] = $site;
            $logo = $org['logo'];
            if (has_upload('logo')) { [$nm, $err] = org_save_logo('logo'); if ($err) $error = $err; else $logo = $nm; }
            if (!$error) {
                $sensitive = $org['status'] === 'verified' && ($v['name'] !== $org['name'] || $v['legal_id'] !== (string)$org['legal_id'] || $v['kind'] !== $org['kind']);
                $status = $sensitive ? 'pending' : $org['status'];
                if ($action === 'submit') {
                    $docs = count(org_docs($org['id']));
                    if ($v['legal_id'] === '' && !$docs) $error = 'Pour être vérifiée, l’organisation doit indiquer un numéro d’enregistrement ou joindre un justificatif.';
                    elseif ($v['phone'] === '' || $v['contact_email'] === '' || $v['country'] === '' || $v['description'] === '') $error = 'Complétez pays, téléphone, e-mail et description : l’équipe en a besoin pour vous contacter.';
                    else $status = 'pending';
                }
                if (!$error) {
                    q('UPDATE organizations SET kind=?,name=?,legal_id=?,country=?,city=?,sector=?,website=?,contact_email=?,phone=?,address=?,description=?,logo=?,status=?,submitted_at=?,updated_at=? WHERE id=?',
                        [$v['kind'], $v['name'], $v['legal_id'], $v['country'], $v['city'], $v['sector'], $v['website'], $v['contact_email'], $v['phone'], $v['address'], $v['description'], $logo, $status,
                         $status === 'pending' && $org['status'] !== 'pending' ? $now : $org['submitted_at'], $now, $org['id']]);
                    q('UPDATE job_offers SET company=? WHERE org_id=?', [$v['name'], $org['id']]);
                    if ($status === 'pending' && $org['status'] !== 'pending') { notify_admins('Organisation à vérifier', $v['name'] . ' · ' . (ORG_KINDS[$v['kind']] ?? ''), 'admin/organisations.php?id=' . (int)$org['id']); audit('org.submitted', 'Dossier envoyé : ' . $v['name']); redirect('recruteur/organisation.php?m=verif'); }
                    redirect('recruteur/organisation.php?m=saved');
                }
            }
        }
    }
}
$org = org_of($id); $docs = org_docs($org['id']);
app_start('Mon organisation', 'organisation');
if (get('m', 6) === 'verif') echo '<div class="alert ok" role="status">' . icon('circle-check') . '<span><b>Dossier envoyé.</b> L’équipe Innovate le vérifie et vous répond par notification, en général sous 48 h.</span></div>';
else flash();
echo alert($error);
?>
<div class="panel"><div class="row between"><div class="row"><?= org_logo_html($org, 56) ?><div><h2><?= e($org['name']) ?></h2><p class="muted"><?= e(ORG_KINDS[$org['kind']] ?? '') ?></p></div></div><?= org_pill($org['status']) ?></div>
<?php if ($org['status'] === 'rejected' && $org['review_note']): ?><p class="alert"><?= icon('triangle-alert') ?><span><b>Motif du refus :</b> <?= e($org['review_note']) ?></span></p><?php endif; ?>
<?php if ($org['status'] === 'suspended'): ?><p class="alert"><?= icon('triangle-alert') ?><span><b>Organisation suspendue.</b> <?= e($org['review_note']) ?> Contactez l’équipe Innovate.</span></p><?php endif; ?>
<?php if ($org['status'] === 'verified'): ?><p class="muted">Vérifiée le <?= e(fmt_date($org['reviewed_at'])) ?>. Si vous modifiez le nom, le type ou le numéro d’enregistrement, la fiche repassera en vérification.</p><?php endif; ?></div>

<form method="post" class="panel" enctype="multipart/form-data"><?= csrf_field() ?>
  <h2><?= icon('building-2') ?>Informations</h2><fieldset <?= $locked ? 'disabled' : '' ?> class="plain"><div class="form-grid">
    <?= select('Vous êtes *', 'kind', ORG_KINDS, $v['kind']) ?><?= field('Nom officiel de l’organisation *', 'name', $v['name'], 'required maxlength="180"') ?>
    <?= field('Numéro d’enregistrement', 'legal_id', $v['legal_id'], 'maxlength="120"', 'RCCM, NIF, récépissé d’association… Il sera contrôlé.') ?><?= select('Domaine', 'sector', CATEGORIES, $v['sector'], '', 'Choisir') ?>
    <?= select('Pays *', 'country', COUNTRIES, $v['country'], '', 'Choisir') ?><?= field('Ville', 'city', $v['city'], 'maxlength="100"') ?>
    <?= field('Site web ou page officielle', 'website', $v['website'], 'maxlength="190" inputmode="url"', 'Aide à confirmer que l’organisation existe.') ?><?= field('E-mail professionnel *', 'contact_email', $v['contact_email'], 'type="email" maxlength="190"') ?>
    <?= field('Téléphone *', 'phone', $v['phone'], 'type="tel" maxlength="40"') ?><?= field('Adresse', 'address', $v['address'], 'maxlength="255"') ?>
    <div class="full"><?= area('Présentation en quelques lignes *', 'description', $v['description'], 'maxlength="1500"', 'Activité, taille, ce que vous recherchez. Elle peut être montrée aux candidats.') ?></div>
    <div class="full"><label class="field"><span>Logo (facultatif)</span><input type="file" name="logo" accept="image/png,image/jpeg,image/webp"><small>JPG, PNG ou WebP, 2 Mo maximum.</small></label></div>
  </div></fieldset>
  <div class="row"><button class="btn btn-ghost" name="action" value="save" <?= $locked ? 'disabled' : '' ?>>Enregistrer</button>
  <?php if (in_array($org['status'], ['incomplete', 'rejected'], true)): ?><button class="btn btn-primary" name="action" value="submit"><?= icon('send') ?>Envoyer pour vérification</button><?php endif; ?></div>
</form>

<section class="panel" id="verification"><h2><?= icon('shield-check') ?>Justificatifs de vérification</h2>
  <p class="muted">Joignez au moins un document qui prouve l’existence de votre organisation : registre du commerce, numéro fiscal, récépissé d’association, attestation… <b>Seule l’équipe Innovate peut les consulter</b> ; ils ne sont jamais publiés.</p>
  <?php if ($docs): ?><ul class="list"><?php foreach ($docs as $d): ?><li class="row between"><span><?= icon('file-text') ?> <a href="../document.php?id=<?= (int)$d['id'] ?>" target="_blank" rel="noopener"><?= e($d['original_name']) ?></a><small class="muted"> · <?= e(DOC_KINDS[$d['kind']] ?? 'Document') ?> · <?= e(mb_text($d['size'])) ?></small></span>
    <form method="post"><?= csrf_field() ?><input type="hidden" name="action" value="doc_del"><input type="hidden" name="doc_id" value="<?= (int)$d['id'] ?>"><button class="btn btn-ghost btn-sm" data-confirm="Retirer ce justificatif ?" aria-label="Retirer"><?= icon('trash-2') ?></button></form></li><?php endforeach; ?></ul>
  <?php else: echo empty_state('folder', 'Aucun justificatif', 'Ajoutez un PDF ou une photo lisible de votre document.'); endif; ?>
  <?php if (!$locked): ?><form method="post" enctype="multipart/form-data" class="doc-form"><?= csrf_field() ?><input type="hidden" name="action" value="doc_add"><div class="form-grid">
    <?= select('Type de document', 'doc_kind', DOC_KINDS, 'registre') ?><label class="field"><span>Fichier (PDF, JPG ou PNG)</span><input type="file" name="doc" accept="application/pdf,image/png,image/jpeg" required><small>Maximum <?= e(mb_text(media_limits()['doc'])) ?>.</small></label></div>
    <button class="btn btn-ghost"><?= icon('upload') ?>Ajouter le justificatif</button></form><?php endif; ?>
</section>
<?php page_end();
