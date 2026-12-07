<?php
/** Page « Abonnement » commune aux candidats et aux recruteurs : formules, prix par semaine, mois ou an, paiement à valider. */

/** Réduction affichée de l'année par rapport à 12 mois (arrondie), ou 0. */
function year_saving($plan)
{
    $m = plan_price($plan, 'month'); $y = plan_price($plan, 'year');
    return $m && $y && $y < $m * 12 ? (int)round((1 - $y / ($m * 12)) * 100) : 0;
}
/** Carte d'une formule pour une période donnée. $cta = HTML du bouton. */
function plan_card($p, $period, $cta, $current = false)
{
    $price = plan_price($p, $period);
    $h = '<article class="plan' . ($p['highlight'] ? ' featured' : '') . ($current ? ' current' : '') . '">' . ($p['highlight'] ? '<span class="plan-tag">Le plus choisi</span>' : '') . '<h3>' . e($p['name']) . '</h3>';
    $free = is_free_plan($p['code']);
    if ($free) $h .= '<p class="plan-price">Gratuit</p><p class="plan-sub">À vie, sans carte bancaire</p>';
    elseif ($price === null || $price === 0) $h .= '<p class="plan-price">Bientôt</p><p class="plan-sub">Prix annoncé prochainement</p>';
    else {
        $h .= '<p class="plan-price">' . e(money($price, $p['currency'])) . '<small> / ' . e(PERIODS[$period][0]) . '</small></p>';
        $sv = $period === 'year' ? year_saving($p) : 0;
        $h .= '<p class="plan-sub">' . ($sv ? 'Environ ' . $sv . ' % moins cher que 12 mois' : ($period === 'week' ? 'Sans engagement, à la semaine' : ($period === 'month' ? 'Sans engagement, au mois' : 'Payé une fois par an'))) . '</p>';
    }
    $h .= '<ul class="ticks plan-list">';
    foreach (plan_lines($p) as $l) $h .= '<li>' . icon('circle-check') . e($l) . '</li>';
    $h .= '</ul>';
    if (!$free && ($p['audience'] ?? 'candidate') !== 'recruiter' && isset(PERIODS[$period])) {
        $h .= '<div class="plan-perks"><p class="plan-perks-title">' . e(PERIODS[$period][1]) . ' : ce que vous gagnez en plus</p><ul>';
        foreach (period_perks($period) as $l) $h .= '<li>' . e($l) . '</li>';
        $h .= '</ul></div>';
    }
    return $h . $cta . '</article>';
}
function period_tabs($base, $period, $extra = '')
{
    $h = '<div class="seg period" role="tablist" aria-label="Période de facturation">';
    foreach (PERIODS as $k => $pp) $h .= '<a role="tab" href="' . e($base . '?periode=' . $k . $extra) . '" aria-selected="' . ($k === $period ? 'true' : 'false') . '">' . e($pp[1]) . '</a>';
    return $h . '</div>';
}

/** Affiche la page complète. $audience : candidate | recruiter. */
function render_billing($u, $audience, $active)
{
    $self = $audience === 'recruiter' ? 'recruteur/abonnement.php' : 'app/abonnement.php';
    $period = pick(get('periode', 6), array_keys(PERIODS), 'month');
    $acc = user_access($u); $plans = plans_for($audience);
    $paid = array_values(array_filter($plans, function ($p) { return !is_free_plan($p['code']); }));
    $methods = pay_methods(); $error = ''; $done = null;
    $chosen = null;
    foreach ($paid as $p) if ($p['code'] === get('plan', 40)) $chosen = $p;

    if (is_post()) {
        check_post();
        $code = post('plan', 40); $per = pick(post('periode', 6), array_keys(PERIODS), 'month'); $method = 'wave';
        $plan = null; foreach ($paid as $p) if ($p['code'] === $code) $plan = $p;
        $amount = $plan ? plan_price($plan, $per) : null;
        $phone = post('payer_phone', 40); $ref = post('reference', 60);
        if (!$plan || !$amount) $error = 'Cette formule n’est pas disponible pour cette période.';
        elseif (!isset($methods[$method])) $error = 'Le paiement Wave n’est pas encore ouvert.';
        elseif ($ref === '' || strlen($ref) < 4) $error = 'Indiquez la référence (identifiant) de la transaction Wave, visible dans le reçu ou l’historique de l’application.';
        elseif (strlen(preg_replace('/\D/', '', $phone)) < 8) $error = 'Indiquez le numéro Wave qui a effectué le paiement.';
        elseif (count_of("SELECT COUNT(*) FROM payments WHERE user_id=? AND status='pending'", [(int)$u['id']]) >= 3) $error = 'Vous avez déjà plusieurs paiements en attente de vérification. Patientez un instant.';
        elseif (!allow_rate('pay|' . $u['id'], 6, 86400)) $error = 'Trop de demandes aujourd’hui. Réessayez demain.';
        else {
            q("INSERT INTO payments (user_id,amount,currency,provider,reference,status,paid_at,created_at,plan_code,period,payer_phone) VALUES (?,?,?,?,?,'pending',NULL,?,?,?,?)",
                [(int)$u['id'], $amount, $plan['currency'], $method, $ref, time(), $plan['code'], $per, $phone]);
            notify_admins('Paiement à vérifier', $u['name'] . ' · ' . $plan['name'] . ' · ' . money($amount, $plan['currency']), 'admin/paiements.php');
            notify($u['id'], 'Paiement reçu', 'Nous vérifions votre paiement de ' . money($amount, $plan['currency']) . '. Votre formule s’active dès la validation.', 'info', $self);
            redirect($self . '?m=pay');
        }
        $chosen = $plan; $period = $per;
    }
    app_start('Abonnement', $active);
    if (get('m', 4) === 'pay') echo '<div class="alert ok" role="status">' . icon('circle-check') . '<span><b>Paiement enregistré.</b> L’équipe le vérifie (généralement sous 24 h) puis active votre formule. Vous recevrez une notification.</span></div>';
    echo alert($error);
    // État actuel
    $t = inv_tier($u); $src = $t['source'];
    echo '<div class="panel status-card"><div class="row between"><div><p class="eyebrow">Votre formule</p><h2>' . e(access_label($u)) . '</h2>';
    if ($src === 'paid' && $acc['ends']) echo '<p class="muted">Valable jusqu’au ' . e(fmt_date($acc['ends'])) . '. Un nouveau paiement prolonge la durée, rien n’est perdu.</p>';
    elseif ($src === 'trial') echo '<p class="muted">Essai gratuit de 7 jours, jusqu’au ' . e(fmt_date($acc['ends'])) . ' : 2 CV, 6 modèles, 2 lettres, PDF et texte. Word, Studio et dictée font partie des formules payantes. À la fin, vous gardez la formule Gratuit : vos CV, lettres et candidatures sont conservés.</p>';
    elseif ($src === 'launch') echo '<p class="muted">Pendant le lancement, toutes les fonctions du niveau intermédiaire sont offertes. Vous serez prévenu(e) avant tout changement.</p>';
    elseif ($src === 'admin') echo '<p class="muted">Compte administrateur : toutes les fonctions sont ouvertes.</p>';
    else echo '<p class="muted">Vous utilisez la formule Gratuit, sans limite de durée. Passez à une formule payante quand vous voulez gagner du temps et mettre plus de chances de votre côté.</p>';
    $pill = $src === 'paid' ? '<span class="pill s-paid">Active</span>' : ($src === 'trial' ? '<span class="pill s-pending">Essai</span>' : ($src === 'launch' ? '<span class="pill s-paid">Lancement</span>' : '<span class="pill">Gratuit</span>'));
    echo '</div>' . $pill . '</div></div>';
    if (!$paid) { echo empty_state('credit-card', 'Formules bientôt disponibles', 'L’équipe Innovate prépare les formules. Vous serez prévenu(e) ici.'); page_end(); return; }
    if (!$methods) echo '<div class="alert info" role="status">' . icon('info') . '<span><b>Paiement Wave bientôt ouvert.</b> Wave sera le seul moyen de paiement. Vous pouvez déjà comparer les formules ci-dessous ; votre formule actuelle n’est pas affectée et rien ne vous est demandé.</span></div>';

    if ($chosen && $methods && plan_price($chosen, $period)) {
        $price = plan_price($chosen, $period);
        $link = wave_link(); $num = trim((string)setting('pay_wave'));
        echo '<section class="panel checkout" id="paiement"><h2>' . icon('wallet') . 'Payer avec Wave : ' . e($chosen['name']) . ' · ' . e(PERIODS[$period][1]) . '</h2>'
            . '<p class="big-amount">' . e(money($price, $chosen['currency'])) . '</p>'
            . '<ol class="pay-steps"><li>' . ($link ? 'Appuyez sur « Payer avec Wave » et réglez exactement ce montant.' : 'Envoyez exactement ce montant par Wave au numéro ci-dessous' . (setting('pay_name') !== '' ? ' (au nom de <b>' . e(setting('pay_name')) . '</b>)' : '') . '.') . '</li>'
            . '<li>Notez la <b>référence de la transaction</b> affichée par Wave (reçu ou historique).</li><li>Revenez ici, remplissez le formulaire : l’équipe vérifie puis active votre formule.</li></ol>';
        if ($link) echo '<p><a class="btn btn-primary btn-lg" href="' . e($link) . '" target="_blank" rel="noopener noreferrer">' . icon('external-link') . 'Payer avec Wave</a></p>';
        if ($num !== '') echo '<div class="pay-list"><div class="pay-item"><b>Wave</b><span>' . e($num) . '</span></div></div>';
        echo (setting('pay_note') !== '' ? '<p class="muted small">' . e(setting('pay_note')) . '</p>' : '')
            . '<form method="post" action="' . e(url($self . '?plan=' . $chosen['code'] . '&periode=' . $period)) . '#paiement">' . csrf_field()
            . '<input type="hidden" name="plan" value="' . e($chosen['code']) . '"><input type="hidden" name="periode" value="' . e($period) . '"><div class="form-grid">'
            . field('Numéro Wave qui a payé *', 'payer_phone', post('payer_phone', 40), 'type="tel" required maxlength="40" autocomplete="tel"')
            . field('Référence de la transaction *', 'reference', post('reference', 60), 'required maxlength="60" autocomplete="off"', 'Exemple : T_AB12CDE3F4G') . '</div>'
            . '<div class="row"><button class="btn btn-primary btn-lg">' . icon('send') . 'J’ai payé : envoyer pour vérification</button><a class="btn btn-ghost" href="' . e(url($self . '?periode=' . $period)) . '">Changer de formule</a></div>'
            . '<p class="small muted">Ne partagez jamais votre code secret Wave. Innovate ne vous le demandera jamais. Aucun débit automatique : vous payez seulement quand vous le décidez.</p></form></section>';
        page_end(); return;
    }

    echo '<h2 class="sub-title">Choisir une formule</h2>' . period_tabs(url($self), $period);
    echo '<div class="plans plans-' . count($paid) . '">';
    foreach ($paid as $p) {
        $price = plan_price($p, $period); $isCur = $acc['state'] === 'paid' && $acc['plan'] === $p['code'];
        $cta = $price && $methods ? '<a class="btn ' . ($p['highlight'] ? 'btn-primary' : 'btn-ghost') . ' btn-block" href="' . e(url($self . '?plan=' . $p['code'] . '&periode=' . $period . '#paiement')) . '">' . ($isCur ? 'Prolonger' : 'Choisir') . '</a>'
            : '<span class="btn btn-ghost btn-block" aria-disabled="true">' . ($price ? 'Paiement Wave bientôt ouvert' : 'Bientôt') . '</span>';
        echo plan_card($p, $period, $cta, $isCur);
    }
    echo '</div>' . render_comparison($audience);
    // Historique
    $rows = q('SELECT * FROM payments WHERE user_id=? ORDER BY id DESC LIMIT 10', [(int)$u['id']])->fetchAll();
    if ($rows) {
        echo '<div class="panel table-wrap"><h2>' . icon('clock') . 'Mes paiements</h2><table><thead><tr><th>Date</th><th>Formule</th><th>Montant</th><th>Statut</th></tr></thead><tbody>';
        foreach ($rows as $r) { $pl = plan_of($r['plan_code']); echo '<tr><td>' . e(fmt_date($r['created_at'])) . '</td><td>' . e($pl ? $pl['name'] : $r['plan_code']) . ' · ' . e(isset(PERIODS[$r['period']]) ? PERIODS[$r['period']][0] : '') . '</td><td>' . e(money($r['amount'], $r['currency'])) . '</td><td>' . status_pill($r['status'], PAY_STATUS) . ($r['admin_note'] ? '<div class="small muted">' . e($r['admin_note']) . '</div>' : '') . '</td></tr>'; }
        echo '</tbody></table></div>';
    }
    page_end();
}


/* ---------- Tableau comparatif ---------- */
function cmp_val($v)
{
    if ($v === true) return '<span class="cmp-yes" aria-label="Inclus">' . icon('circle-check') . '</span>';
    if ($v === false || $v === null) return '<span class="cmp-no" aria-label="Non inclus">—</span>';
    return e((string)$v);
}
/** Lignes du tableau : [libellé, [gratuit, milieu, haut]]. Les nombres des recruteurs viennent des formules enregistrées. */
function comparison_rows($audience)
{
    if ($audience === 'recruiter') {
        $L = [recruiter_plan_limits('free_recruiter'), recruiter_plan_limits('business'), recruiter_plan_limits('business_plus')];
        $n = function ($v, $zero = 'Aucune') { return $v === null ? 'Illimitées' : ((int)$v === 0 ? $zero : (string)(int)$v); };
        return [
            ['Offres actives en même temps', array_map(function ($l) { return $l[0] === null ? 'Illimité' : (string)$l[0]; }, $L)],
            ['Candidatures visibles par offre', array_map(function ($l) { return $l[2] === null ? 'Toutes' : 'Les ' . (int)$l[2] . ' premières'; }, $L)],
            ['Notification à chaque candidature', [true, true, true]],
            ['Statuts : présélectionné, entretien, retenu', [false, true, true]],
            ['Favoris pour retrouver vos candidats', [false, true, true]],
            ['Mises en relation avec des talents / mois', array_map(function ($l) use ($n) { return $n($l[1], '—'); }, $L)],
            ['Statistiques', ['Aucune', 'De base : vues et candidatures', 'Détaillées par offre']],
            ['Offres mises en avant en tête de liste', [false, false, true]],
            ['Badge « Organisation vérifiée »', [true, true, true]],
        ];
    }
    return [
        ['CV enregistrés', ['1', '5', 'Illimités']],
        ['Modèles de CV', ['3', '11', '20']],
        ['Lettres de motivation', ['1 par mois', '5 par mois', 'Illimitées']],
        ['Téléchargement PDF', ['Avec filigrane discret', 'Sans filigrane', 'Sans filigrane']],
        ['Word mis en forme, texte, page web, image', [false, true, true]],
        ['Toutes les offres', [true, true, true]],
        ['Suivi des candidatures', ['5 dernières', 'Complet', 'Complet']],
        ['Alertes de nouvelles offres', [false, true, true]],
        ['Correspondance profil / offre (en %)', [false, 'Oui', 'Oui, avec le détail']],
        ['Notification à chaque changement de statut', [false, true, true]],
        ['Profil dans le catalogue des talents', ['Standard', 'Standard', 'Mis en avant, badge Premium']],
        ['Studio : portfolio, cartes, affiches, logos', [false, 'Aperçu verrouillé', true]],
        ['Dictée vocale : 3 versions de votre lettre', [false, false, true]],
        ['Analyse de CV, adaptation à une offre, entretien', [false, false, true]],
        ['Mise en avant de 7 jours, statistiques de visibilité', [false, false, true]],
    ];
}
/** Avantages propres à la durée payée (semaine, mois, an), pour les candidats. */
function period_perks($period)
{
    return [
        'week' => ['Idéal pour une candidature urgente', 'Jusqu’à 10 téléchargements pendant la semaine', 'Toutes les fonctions de la formule'],
        'month' => ['Téléchargements illimités', 'Toutes les fonctions de la formule', 'Sans engagement'],
        'year' => ['Téléchargements illimités', 'Sauvegarde ZIP complète de tout votre espace', 'Environ 2 mois offerts par rapport à 12 mois'],
    ][$period];
}
/** [offres, contacts, visibles] d'une formule recruteur, lus dans la table des formules. */
function recruiter_plan_limits($code)
{
    $p = plan_of($code); $d = ['free_recruiter' => [1, 0, 5], 'business' => [5, 5, null], 'business_plus' => [null, 25, null]][$code];
    if (!$p) return $d;
    $g = function ($k, $i) use ($p, $d) { return array_key_exists($k, $p) ? ($p[$k] === null ? null : (int)$p[$k]) : $d[$i]; };
    return [$g('max_offers', 0), $g('max_contacts', 1), $g('max_visible_apps', 2)];
}
function render_comparison($audience)
{
    $codes = TIER_PLAN_CODES[$audience === 'recruiter' ? 'recruiter' : 'candidate'];
    $names = [];
    foreach ($codes as $i => $c) { $p = plan_of($c); $names[$i] = $p ? $p['name'] : ['Gratuit', 'Essentiel', 'Premium'][$i]; }
    $h = '<section class="compare-wrap" aria-labelledby="cmp-title"><h2 class="sub-title" id="cmp-title">' . icon('list-checks') . 'Comparer les formules</h2><div class="compare-scroll"><table class="compare"><thead><tr><th scope="col">Fonction</th>';
    foreach ($names as $n) $h .= '<th scope="col">' . e($n) . '</th>';
    $h .= '</tr></thead><tbody>';
    foreach (comparison_rows($audience) as $row) {
        $h .= '<tr><th scope="row">' . e($row[0]) . '</th>';
        foreach ($row[1] as $i => $v) $h .= '<td data-label="' . e($names[$i]) . '">' . cmp_val($v) . '</td>';
        $h .= '</tr>';
    }
    return $h . '</tbody></table></div><p class="small muted">Le palier Gratuit n’a pas de durée : vos documents et candidatures ne sont jamais supprimés si vous changez de formule.</p></section>';
}
