<?php
require __DIR__ . '/inc/boot.php';

// Anciens liens « index.php?login=1 ».
if (isset($_GET['login'])) redirect('connexion.php');
if (($_GET['tab'] ?? '') === 'subscription') redirect('tarifs.php');

$user = current_user();
$users = $offers = $countries = 0; $latestOffers = []; $latestNews = [];
if (db()) {
    $users = count_of("SELECT COUNT(*) FROM users WHERE role='candidate' AND account_status='active'");
    $offers = count_of("SELECT COUNT(*) FROM job_offers WHERE status='published'");
    $countries = count_of("SELECT COUNT(DISTINCT country) FROM job_offers WHERE status='published'");
    $latestOffers = q("SELECT id,title,company,country,city,contract_type FROM job_offers WHERE status='published' ORDER BY published_at DESC LIMIT 3")->fetchAll();
    $latestNews = q("SELECT id,title,excerpt,published_at FROM news_posts WHERE status='published' ORDER BY published_at DESC LIMIT 3")->fetchAll();
}
// Les compteurs n'affichent que des chiffres réels ; tant qu'ils sont faibles, un atout vérifiable les remplace.
$fmt = function ($n) { return number_format($n, 0, ',', ' '); };
$trial = (int)setting('trial_days', '7');
$stats = [
    $users >= 100 ? ['users', $fmt($users), 'Utilisateurs'] : ['users', 'Gratuit', 'pour postuler, à vie'],
    $offers >= 20 ? ['briefcase', $fmt($offers), 'Offres d’emploi'] : ['briefcase', 'CV & lettres', 'en PDF et Word'],
    $countries >= 5 ? ['globe', $fmt($countries) . ' pays', 'Opportunités'] : ['globe', 'Afrique', '& international'],
    ['shield-check', 'Données privées', 'vous décidez'],
];
$start = $user ? home_for($user) : 'inscription.php';

$root = site_root_url();
$jsonld = $root === '' ? null : ['@context' => 'https://schema.org', '@type' => 'Organization', 'name' => 'Innovate', 'url' => $root, 'logo' => $root . 'assets/img/innovate-logo-512.png',
    'description' => 'CV, lettres de motivation, offres d’emploi et suivi des candidatures pour les talents d’Afrique.'];
page_start('', ['active' => 'accueil', 'body' => 'home', 'jsonld' => $jsonld]);
?>
<section class="hero">
  <div class="wrap hero-grid">
    <div class="hero-art" aria-hidden="true">
      <picture>
        <source media="(max-width: 760px)" srcset="<?= asset('img/hero-mobile.webp') ?>">
        <img src="<?= asset('img/hero-desktop.webp') ?>" alt="" width="1090" height="624" fetchpriority="high">
      </picture>
    </div>
    <div class="hero-text">
      <p class="chip"><?= icon('globe') ?><span>Plateforme carrière <i>•</i> Afrique &amp; International</span></p>
      <h1>Préparez votre avenir <br>professionnel avec <br><em>Innovate.</em></h1>
      <p class="lead">Créez un profil complet, générez des CV et lettres de motivation<span class="d-only"> professionnels</span>, suivez vos candidatures et découvrez des opportunités d’emploi en Afrique et à l’international.</p>
    </div>
    <div class="hero-cta">
      <a class="btn btn-primary btn-lg" href="<?= url($start) ?>"><?= $user ? 'Ouvrir mon espace' : 'Commencer gratuitement – ' . $trial . ' jours' ?><?= icon('arrow-right') ?></a>
      <a class="btn btn-outline btn-lg" href="<?= url($user ? 'offres.php' : 'connexion.php') ?>"><?= $user ? 'Voir les offres' : 'J’ai déjà un compte' ?></a>
    </div>
    <ul class="assets-row">
      <li><span class="ico c-cyan"><?= icon('shield-check') ?></span><span><b>Sécurisé</b><small>Vos données protégées</small></span></li>
      <li><span class="ico c-cyan"><?= icon('zap') ?></span><span><b>Simple</b><small>Prise en main rapide</small></span></li>
      <li><span class="ico c-cyan"><?= icon('monitor-smartphone') ?></span><span><b>Accessible</b><small>Web • Mobile • Desktop</small></span></li>
    </ul>
  </div>
</section>

<section class="wrap">
  <ul class="stats-bar">
    <?php foreach ($stats as $s): ?><li><?= icon($s[0]) ?><span><b><?= e($s[1]) ?></b><small><?= e($s[2]) ?></small></span></li><?php endforeach; ?>
  </ul>
</section>

<section class="wrap tools">
  <p class="chip chip-center">UN SEUL ESPACE, TOUTE VOTRE CARRIÈRE</p>
  <h2>Des outils conçus pour chaque étape</h2>
  <p class="sub">Organisez, préparez et développez votre parcours professionnel en toute simplicité.</p>
  <div class="tool-grid">
    <?php foreach ([
        ['purple', 'file-text', 'Créateur de CV', 'Des CV modernes et professionnels, adaptés à votre profil.', 'inscription.php'],
        ['cyan', 'mail', 'Lettres de motivation', 'Rédigez des lettres claires et percutantes selon le poste visé.', 'app/lettres.php'],
        ['green', 'briefcase', 'Opportunités d’emploi', 'Explorez des annonces ciblées par pays, secteur et contrat.', 'offres.php'],
        ['blue', 'chart-column', 'Suivi de candidatures', 'Gardez la maîtrise de vos candidatures et de leurs statuts.', 'app/candidatures.php'],
    ] as $t): ?>
    <a class="tool t-<?= $t[0] ?>" href="<?= url($t[4]) ?>">
      <span class="tool-ico"><?= icon($t[1]) ?></span>
      <span class="tool-body"><b><?= e($t[2]) ?></b><span><?= e($t[3]) ?></span><em>Découvrir <?= icon('arrow-right') ?></em></span>
      <span class="tool-go" aria-hidden="true"><?= icon('chevron-right') ?></span>
    </a>
    <?php endforeach; ?>
  </div>
</section>

<section class="wrap">
  <div class="banner">
    <picture class="banner-laptop">
      <source media="(max-width: 760px)" srcset="<?= asset('img/banner-laptop.webp') ?>">
      <img src="<?= asset('img/banner-laptop-wide.webp') ?>" alt="" width="757" height="196" loading="lazy">
    </picture>
    <div class="banner-text">
      <p class="eyebrow">PENSÉ POUR LES TALENTS AFRICAINS</p>
      <h2>Des parcours au-delà des frontières</h2>
      <p>Une plateforme fiable et évolutive pour connecter les talents africains aux opportunités locales et internationales.</p>
    </div>
    <img class="banner-globe" src="<?= asset('img/banner-globe.webp') ?>" alt="" width="204" height="192" loading="lazy">
    <a class="btn btn-outline" href="<?= url('marches.php') ?>">Explorer les marchés <?= icon('arrow-right') ?></a>
  </div>
</section>

<?php if ($latestOffers): ?>
<section class="wrap block">
  <div class="block-head"><h2>Dernières opportunités</h2><a href="<?= url('offres.php') ?>">Tout voir <?= icon('arrow-right') ?></a></div>
  <div class="cards-3"><?php foreach ($latestOffers as $o): ?>
    <a class="card link" href="<?= url('offres.php?id=' . (int)$o['id']) ?>"><span class="pill"><?= e($o['contract_type'] ?: 'Offre') ?></span><h3><?= e($o['title']) ?></h3><p><?= e($o['company']) ?></p><p class="meta"><?= icon('map-pin') ?><?= e(trim($o['city'] . ', ' . $o['country'], ', ')) ?></p></a>
  <?php endforeach; ?></div>
</section>
<?php endif; ?>

<?php if ($latestNews): ?>
<section class="wrap block">
  <div class="block-head"><h2>Actualités</h2><a href="<?= url('actualites.php') ?>">Tout lire <?= icon('arrow-right') ?></a></div>
  <div class="cards-3"><?php foreach ($latestNews as $n): ?>
    <a class="card link" href="<?= url('actualites.php?id=' . (int)$n['id']) ?>"><p class="meta"><?= icon('calendar') ?><?= fmt_date($n['published_at']) ?></p><h3><?= e($n['title']) ?></h3><p><?= e($n['excerpt']) ?></p></a>
  <?php endforeach; ?></div>
</section>
<?php endif; ?>

<section class="wrap block">
  <div class="recruit">
    <span class="ico c-purple"><?= icon('users') ?></span>
    <div><h2>Vous recrutez ?</h2><p>Parcourez les profils publiés par domaine, sélectionnez ceux qui vous intéressent : notre équipe organise la mise en relation.</p></div>
    <div class="recruit-actions"><a class="btn btn-primary" href="<?= url('talents.php') ?>">Voir les talents</a><a class="btn btn-outline" href="<?= url('publier-offre.php') ?>">Publier une offre</a></div>
  </div>
</section>
<section class="wrap block">
  <div class="section-title"><h2>Questions fréquentes</h2><p>Les réponses courtes aux questions qu’on nous pose le plus.</p></div>
  <div class="faq-list narrow" style="margin-inline:auto">
    <?= faq_item('Est-ce gratuit ?', '<p>Oui : voir les offres, postuler, créer un CV avec 3 modèles et écrire 1 lettre par mois est gratuit, pour toujours. Les formules payantes ajoutent plus de CV et de modèles, le Word mis en forme, les alertes, le Studio et la dictée vocale. Un essai de ' . $trial . ' jours (plus restreint que les formules payantes) est offert à l’inscription, sans carte bancaire. <a href="tarifs.php">Voir les tarifs</a>.</p>') ?>
    <?= faq_item('Dois-je créer un compte ?', '<p>Oui, pour créer votre CV et vos lettres : vos documents sont enregistrés et vous les retrouvez sur tous vos appareils. Créer un compte est gratuit.</p>') ?>
    <?= faq_item('Je recrute : comment publier une offre ?', '<p>Créez un compte recruteur. Nous vérifions que votre entreprise, entreprise individuelle, ONG ou organisation partenaire existe vraiment, puis vous publiez depuis votre tableau de bord.</p>') ?>
    <?= faq_item('Mes coordonnées sont-elles visibles ?', '<p>Non. Votre profil n’apparaît dans le catalogue que si vous le publiez, après validation par l’équipe, et vos coordonnées restent cachées.</p>') ?>
    <?= faq_item('Comment un recruteur contacte-t-il un candidat ?', '<p>Il choisit des profils et envoie une seule demande : l’équipe Innovate organise la mise en relation. Si des frais s’appliquent, ils sont annoncés et acceptés avant tout transfert de contact.</p>') ?>
  </div>
  <p class="center" style="margin-top:16px"><a class="btn btn-ghost" href="aide.php">Toutes les réponses<?= icon('arrow-right') ?></a></p>
</section>
<?php page_end();
