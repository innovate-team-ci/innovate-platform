<?php
define('INV_BASE', '../');
require __DIR__ . '/../inc/boot.php';
require_admin();
if (is_post()) {
    check_post();
    $uid = (int)post('user', 12); $action = post('action', 12); $note = post('note', 255);
    $t = q('SELECT user_id,updated_at FROM talent_profiles WHERE user_id=?', [$uid])->fetch();
    if ($t) {
        // Le profil a-t-il changé depuis l'affichage de la page ?
        if ($action === 'approve' && (string)$t['updated_at'] !== post('seen', 20)) redirect('admin/talents.php?m=changed');
        if ($action === 'approve') {
            q("UPDATE talent_profiles SET status='approved', admin_note=NULL, approved_at=? WHERE user_id=?", [time(), $uid]);
            notify($uid, 'Votre profil est publié', 'Il est maintenant visible dans le catalogue des talents.', 'talent', 'app/profil.php#catalogue');
        } elseif ($action === 'reject') {
            if ($note === '') redirect('admin/talents.php?m=note');
            q("UPDATE talent_profiles SET status='rejected', admin_note=? WHERE user_id=?", [$note, $uid]);
            notify($uid, 'Votre profil est à corriger', $note, 'talent', 'app/profil.php#catalogue');
        }
        audit('talent.' . $action, $action === 'approve' ? 'Profil talent validé' : 'Profil talent renvoyé pour correction', $uid);
    }
    redirect('admin/talents.php?m=saved');
}
$st = pick(get('statut', 12), array_keys(TALENT_STATUS), 'pending');
$rows = q('SELECT t.*, u.name, u.email FROM talent_profiles t JOIN users u ON u.id=t.user_id WHERE t.visible=1 AND t.status=? ORDER BY t.updated_at ASC LIMIT 100', [$st])->fetchAll();
app_start('Profils talents', 'talents', true); flash();
if (get('m', 10) === 'changed') echo alert('Ce profil vient d’être modifié par son auteur : relisez-le avant de valider.', 'info');
if (get('m', 10) === 'note') echo alert('Expliquez au candidat ce qu’il doit corriger.');
?>
<p><?php foreach (TALENT_STATUS as $k => $label): ?><a class="btn btn-sm <?= $st === $k ? 'btn-primary' : 'btn-ghost' ?>" href="talents.php?statut=<?= $k ?>"><?= e($label) ?></a> <?php endforeach; ?></p>
<?php foreach ($rows as $t): ?>
<div class="panel"><div class="row between"><h2><?= e($t['name']) ?> — <?= e($t['headline']) ?></h2><a href="../talent.php?p=<?= e($t['public_id']) ?>">Aperçu public</a></div>
  <p class="meta"><?= e($t['email']) ?> · <?= e(CATEGORIES[$t['category']] ?? '') ?> · <?= e(trim($t['city'] . ', ' . $t['country'], ', ')) ?></p>
  <div class="timeline-text"><?= e($t['summary']) ?></div>
  <?php foreach (['Compétences' => 'skills', 'Langues' => 'languages', 'Expériences' => 'experiences', 'Formation' => 'education'] as $label => $k) if ($t[$k]): ?><p style="margin-top:8px"><b><?= $label ?></b><br><span class="timeline-text"><?= e($t[$k]) ?></span></p><?php endif; ?>
  <form method="post" style="margin-top:12px"><?= csrf_field() ?><input type="hidden" name="user" value="<?= (int)$t['user_id'] ?>"><input type="hidden" name="seen" value="<?= e($t['updated_at']) ?>">
    <?= field('Remarque (obligatoire pour demander une correction)', 'note', (string)$t['admin_note'], 'maxlength="255"') ?>
    <div class="row"><?php if ($st !== 'approved'): ?><button class="btn btn-primary btn-sm" name="action" value="approve"><?= icon('check') ?>Valider et publier</button><?php endif; ?><button class="btn btn-danger btn-sm" name="action" value="reject">Demander une correction</button></div></form></div>
<?php endforeach; if (!$rows) echo empty_state('badge-check', 'Aucun profil dans cette liste', 'Les profils envoyés par les candidats apparaissent ici.'); page_end();
