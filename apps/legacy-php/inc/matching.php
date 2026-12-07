<?php
/**
 * Correspondance entre un profil candidat et une offre.
 * Méthode simple et visible : des règles, pas d'intelligence artificielle. Chaque point du score s'explique.
 */

/** Texte sans accents ni majuscules, pour comparer. */
function match_fold($s)
{
    return strtr(mb_strtolower((string)$s, 'UTF-8'), ['à' => 'a', 'â' => 'a', 'ä' => 'a', 'á' => 'a', 'ã' => 'a', 'å' => 'a', 'ç' => 'c', 'é' => 'e', 'è' => 'e', 'ê' => 'e', 'ë' => 'e', 'í' => 'i', 'ì' => 'i', 'î' => 'i', 'ï' => 'i', 'ñ' => 'n', 'ó' => 'o', 'ò' => 'o', 'ô' => 'o', 'ö' => 'o', 'õ' => 'o', 'œ' => 'oe', 'ú' => 'u', 'ù' => 'u', 'û' => 'u', 'ü' => 'u', 'ý' => 'y', 'ÿ' => 'y', '’' => "'"]);
}
/** Mots significatifs d'un intitulé (sans mots vides). */
function match_words($s)
{
    static $stop = ['les', 'des', 'une', 'pour', 'avec', 'dans', 'sur', 'chez', 'aux', 'par', 'the', 'and', 'for', 'with', 'poste', 'h/f', 'f/h', 'junior', 'senior', 'stage', 'stagiaire', 'cdi', 'cdd'];
    $out = [];
    foreach (preg_split('/[^a-z0-9+#]+/', match_fold($s), -1, PREG_SPLIT_NO_EMPTY) as $w) if (strlen($w) >= 3 && !in_array($w, $stop, true)) $out[$w] = true;
    return array_keys($out);
}
/** Le terme (déjà « plié ») figure-t-il dans le texte, comme mot entier (pluriel simple accepté) ? */
function match_has($textFolded, $term)
{
    if ($term === '' || strlen($term) < 2) return false;
    return (bool)preg_match('/(?<![a-z0-9])' . preg_quote($term, '/') . 's?(?![a-z0-9])/u', $textFolded);
}
/** Ce que Innovate sait du candidat : compétences, métier visé, pays, domaine souhaité. Null si le profil est vide. */
function match_profile($userId)
{
    $p = profile_of($userId); $names = [];
    $raw = trim((string)($p['skills_text'] ?? ''));
    if ($raw === '') { $ws = workspace_of($userId); foreach ((array)($ws['profile']['skills'] ?? []) as $s) if (is_array($s) && !empty($s['name'])) $names[] = (string)$s['name']; }
    else $names = preg_split('/\R/u', $raw, -1, PREG_SPLIT_NO_EMPTY);
    $skills = [];
    foreach ($names as $n) { $n = trim($n); if (mb_strlen($n) >= 2) $skills[match_fold($n)] = $n; }
    $title = trim((string)($p['job_title'] ?? ''));
    if (!$skills && $title === '') return null;
    return ['skills' => array_slice($skills, 0, 30, true), 'title' => $title, 'country' => (string)($p['country'] ?? ''), 'category' => (string)($p['alert_category'] ?? '')];
}
/** Score de 0 à 100 et détail. Les critères que le candidat n'a pas renseignés ne comptent pas. */
function match_offer(array $mp, array $o)
{
    $title = match_fold($o['title']); $text = $title . ' ' . match_fold($o['description'] ?? '');
    $parts = []; $found = []; $unused = [];
    if ($mp['skills']) {
        foreach ($mp['skills'] as $folded => $label) { if (match_has($text, $folded)) $found[] = $label; else $unused[] = $label; }
        $max = 50; $pts = (int)round($max * min(1, count($found) / max(2, min(count($mp['skills']), 6))));
        $parts[] = ['Compétences', $pts, $max, count($found) ? count($found) . ' compétence' . (count($found) > 1 ? 's' : '') . ' de votre profil citée' . (count($found) > 1 ? 's' : '') . ' dans l’offre' : 'Aucune compétence de votre profil n’est citée dans l’offre'];
    }
    if ($mp['title'] !== '') {
        $words = match_words($mp['title']);
        if ($words) {
            $inTitle = 0; $inText = 0;
            foreach ($words as $w) { if (match_has($title, $w)) $inTitle++; if (match_has($text, $w)) $inText++; }
            $max = 25; $pts = $inTitle / count($words) >= 0.5 ? 25 : ($inText / count($words) >= 0.5 ? 12 : ($inText ? 6 : 0));
            $parts[] = ['Métier', $pts, $max, $pts >= 25 ? 'Votre métier visé correspond à l’intitulé' : ($pts ? 'Votre métier visé apparaît dans la description' : 'Votre métier visé ne figure pas dans l’offre')];
        }
    }
    if ($mp['category'] !== '') {
        $ok = (string)($o['sector'] ?? '') === $mp['category'];
        $parts[] = ['Domaine', $ok ? 15 : 0, 15, $ok ? 'Domaine que vous avez choisi dans vos alertes' : 'Autre domaine que celui de vos alertes'];
    }
    if ($mp['country'] !== '') {
        $remote = ($o['work_mode'] ?? '') === 'À distance'; $ok = $remote || (string)($o['country'] ?? '') === $mp['country'];
        $parts[] = ['Lieu', $ok ? 10 : 0, 10, $remote ? 'Travail à distance' : ($ok ? 'Dans votre pays' : 'Dans un autre pays')];
    }
    $max = array_sum(array_column($parts, 2)); $pts = array_sum(array_column($parts, 1));
    return ['score' => $max ? (int)round(100 * $pts / $max) : null, 'parts' => $parts, 'found' => $found, 'unused' => array_slice($unused, 0, 8)];
}
/** Pastille de compatibilité (HTML déjà échappé). */
function match_pill($score)
{
    if ($score === null) return '';
    $cls = $score >= 70 ? 's-approved' : ($score >= 40 ? 's-pending' : '');
    return '<span class="pill ' . $cls . '" title="Compatibilité estimée entre votre profil et cette offre">' . (int)$score . ' % compatible</span>';
}
/** Meilleures offres pour ce candidat parmi les dernières publiées (score minimal 40). */
function suggested_offers($userId, $limit = 3)
{
    $mp = match_profile($userId); if (!$mp) return [];
    $rows = q("SELECT id,title,company,country,city,sector,work_mode,contract_type,description,published_at FROM job_offers WHERE status='published' AND (deadline IS NULL OR deadline>=?) AND id NOT IN (SELECT offer_id FROM job_applications WHERE user_id=?) ORDER BY published_at DESC LIMIT 80", [date('Y-m-d'), (int)$userId])->fetchAll();
    $out = [];
    foreach ($rows as $o) { $m = match_offer($mp, $o); if ($m['score'] !== null && $m['score'] >= 40) $out[] = $o + ['match' => $m['score']]; }
    usort($out, function ($a, $b) { return $b['match'] <=> $a['match'] ?: $b['published_at'] <=> $a['published_at']; });
    return array_slice($out, 0, $limit);
}
