<?php
require __DIR__ . '/inc/boot.php';
need_db();
$pid = get('p', 16);
$t = preg_match('/^[a-f0-9]{16}$/', $pid) ? q('SELECT t.*, u.name, u.account_status, p.birth_date FROM talent_profiles t JOIN users u ON u.id=t.user_id LEFT JOIN user_profiles p ON p.user_id=t.user_id WHERE t.public_id=?', [$pid])->fetch() : false;
$me = current_user();
$public = $t && $t['visible'] && $t['status'] === 'approved' && $t['account_status'] === 'active';
if (!$t || (!$public && !is_admin() && !($me && (int)$me['id'] === (int)$t['user_id']))) fail_page(404, 'Profil indisponible', 'Ce profil n’est pas ou plus publié.');
$name = talent_public_name($t['name'], $t['display_mode']);
// Compteur de visites du profil (une visite par visiteur et par jour ; ni le propriétaire ni l'administration).
if ($public && !is_admin() && !($me && (int)$me['id'] === (int)$t['user_id']) && !preg_match('/(^|,)' . (int)$t['user_id'] . '(,|$)/', (string)($_COOKIE['inv_pv'] ?? ''))) {
    try { q('INSERT INTO profile_views (user_id, day, n) VALUES (?,?,1) ON DUPLICATE KEY UPDATE n=n+1', [(int)$t['user_id'], date('Y-m-d')]); } catch (Throwable $e) { /* le compteur ne doit jamais bloquer la page */ }
    $seen = array_slice(array_filter(explode(',', (string)($_COOKIE['inv_pv'] ?? '')), 'ctype_digit'), -30); $seen[] = (int)$t['user_id'];
    if (!headers_sent()) setcookie('inv_pv', implode(',', $seen), ['expires' => time() + 86400, 'path' => '/', 'secure' => inv_is_https(), 'httponly' => true, 'samesite' => 'Lax']);
}
$age = $t['show_age'] ? age_from($t['birth_date']) : null;
page_start($name . ' — ' . $t['headline'], ['active' => 'recruteurs', 'noindex' => true, 'desc' => text_cut($t['summary'], 150)]);
?>
<?= page_head($name, $t['headline'], ['crumbs' => [['Talents', 'talents.php']], 'crumb' => $name, 'narrow' => true]) ?>
<section class="wrap narrow">
  <div class="row" style="margin-bottom:16px"><span class="avatar lg"><?= e(initials($name)) ?></span><div><p class="meta"><?= icon('map-pin') ?><?= e(trim($t['city'] . ', ' . $t['country'], ', ')) ?><?= $age ? ' · ' . $age . ' ans' : '' ?></p>
    <p><?php foreach (array_filter([CATEGORIES[$t['category']] ?? '', LEVELS[$t['level']] ?? '', AVAILABILITY[$t['availability']] ?? '', $t['contract_wanted']]) as $tag) echo '<span class="pill">' . e($tag) . '</span>'; ?></p></div></div>
  <?php if (!$public) echo alert('Aperçu : ce profil n’est pas visible par le public.', 'info'); ?>
  <div class="panel"><h2><?= icon('user') ?>Présentation</h2><div class="timeline-text"><?= e($t['summary']) ?></div></div>
  <?php if ($t['skills']): ?><div class="panel"><h2><?= icon('zap') ?>Compétences</h2><?php foreach (array_filter(array_map('trim', preg_split('/[,;\n]+/u', $t['skills']))) as $s) echo '<span class="pill">' . e($s) . '</span>'; ?></div><?php endif; ?>
  <?php foreach ([['briefcase', 'Expériences et projets', $t['experiences']], ['graduation-cap', 'Formation', $t['education']], ['languages', 'Langues', $t['languages']]] as $b) if ($b[2]): ?><div class="panel"><h2><?= icon($b[0]) ?><?= e($b[1]) ?></h2><div class="timeline-text"><?= e($b[2]) ?></div></div><?php endif; ?>
  <?php if ($public): ?><div class="recruit"><span class="ico c-purple"><?= icon('handshake') ?></span><div><h2>Ce profil vous intéresse ?</h2><p>La mise en relation passe par l’équipe Innovate.</p></div><div class="recruit-actions"><a class="btn btn-primary" href="demande-contact.php?t=<?= e($t['public_id']) ?>">Demander à le contacter</a></div></div><?php endif; ?>
</section>
<?php page_end();
