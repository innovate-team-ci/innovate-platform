<?php
define('INV_BASE', '../');
require __DIR__ . '/../inc/boot.php';
require_admin();
// Disponible uniquement pour une candidature : le candidat a accepté la transmission de son CV.
$a = q('SELECT a.*, o.title, o.company, u.name, u.email FROM job_applications a JOIN job_offers o ON o.id=a.offer_id JOIN users u ON u.id=a.user_id WHERE a.id=?', [(int)get('id', 12)])->fetch();
if (!$a) redirect('admin/candidatures.php');
$p = profile_of($a['user_id']); $ws = workspace_of($a['user_id']); $w = $ws['profile'] ?? []; $cv = $ws['cv'] ?? [];
$line = function ($r, array $keys) { if (is_string($r)) return $r; if (!empty($r['current'])) $r['end'] = 'aujourd’hui'; $out = []; foreach ($keys as $k) if (!empty($r[$k]) && is_string($r[$k])) $out[] = $r[$k]; return implode(' — ', $out); };
$sections = ['Expériences' => ['experiences', ['title', 'company', 'location', 'start', 'end', 'description']], 'Formation' => ['educations', ['degree', 'school', 'location', 'period', 'description']],
    'Compétences' => ['skills', ['name', 'level']], 'Langues' => ['languages', ['name', 'level']], 'Certifications' => ['certifications', ['name', 'issuer', 'year']], 'Centres d’intérêt' => ['interests', ['name']]];
$birth = $w['birthDate'] ?? ($p['birth_date'] ?? '');
app_start('Fiche candidat', 'candidatures', true);
?>
<p class="row"><a href="candidatures.php">← Candidatures</a><span class="small muted">Pour obtenir un PDF : menu du navigateur → Imprimer.</span></p>
<div class="panel"><h2><?= e($w['fullName'] ?? '' ?: $a['name']) ?></h2><p><b><?= e($w['jobTitle'] ?? ($p['job_title'] ?? '')) ?></b></p>
<p class="meta"><?= e($a['email']) ?> · <?= e($p['phone'] ?? '' ?: ($w['phone'] ?? '')) ?> · <?= e(trim(($p['city'] ?? '') . ', ' . ($p['country'] ?? ''), ', ')) ?><?php if (!empty($cv['showAge']) && age_from($birth)) echo ' · ' . age_from($birth) . ' ans'; ?></p>
<p class="meta">Candidature : <?= e($a['title'] . ' — ' . $a['company']) ?></p>
<?php if (!empty($w['summary'])): ?><div class="timeline-text"><?= e($w['summary']) ?></div><?php endif; ?></div>
<?php foreach ($sections as $label => $s): $items = array_filter(array_map(function ($r) use ($line, $s) { return $line($r, $s[1]); }, (array)($w[$s[0]] ?? []))); if ($items): ?>
<div class="panel"><h2><?= e($label) ?></h2><ul><?php foreach ($items as $i): ?><li class="timeline-text"><?= e($i) ?></li><?php endforeach; ?></ul></div><?php endif; endforeach; ?>
<?php if ($a['cover_letter']): ?><div class="panel"><h2>Message du candidat</h2><div class="offer-body"><?= e($a['cover_letter']) ?></div></div><?php endif; ?>
<?php page_end();
