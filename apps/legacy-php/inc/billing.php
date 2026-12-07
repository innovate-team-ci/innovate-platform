<?php
/** Rôles, formules, accès après l'essai, organisations vérifiées et paiements. */

const ORG_KINDS = ['entreprise' => 'Entreprise', 'entrepreneur' => 'Entrepreneur', 'ong' => 'ONG ou association', 'partenaire' => 'Partenaire ou institution'];
const ORG_STATUS = ['incomplete' => 'À compléter', 'pending' => 'En vérification', 'verified' => 'Vérifiée', 'rejected' => 'Refusée', 'suspended' => 'Suspendue'];
const PERIODS = ['week' => ['semaine', 'Par semaine', 7], 'month' => ['mois', 'Par mois', 30], 'year' => ['an', 'Par an', 365]];
/* Depuis la v9, Wave est le seul moyen de paiement proposé. Les anciens paiements enregistrés avec un autre moyen restent lisibles. */
const PAY_METHODS = ['wave' => 'Wave'];
const PAY_STATUS = ['pending' => 'À vérifier', 'paid' => 'Validé', 'rejected' => 'Refusé'];
const FREE_MAIL = ['gmail.com', 'googlemail.com', 'yahoo.com', 'yahoo.fr', 'hotmail.com', 'hotmail.fr', 'outlook.com', 'outlook.fr', 'live.com', 'live.fr', 'icloud.com', 'protonmail.com', 'proton.me', 'aol.com', 'mail.com', 'gmx.com'];

/* ---------- Rôles ---------- */
function is_recruiter() { $u = current_user(); return $u && ($u['role'] ?? '') === 'recruiter'; }
function is_candidate() { $u = current_user(); return $u && ($u['role'] ?? 'candidate') === 'candidate'; }
function home_for($u)
{
    if (!$u) return 'connexion.php';
    $r = $u['role'] ?? 'candidate';
    return $r === 'super_admin' ? 'admin/index.php' : ($r === 'recruiter' ? 'recruteur/index.php' : 'app/index.php');
}
/** Réservé aux candidats : un recruteur est renvoyé vers son tableau de bord, un administrateur vers l'administration. */
function require_candidate()
{
    $u = require_login();
    if (($u['role'] ?? '') === 'recruiter') redirect('recruteur/index.php');
    if (($u['role'] ?? '') === 'super_admin') redirect('admin/index.php');
    return $u;
}
function require_recruiter()
{
    $u = require_login();
    if (($u['role'] ?? '') === 'super_admin') redirect('admin/index.php');
    if (($u['role'] ?? '') !== 'recruiter') fail_page(403, 'Espace recruteur', 'Cet espace est réservé aux comptes recruteurs : entreprises, entrepreneurs, ONG et partenaires. Votre compte est un compte candidat.');
    return $u;
}

/* ---------- Argent et formules ---------- */
function money($n, $cur = 'XOF')
{
    return number_format((int)$n, 0, ',', "\xE2\x80\xAF") . ' ' . ($cur === 'XOF' ? 'F CFA' : $cur);
}
function plan_price($plan, $period)
{
    $v = $plan['price_' . $period] ?? null;
    return $v === null || $v === '' ? null : (int)$v;
}
function plan_lines($plan)
{
    return array_values(array_filter(array_map('trim', explode("\n", (string)($plan['features'] ?? '')))));
}
/** Formules actives affichées à un public : 'candidate' ou 'recruiter' (l'essai gratuit est commun). */
function plans_for($audience)
{
    return q("SELECT * FROM plans WHERE is_active=1 AND (audience=? OR audience='all') ORDER BY sort_order, id", [$audience])->fetchAll();
}
function plan_of($code)
{
    return q('SELECT * FROM plans WHERE code=?', [(string)$code])->fetch() ?: null;
}
/** Lien de paiement Wave enregistré par l'administrateur (Wave Business). Seuls les liens https vers wave.com sont acceptés. */
function wave_link()
{
    $v = trim((string)setting('pay_wave_link'));
    return preg_match('#^https://(?:[a-z0-9-]+\.)*wave\.com(?:/[^\s"<>]*)?$#i', $v) ? $v : '';
}
/** Wave est ouvert dès qu'un lien de paiement ou un numéro Wave est renseigné. Sinon la page Abonnement annonce « bientôt ouvert ». */
function pay_methods()
{
    $out = [];
    $n = trim((string)setting('pay_wave'));
    if ($n !== '' || wave_link() !== '') $out['wave'] = ['Wave', $n];
    return $out;
}
function paywall_active() { return inv_paywall_active(); }
function user_access($u) { return inv_access($u); }
/** Depuis la v8, personne n'est bloqué : sans formule payante, on garde la formule gratuite. Conservé pour les anciens appels. */
function has_access($u) { return true; }

const FREE_PLAN_CODES = ['free_trial', 'free_candidate', 'free_recruiter'];
const TIER_PLAN_CODES = ['candidate' => ['free_candidate', 'starter', 'professional'], 'recruiter' => ['free_recruiter', 'business', 'business_plus']];
function is_free_plan($code) { return in_array($code, FREE_PLAN_CODES, true); }
/** Niveau du compte : audience, rank (0 gratuit, 1, 2), source (admin, paid, trial, launch, free). */
function user_tier($u) { return inv_tier($u); }
function tier_plan($audience, $rank)
{
    $codes = TIER_PLAN_CODES[$audience === 'recruiter' ? 'recruiter' : 'candidate'];
    return plan_of($codes[max(0, min(2, (int)$rank))]);
}
function tier_name($u)
{
    $t = inv_tier($u);
    if ($t['source'] === 'admin') return 'Administrateur';
    $p = tier_plan($t['audience'], $t['rank']);
    return $p ? $p['name'] : ['Gratuit', 'Essentiel', 'Premium'][$t['rank']];
}
/** Droits d'un candidat (nombre de CV, lettres, filigrane, Studio…). */
function candidate_ent($u) { $t = inv_tier($u); return inv_entitlements($t['rank'], $t['source'], isset($t['period']) ? $t['period'] : ''); }
/** Droits d'un candidat à partir de son numéro de compte (par exemple pour décider d'une notification). */
function candidate_ent_of($userId)
{
    $row = q('SELECT * FROM users WHERE id=?', [(int)$userId])->fetch();
    if (!$row) return inv_entitlements(0, 'free');
    $t = inv_tier($row);
    return inv_entitlements($t['rank'], $t['source'], isset($t['period']) ? $t['period'] : '');
}
function access_label($u)
{
    $a = inv_access($u); $t = inv_tier($u); $name = tier_name($u);
    if ($t['source'] === 'admin') return 'Administrateur';
    if ($t['source'] === 'paid') return $name . ($a['days'] ? ' · ' . $a['days'] . ' j restants' : '');
    if ($t['source'] === 'trial') return 'Essai ' . $name . ' · ' . $a['days'] . ' j restants';
    if ($t['source'] === 'launch') return $name . ' offert pendant le lancement';
    return 'Formule ' . $name;
}
/** Condition SQL : le compte (alias de la table users) a au moins le niveau demandé. Valeurs écrites en dur : rien d'externe n'y entre. */
function sql_rank_at_least($alias, $audience, $min)
{
    $codes = $audience === 'recruiter' ? ['business' => 1, 'business_plus' => 2] : ['starter' => 1, 'professional' => 2];
    $in = [];
    foreach ($codes as $c => $r) if ($r >= $min) $in[] = "'" . $c . "'";
    $paid = "($alias.subscription_status='active' AND $alias.plan_code IN (" . implode(',', $in) . ") AND ($alias.plan_ends_at IS NULL OR $alias.plan_ends_at=0 OR $alias.plan_ends_at>UNIX_TIMESTAMP()))";
    if ($min >= 2) return $paid;
    return '(' . $paid . ' OR ' . (inv_paywall_active() ? "$alias.trial_ends_at>UNIX_TIMESTAMP()" : '1=1') . ')';
}

/** Prolonge ou ouvre une formule payante. Le temps déjà acheté n'est jamais perdu. */
function activate_plan($userId, $planCode, $period, $paymentId = null)
{
    $u = q('SELECT plan_code,plan_ends_at,subscription_status FROM users WHERE id=?', [(int)$userId])->fetch();
    if (!$u || !isset(PERIODS[$period]) || !plan_of($planCode)) return 0;
    $now = time();
    $base = ($u['plan_code'] === $planCode && $u['subscription_status'] === 'active' && (int)$u['plan_ends_at'] > $now) ? (int)$u['plan_ends_at'] : $now;
    $end = $base + PERIODS[$period][2] * 86400;
    q("UPDATE users SET plan_code=?, subscription_status='active', plan_ends_at=?, plan_period=? WHERE id=?", [$planCode, $end, $period, (int)$userId]);
    q("UPDATE subscriptions SET status='ended' WHERE user_id=? AND status='active'", [(int)$userId]);
    q("INSERT INTO subscriptions (user_id,plan_code,status,started_at,ends_at,created_at,period,payment_id) VALUES (?,?,'active',?,?,?,?,?)", [(int)$userId, $planCode, $now, $end, $now, $period, $paymentId]);
    return $end;
}

/* ---------- Organisations ---------- */
function org_of($userId)
{
    return q('SELECT * FROM organizations WHERE owner_id=?', [(int)$userId])->fetch() ?: null;
}
function org_ensure($u)
{
    $o = org_of($u['id']);
    if ($o) return $o;
    $now = time();
    q("INSERT INTO organizations (owner_id,kind,name,contact_email,status,created_at,updated_at) VALUES (?,'entreprise',?,?,'incomplete',?,?)", [(int)$u['id'], text_cut($u['name'], 180), $u['email'], $now, $now]);
    return org_of($u['id']);
}
function org_verified($u)
{
    $o = org_of($u['id']);
    return $o && $o['status'] === 'verified';
}
function org_docs($orgId)
{
    return q('SELECT * FROM org_documents WHERE org_id=? ORDER BY id', [(int)$orgId])->fetchAll();
}
/** Indices montrés à l'administrateur pour l'aider à décider (la vérification reste humaine). Niveaux : ok, warn, bad. */
function org_signals($o, $owner)
{
    $out = [];
    $mail = strtolower(substr(strrchr((string)$o['contact_email'], '@') ?: '', 1));
    $site = strtolower((string)preg_replace('#^https?://(www\.)?#i', '', (string)$o['website']));
    $site = strtolower(explode('/', $site)[0]);
    if ($mail === '') $out[] = ['bad', 'Aucune adresse e-mail professionnelle.'];
    elseif (in_array($mail, FREE_MAIL, true)) $out[] = ['warn', 'E-mail personnel (' . $mail . ') : demandez une adresse au nom de l’organisation ou un justificatif.'];
    else $out[] = ['ok', 'E-mail professionnel : ' . $mail . '.'];
    if ($site === '') $out[] = ['warn', 'Aucun site web ou page officielle indiqué.'];
    elseif ($mail !== '' && !in_array($mail, FREE_MAIL, true) && $site !== $mail && substr($site, -strlen($mail)) !== $mail) $out[] = ['warn', 'Le domaine de l’e-mail (' . $mail . ') ne correspond pas au site (' . $site . ').'];
    elseif ($site !== '') $out[] = ['ok', 'Site : ' . $site . ($mail === $site ? ', même domaine que l’e-mail.' : '.')];
    if ((string)$o['legal_id'] === '') $out[] = ['warn', 'Aucun numéro d’enregistrement (RCCM, NIF, récépissé…).'];
    else $out[] = ['ok', 'Numéro d’enregistrement indiqué : ' . $o['legal_id'] . '. À contrôler auprès du registre officiel.'];
    $n = count(org_docs($o['id']));
    $out[] = $n ? ['ok', $n . ' justificatif' . ($n > 1 ? 's' : '') . ' joint' . ($n > 1 ? 's' : '') . '.'] : ['bad', 'Aucun justificatif joint.'];
    $same = (int)count_of('SELECT COUNT(*) FROM organizations WHERE id<>? AND LOWER(name)=LOWER(?)', [(int)$o['id'], (string)$o['name']]);
    if ($same) $out[] = ['warn', 'Une autre organisation porte le même nom (' . $same . ').'];
    if ((string)$o['phone'] === '') $out[] = ['warn', 'Aucun téléphone : appelez pour confirmer l’existence de l’organisation.'];
    return $out;
}

/* ---------- Limites d'un recruteur ---------- */
/**
 * Droits d'un recruteur selon sa formule : offres actives, candidatures visibles par offre, mises en relation par mois.
 * null = illimité, 0 = aucun. Les nombres viennent de la table des formules (modifiables dans l'administration).
 */
function recruiter_limits($u)
{
    $t = inv_tier($u); $r = $t['rank'];
    $plan = tier_plan('recruiter', $r);
    $def = [0 => [1, 0, 5], 1 => [5, 5, null], 2 => [null, 25, null]][$r];
    $pick = function ($key, $i) use ($plan, $def) { return $plan && array_key_exists($key, $plan) ? ($plan[$key] === null ? null : (int)$plan[$key]) : $def[$i]; };
    return ['offers' => $pick('max_offers', 0), 'contacts' => $pick('max_contacts', 1), 'visible' => $pick('max_visible_apps', 2),
        'plan' => $plan, 'rank' => $r, 'state' => $t['source'], 'pipeline' => $r >= 1, 'favs' => $r >= 1, 'stats' => $r, 'featured' => $r >= 2];
}
function offers_in_use($u)
{
    return count_of("SELECT COUNT(*) FROM job_offers WHERE employer_id=? AND status IN ('published','pending')", [(int)$u['id']]);
}
function contacts_in_use($u)
{
    return count_of('SELECT COUNT(*) FROM contact_requests WHERE user_id=? AND created_at>?', [(int)$u['id'], time() - 30 * 86400]);
}
function limit_text($limit) { return $limit === null ? 'illimité' : (string)(int)$limit; }

/* ---------- Statuts partagés ---------- */
function org_pill($status) { return status_pill($status, ORG_STATUS); }
