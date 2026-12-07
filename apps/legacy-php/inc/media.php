<?php
/** Images et vidéos : envoi depuis l'ordinateur ou le téléphone, ou simple lien. Justificatifs d'organisation (privés). */

const MEDIA_IMAGES = ['jpg' => 'image/jpeg', 'jpeg' => 'image/jpeg', 'png' => 'image/png', 'webp' => 'image/webp', 'gif' => 'image/gif'];
const MEDIA_VIDEOS = ['mp4' => 'video/mp4', 'm4v' => 'video/mp4', 'webm' => 'video/webm', 'mov' => 'video/quicktime'];
const DOC_TYPES = ['pdf' => 'application/pdf', 'jpg' => 'image/jpeg', 'jpeg' => 'image/jpeg', 'png' => 'image/png'];
const DOC_KINDS = ['registre' => 'Registre du commerce (RCCM) ou récépissé', 'fiscal' => 'Numéro fiscal (NIF, DFE)', 'attestation' => 'Attestation ou lettre officielle', 'identite' => 'Pièce d’identité du responsable', 'autre' => 'Autre justificatif'];

function media_dir() { $d = dirname(__DIR__) . '/uploads/media/'; if (!is_dir($d)) @mkdir($d, 0755, true); return $d; }
function private_dir() { $d = dirname(__DIR__) . '/uploads/private/'; if (!is_dir($d)) @mkdir($d, 0755, true); return $d; }

function ini_bytes($v)
{
    $v = trim((string)$v); if ($v === '') return 0;
    $n = (float)$v;
    switch (strtolower(substr($v, -1))) { case 'g': $n *= 1024; // no break
        case 'm': $n *= 1024; // no break
        case 'k': $n *= 1024; }
    return (int)$n;
}
/** Tailles maximales : celles de l'hébergement si elles sont plus petites que nos plafonds. */
function media_limits()
{
    $server = min(ini_bytes(ini_get('upload_max_filesize')) ?: PHP_INT_MAX, ini_bytes(ini_get('post_max_size')) ?: PHP_INT_MAX);
    return ['server' => $server, 'image' => min(8 * 1048576, $server), 'video' => min(100 * 1048576, $server), 'doc' => min(5 * 1048576, $server)];
}
function mb_text($bytes) { return $bytes >= 1048576 ? round($bytes / 1048576, $bytes >= 10485760 ? 0 : 1) . ' Mo' : max(1, (int)round($bytes / 1024)) . ' Ko'; }

function upload_error_text($code, $max)
{
    $map = [UPLOAD_ERR_INI_SIZE => 'Le fichier dépasse la limite de l’hébergement (' . mb_text($max) . ').', UPLOAD_ERR_FORM_SIZE => 'Le fichier est trop gros.',
        UPLOAD_ERR_PARTIAL => 'L’envoi a été interrompu. Réessayez.', UPLOAD_ERR_NO_TMP_DIR => 'Dossier temporaire indisponible sur l’hébergement.', UPLOAD_ERR_CANT_WRITE => 'Écriture impossible sur l’hébergement.'];
    return $map[$code] ?? 'Envoi impossible. Réessayez.';
}
function has_upload($key) { return isset($_FILES[$key]) && is_array($_FILES[$key]) && ($_FILES[$key]['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_NO_FILE; }

function file_ext($name) { return strtolower(pathinfo((string)$name, PATHINFO_EXTENSION)); }
function sniff_video($tmp, $ext)
{
    $h = (string)@file_get_contents($tmp, false, null, 0, 16);
    if ($ext === 'webm') return strncmp($h, "\x1A\x45\xDF\xA3", 4) === 0;
    return strlen($h) >= 12 && substr($h, 4, 4) === 'ftyp';
}
function sniff_image($tmp, $ext)
{
    $info = @getimagesize($tmp);
    if (!$info) return false;
    $map = [IMAGETYPE_JPEG => ['jpg', 'jpeg'], IMAGETYPE_PNG => ['png'], IMAGETYPE_GIF => ['gif']];
    if (defined('IMAGETYPE_WEBP')) $map[IMAGETYPE_WEBP] = ['webp'];
    return isset($map[$info[2]]) && in_array($ext, $map[$info[2]], true);
}

/** Enregistre un fichier envoyé. $want : 'image', 'video' ou '' (l'un ou l'autre). Retourne [id, erreur]. */
function media_save_upload($key, $want, $title = '', $alt = '')
{
    $lim = media_limits();
    $f = $_FILES[$key] ?? null;
    if (!$f || !is_array($f) || !is_string($f['tmp_name'] ?? null)) return [0, 'Aucun fichier reçu.'];
    if ($f['error'] !== UPLOAD_ERR_OK) return [0, upload_error_text($f['error'], $lim['server'])];
    if (!is_uploaded_file($f['tmp_name'])) return [0, 'Envoi non valide.'];
    $ext = file_ext($f['name']);
    $kind = isset(MEDIA_IMAGES[$ext]) ? 'image' : (isset(MEDIA_VIDEOS[$ext]) ? 'video' : '');
    if ($kind === '' || ($want !== '' && $kind !== $want)) return [0, $want === 'video' ? 'Choisissez une vidéo MP4, WebM ou MOV.' : ($want === 'image' ? 'Choisissez une image JPG, PNG, WebP ou GIF.' : 'Formats acceptés : JPG, PNG, WebP, GIF, MP4, WebM, MOV.')];
    $size = (int)$f['size'];
    if ($size <= 0) return [0, 'Le fichier est vide.'];
    if ($size > $lim[$kind]) return [0, 'Fichier trop gros : ' . mb_text($size) . ' (maximum ' . mb_text($lim[$kind]) . '). Pour une longue vidéo, collez plutôt un lien YouTube ou Vimeo.'];
    if ($kind === 'image' ? !sniff_image($f['tmp_name'], $ext) : !sniff_video($f['tmp_name'], $ext)) return [0, 'Ce fichier n’est pas ' . ($kind === 'image' ? 'une image valide.' : 'une vidéo valide.')];
    $name = bin2hex(random_bytes(12)) . '.' . ($ext === 'jpeg' ? 'jpg' : $ext);
    if (!@move_uploaded_file($f['tmp_name'], media_dir() . $name)) return [0, 'Impossible d’enregistrer le fichier sur l’hébergement.'];
    @chmod(media_dir() . $name, 0644);
    $u = current_user();
    q('INSERT INTO media_items (kind,source,file,url,mime,size,title,alt,created_by,created_at) VALUES (?,?,?,?,?,?,?,?,?,?)',
        [$kind, 'upload', $name, null, ($kind === 'image' ? MEDIA_IMAGES : MEDIA_VIDEOS)[$ext], $size, text_cut($title !== '' ? $title : pathinfo((string)$f['name'], PATHINFO_FILENAME), 160), text_cut($alt, 200), $u ? $u['id'] : null, time()]);
    return [(int)db()->lastInsertId(), ''];
}

/** Lien YouTube, Vimeo ou fichier direct. Retourne ['type' => youtube|vimeo|file, 'src' => adresse sûre] ou null. */
function video_link($url)
{
    $url = trim((string)$url);
    if (!preg_match('#^https://#i', $url) || strlen($url) > 600 || preg_match('/[\s"\'<>]/', $url)) return null;
    $p = parse_url($url); $host = strtolower($p['host'] ?? ''); $host = preg_replace('/^(www|m)\./', '', $host);
    if ($host === 'youtu.be' && preg_match('#^/([A-Za-z0-9_-]{11})#', $p['path'] ?? '', $m)) return ['type' => 'youtube', 'src' => 'https://www.youtube-nocookie.com/embed/' . $m[1]];
    if (in_array($host, ['youtube.com', 'youtube-nocookie.com'], true)) {
        parse_str($p['query'] ?? '', $qs);
        if (!empty($qs['v']) && is_string($qs['v']) && preg_match('/^[A-Za-z0-9_-]{11}$/', $qs['v'])) return ['type' => 'youtube', 'src' => 'https://www.youtube-nocookie.com/embed/' . $qs['v']];
        if (preg_match('#^/(?:shorts|embed|live)/([A-Za-z0-9_-]{11})#', $p['path'] ?? '', $m)) return ['type' => 'youtube', 'src' => 'https://www.youtube-nocookie.com/embed/' . $m[1]];
    }
    if ($host === 'vimeo.com' && preg_match('#^/(\d{5,12})#', $p['path'] ?? '', $m)) return ['type' => 'vimeo', 'src' => 'https://player.vimeo.com/video/' . $m[1]];
    if (isset(MEDIA_VIDEOS[file_ext($p['path'] ?? '')])) return ['type' => 'file', 'src' => $url];
    return null;
}
/** Enregistre un lien. Retourne [id, erreur]. */
function media_add_url($url, $want, $title = '', $alt = '')
{
    $url = trim((string)$url);
    if (!preg_match('#^https://[^\s"\'<>]{4,580}$#i', $url)) return [0, 'Le lien doit commencer par https:// et ne pas contenir d’espace.'];
    if ($want === 'video') {
        if (!video_link($url)) return [0, 'Lien vidéo non reconnu : utilisez YouTube, Vimeo ou un lien direct vers un fichier .mp4 ou .webm.'];
        $kind = 'video';
    } else $kind = 'image';
    $u = current_user();
    q('INSERT INTO media_items (kind,source,file,url,mime,size,title,alt,created_by,created_at) VALUES (?,?,?,?,?,?,?,?,?,?)', [$kind, 'url', null, $url, null, null, text_cut($title, 160), text_cut($alt, 200), $u ? $u['id'] : null, time()]);
    return [(int)db()->lastInsertId(), ''];
}
function media_row($id)
{
    return $id ? (q('SELECT * FROM media_items WHERE id=?', [(int)$id])->fetch() ?: null) : null;
}
function media_src($m)
{
    return $m['source'] === 'upload' ? url('uploads/media/' . $m['file']) : $m['url'];
}
function media_html($m, $class = '')
{
    if (!$m) return '';
    $src = media_src($m);
    if ($m['kind'] === 'image') return '<img class="media-img ' . e($class) . '" src="' . e($src) . '" alt="' . e($m['alt'] !== '' ? $m['alt'] : $m['title']) . '" loading="lazy" decoding="async">';
    $v = $m['source'] === 'upload' ? ['type' => 'file', 'src' => $src] : video_link($m['url']);
    if (!$v) return '';
    if ($v['type'] === 'file') return '<video class="media-video ' . e($class) . '" controls preload="metadata" playsinline src="' . e($v['src']) . '"></video>';
    return '<div class="media-embed ' . e($class) . '"><iframe src="' . e($v['src']) . '" title="' . e($m['title'] !== '' ? $m['title'] : 'Vidéo') . '" loading="lazy" allow="fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>';
}
function media_delete($id)
{
    $m = media_row($id);
    if (!$m) return;
    if ($m['source'] === 'upload' && preg_match('/^[a-f0-9]{24}\.[a-z0-9]{3,4}$/', $m['file'])) @unlink(media_dir() . $m['file']);
    q('UPDATE news_posts SET cover_media_id=NULL WHERE cover_media_id=?', [(int)$id]);
    q('UPDATE news_posts SET video_media_id=NULL WHERE video_media_id=?', [(int)$id]);
    q('DELETE FROM media_items WHERE id=?', [(int)$id]);
}

/* ---------- Logo et justificatifs d'organisation ---------- */
/** Logo : image envoyée, rangée avec les médias publics. Retourne [nom de fichier, erreur]. */
function org_save_logo($key)
{
    $lim = media_limits(); $f = $_FILES[$key] ?? null;
    if (!$f || !is_string($f['tmp_name'] ?? null)) return ['', 'Aucun fichier reçu.'];
    if ($f['error'] !== UPLOAD_ERR_OK) return ['', upload_error_text($f['error'], $lim['server'])];
    $ext = file_ext($f['name']);
    if (!isset(MEDIA_IMAGES[$ext]) || !is_uploaded_file($f['tmp_name']) || !sniff_image($f['tmp_name'], $ext)) return ['', 'Le logo doit être une image JPG, PNG ou WebP.'];
    if ($f['size'] > 2 * 1048576) return ['', 'Logo trop lourd (2 Mo maximum).'];
    $name = 'logo-' . bin2hex(random_bytes(10)) . '.' . ($ext === 'jpeg' ? 'jpg' : $ext);
    if (!@move_uploaded_file($f['tmp_name'], media_dir() . $name)) return ['', 'Impossible d’enregistrer le logo.'];
    @chmod(media_dir() . $name, 0644);
    return [$name, ''];
}
function org_logo_html($org, $size = 44)
{
    if ($org && !empty($org['logo']) && preg_match('/^logo-[a-f0-9]{20}\.[a-z]{3,4}$/', $org['logo'])) return '<img class="org-logo" src="' . e(url('uploads/media/' . $org['logo'])) . '" alt="" width="' . (int)$size . '" height="' . (int)$size . '" loading="lazy">';
    return '';
}
/** Justificatif privé : jamais servi directement, uniquement par document.php après contrôle des droits. */
function org_save_document($orgId, $key, $kind)
{
    $lim = media_limits(); $f = $_FILES[$key] ?? null;
    if (!$f || !is_string($f['tmp_name'] ?? null)) return [0, 'Aucun fichier reçu.'];
    if ($f['error'] !== UPLOAD_ERR_OK) return [0, upload_error_text($f['error'], $lim['server'])];
    $ext = file_ext($f['name']);
    if (!isset(DOC_TYPES[$ext]) || !is_uploaded_file($f['tmp_name'])) return [0, 'Justificatif accepté : PDF, JPG ou PNG.'];
    if ($f['size'] <= 0 || $f['size'] > $lim['doc']) return [0, 'Justificatif trop lourd (maximum ' . mb_text($lim['doc']) . ').'];
    $ok = $ext === 'pdf' ? strncmp((string)@file_get_contents($f['tmp_name'], false, null, 0, 5), '%PDF-', 5) === 0 : sniff_image($f['tmp_name'], $ext);
    if (!$ok) return [0, 'Ce fichier n’est pas un ' . ($ext === 'pdf' ? 'PDF' : 'image') . ' valide.'];
    if (count_of('SELECT COUNT(*) FROM org_documents WHERE org_id=?', [(int)$orgId]) >= 6) return [0, 'Six justificatifs au maximum : supprimez-en un avant d’en ajouter.'];
    $name = bin2hex(random_bytes(16)) . '.' . ($ext === 'jpeg' ? 'jpg' : $ext);
    if (!@move_uploaded_file($f['tmp_name'], private_dir() . $name)) return [0, 'Impossible d’enregistrer le justificatif.'];
    @chmod(private_dir() . $name, 0640);
    $orig = preg_replace('/[^\p{L}\p{N}._ \-()]/u', '_', text_cut(basename((string)$f['name']), 120));
    q('INSERT INTO org_documents (org_id,kind,original_name,stored_name,mime,size,created_at) VALUES (?,?,?,?,?,?,?)', [(int)$orgId, isset(DOC_KINDS[$kind]) ? $kind : 'autre', $orig, $name, DOC_TYPES[$ext], (int)$f['size'], time()]);
    return [(int)db()->lastInsertId(), ''];
}
function org_delete_document($docId, $orgId)
{
    $d = q('SELECT * FROM org_documents WHERE id=? AND org_id=?', [(int)$docId, (int)$orgId])->fetch();
    if (!$d) return;
    if (preg_match('/^[a-f0-9]{32}\.[a-z]{3,4}$/', $d['stored_name'])) @unlink(private_dir() . $d['stored_name']);
    q('DELETE FROM org_documents WHERE id=?', [(int)$docId]);
}
