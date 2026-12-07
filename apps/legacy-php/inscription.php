<?php
require __DIR__ . '/inc/boot.php';
need_db();
$error = ''; $name = ''; $email = ''; $code = null;
$rec = (is_post() ? post('type', 10) : get('type', 10)) === 'recruteur';
if (current_user() && !is_post()) redirect(home_for(current_user()));
$o = ['kind' => 'entreprise', 'org' => '', 'country' => '', 'phone' => ''];
$countries = ['Côte d’Ivoire', 'Sénégal', 'Mali', 'Burkina Faso', 'Bénin', 'Togo', 'Cameroun', 'Guinée', 'Niger', 'Gabon', 'Congo', 'RD Congo', 'Maroc', 'Tunisie', 'France', 'Autre'];
if (is_post()) {
    check_post();
    $name = post('name', 80); $email = post('email', 190);
    foreach (['kind' => 16, 'org' => 180, 'country' => 100, 'phone' => 40] as $k => $max) $o[$k] = post($k, $max);
    $o['kind'] = pick($o['kind'], array_keys(ORG_KINDS), 'entreprise');
    if ($rec && ($o['org'] === '' || $o['country'] === '' || strlen(preg_replace('/\D/', '', $o['phone'])) < 8)) $error = 'Indiquez le nom de l’organisation, le pays et un numéro de téléphone valide.';
    else {
        try {
            $r = inv_route_register(db(), cfg(), (object)['name' => $name, 'email' => $email, 'password' => is_string($_POST['password'] ?? null) ? $_POST['password'] : '', 'accept' => !empty($_POST['accept']), 'account' => $rec ? 'recruiter' : 'candidate']);
            $code = $r['recoveryCode'];
            if ($rec) {
                $now = time();
                q("INSERT INTO organizations (owner_id,kind,name,country,phone,contact_email,status,created_at,updated_at) VALUES (?,?,?,?,?,?,'incomplete',?,?)", [$r['user']['id'], $o['kind'], $o['org'], $o['country'], $o['phone'], $email, $now, $now]);
                notify($r['user']['id'], 'Bienvenue sur Innovate', 'Complétez la fiche de votre organisation : elle doit être vérifiée avant de publier une offre.', 'info', 'recruteur/organisation.php');
            } else notify($r['user']['id'], 'Bienvenue sur Innovate', 'Commencez par compléter votre profil, puis créez votre CV.', 'info', 'app/profil.php');
        } catch (InvError $e) { $error = error_message($e); }
    }
}
page_start($rec ? 'Compte recruteur' : 'Créer un compte', ['noindex' => true, 'cta' => false, 'desc' => 'Créez votre compte Innovate : candidat ou recruteur.']);
$trial = (int)setting('trial_days', '7');
?>
<section class="wrap auth-grid">
  <div class="panel">
<?php if ($code): ?>
  <h1>Compte créé</h1>
  <p>Notez ce <b>code de récupération</b>. C’est lui qui permet de changer un mot de passe oublié. Il ne sera plus affiché.</p>
  <div class="code-box" id="code"><?= e($code) ?></div>
  <div class="row"><button type="button" class="btn btn-ghost" data-copy="#code">Copier le code</button><a class="btn btn-primary" href="<?= $rec ? 'recruteur/organisation.php' : 'app/index.php' ?>"><?= $rec ? 'J’ai noté mon code, compléter ma fiche' : 'J’ai noté mon code, continuer' ?></a></div>
<?php else: ?>
  <div class="seg" role="tablist" aria-label="Type de compte"><a role="tab" href="inscription.php" aria-selected="<?= $rec ? 'false' : 'true' ?>"><?= icon('user') ?>Je cherche un emploi</a><a role="tab" href="inscription.php?type=recruteur" aria-selected="<?= $rec ? 'true' : 'false' ?>"><?= icon('building-2') ?>Je recrute</a></div>
  <h1><?= $rec ? 'Compte recruteur' : 'Créer un compte' ?></h1><p class="muted">Gratuit à vie, avec <?= $trial ?> jours d’essai des fonctions avancées. Aucune carte bancaire demandée.</p>
  <?= alert($error) ?>
  <form method="post"><?= csrf_field() ?><input type="hidden" name="type" value="<?= $rec ? 'recruteur' : 'candidat' ?>">
    <?php if ($rec): ?>
    <div class="form-grid">
      <?= select('Vous êtes *', 'kind', ORG_KINDS, $o['kind']) ?><?= field('Nom de l’organisation *', 'org', $o['org'], 'required maxlength="180" autocomplete="organization"') ?>
      <?= select('Pays *', 'country', array_combine($countries, $countries), $o['country'], 'required', 'Choisir…') ?><?= field('Téléphone *', 'phone', $o['phone'], 'type="tel" required maxlength="40" autocomplete="tel"', 'Nous pouvons vous appeler pour confirmer.') ?>
    </div>
    <?php endif; ?>
    <?= field($rec ? 'Votre nom et prénom(s)' : 'Nom et prénom(s)', 'name', $name, 'required maxlength="80" autocomplete="name"') ?>
    <?= field($rec ? 'E-mail professionnel' : 'Adresse e-mail', 'email', $email, 'type="email" required maxlength="190" autocomplete="username"', $rec ? 'Utilisez l’adresse de votre organisation si vous en avez une.' : '') ?>
    <?= field('Mot de passe', 'password', '', 'type="password" required minlength="8" maxlength="72" autocomplete="new-password"', '8 caractères minimum, difficile à deviner.') ?>
    <label class="check"><input type="checkbox" name="accept" value="1" required><span>J’accepte les <a href="conditions.php" target="_blank">conditions d’utilisation</a> et la <a href="confidentialite.php" target="_blank">politique de confidentialité</a>.</span></label>
    <button class="btn btn-primary btn-lg btn-block"><?= $rec ? 'Créer mon compte recruteur' : 'Créer mon compte' ?></button>
  </form>
  <p class="center small" style="margin-top:14px">Déjà inscrit ? <a href="connexion.php">Se connecter</a></p>
<?php endif; ?>
</div>
  <aside class="auth-aside">
<?php if ($rec): ?>
    <h2>Recruter avec confiance</h2>
    <ul class="ticks"><li><?= icon('circle-check') ?>1 offre et vos premières candidatures gratuites</li><li><?= icon('circle-check') ?><?= $trial ?> jours d’essai de la formule Entreprise, sans carte bancaire</li><li><?= icon('circle-check') ?>Organisation vérifiée par l’équipe Innovate</li><li><?= icon('circle-check') ?>Offres, candidatures et demandes dans un seul tableau de bord</li><li><?= icon('circle-check') ?>Accès au catalogue de talents</li></ul>
    <p class="note">Pour protéger les candidats, chaque organisation est vérifiée avant de publier une offre : entreprises, entrepreneurs, ONG et partenaires.</p>
<?php else: ?>
    <h2>Ce que vous obtenez</h2>
    <ul class="ticks"><li><?= icon('circle-check') ?>Gratuit à vie pour postuler et créer un CV en PDF</li><li><?= icon('circle-check') ?><?= $trial ?> jours d’essai de la formule Essentiel, sans carte bancaire</li><li><?= icon('circle-check') ?>Des lettres de motivation à partir de brouillons</li><li><?= icon('circle-check') ?>Le suivi de vos candidatures</li></ul>
    <p class="note">Votre code de récupération vous sera montré une seule fois après l’inscription : gardez-le, il remplace l’e-mail pour retrouver un mot de passe.</p>
<?php endif; ?>
  </aside>
</section>
<?php page_end();
