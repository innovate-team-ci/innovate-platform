<?php
define('INV_BASE', '../');
require __DIR__ . '/../inc/boot.php';
$view = pick(get('view', 20), ['cv', 'lettre', 'documents', 'candidatures', 'studio', 'assistant'], 'cv');
// L'ancienne adresse « view=lettre » mène à la page « Mes lettres » : une seule lettre, un seul écran.
if ($view === 'lettre') redirect('app/lettres.php?etape=2');

// titre = nom du menu ; onglet actif ; phrase d'aide ; page de retour
$pages = [
    'cv' => ['Mon CV', 'cv', 'Votre CV s’enregistre tout seul. Suivez les trois étapes ci-dessous, de gauche à droite.', null],
    'documents' => ['Mes documents', 'accueil', 'Les CV et lettres que vous avez téléchargés ou enregistrés. Vous pouvez les rouvrir à tout moment.', ['Retour à l’accueil', 'app/index.php']],
    'assistant' => ['Analyser mon CV', 'accueil', 'Importez ou collez un CV : Innovate indique ce qu’il faut corriger et vous prépare à l’entretien.', ['Retour à l’accueil', 'app/index.php']],
    'studio' => ['Studio', 'studio', 'Créez une affiche, une carte de visite ou un petit logo.', null],
    'candidatures' => ['Carnet de suivi', 'candidatures', 'Notez les candidatures envoyées ailleurs et les relances à faire.', ['Retour à Mes candidatures', 'app/candidatures.php']],
];
[$title, $active, $help, $back] = $pages[$view];
$user = require_candidate();
// Le Studio (portfolio, cartes, affiches) et l'analyse de CV font partie de la formule Premium.
$ent = candidate_ent($user);
$locked = ($view === 'studio' && !$ent['studio']) || ($view === 'assistant' && !$ent['assistant']);
app_start($title, $active);
if ($locked) {
    $isStudio = $view === 'studio';
    echo '<div class="panel center locked">' . icon('lock') . '<h2>' . ($isStudio ? 'Le Studio fait partie de la formule Premium' : 'L’analyse de CV fait partie de la formule Premium') . '</h2>'
        . '<p class="muted">' . ($isStudio ? 'Créez votre portfolio en ligne, vos cartes de visite avec QR code, vos affiches et votre logo à partir de votre profil. Exportez-les en PDF, PNG ou SVG.' : 'Analysez votre CV, corrigez-le, adaptez-le à une offre et préparez l’entretien avec des questions ciblées.') . ' Vos documents déjà enregistrés restent dans « Mes documents ».</p>'
        . '<p><a class="btn btn-primary btn-lg" href="' . url('app/abonnement.php') . '">' . icon('credit-card') . 'Voir les formules</a> <a class="btn btn-ghost btn-lg" href="' . url('app/index.php') . '">Retour à l’accueil</a></p></div>';
    page_end(); return;
}
if ($back) echo back_link($back[0], $back[1]);
echo intro($help);
?>
<div class="frame-wrap" data-frame-wrap>
  <p class="frame-loading" role="status"><span class="spin" aria-hidden="true"></span>Ouverture de votre espace…</p>
  <iframe class="frame" data-editor title="<?= e($title) ?>" src="<?= url('atelier.php') ?>?embed=1&amp;v=<?= INV_ASSET_VERSION ?>#/<?= e($view) ?>"></iframe>
</div>
<?php page_end();
