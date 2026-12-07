<?php
require __DIR__ . '/inc/boot.php';
page_start('Fonctionnalités', ['active' => 'fonctionnalites', 'desc' => 'CV, lettres de motivation, offres, suivi des candidatures et catalogue de talents : tout ce que fait Innovate.']);
$blocks = [
    'candidats' => ['Pour les candidats', [
        ['file-text', 'CV professionnels', '20 modèles de CV, dont un modèle sobre pensé pour les logiciels de tri (ATS). Export en PDF et en Word.'],
        ['eye', 'Vous choisissez ce qui se voit', 'Affichez ou masquez votre âge, votre date de naissance, votre photo ou votre téléphone.'],
        ['wand-sparkles', 'Lettres guidées', 'Quelques faits précis suffisent : la lettre est rédigée, puis vous la corrigez avec vos mots.'],
        ['sparkles', 'Conseils de naturel', 'Innovate repère les formules toutes faites et les phrases trop longues.'],
        ['bell', 'Alertes d’offres', 'Une notification dès qu’une offre est publiée dans votre domaine.'],
        ['clipboard-list', 'Suivi des candidatures', 'Statuts, entretiens, relances : tout reste au même endroit.'],
        ['badge-check', 'Profil public, si vous le voulez', 'Apparaissez dans le catalogue après validation. Vos coordonnées restent cachées.'],
        ['palette', 'Studio et portfolio', 'Affiches, cartes de visite, logos et une page portfolio à 4 mises en page, avec vos services et réalisations.'],
        ['smartphone', 'Comme une application', 'Installez Innovate sur l’écran d’accueil de votre téléphone, depuis le navigateur.'],
    ]],
    'recruteurs' => ['Pour les recruteurs', [
        ['search', 'Catalogue de talents', 'Filtrez les profils par domaine, pays, niveau et disponibilité.'],
        ['users', 'Sélection groupée', 'Choisissez jusqu’à 10 profils et envoyez une seule demande.'],
        ['handshake', 'Mise en relation encadrée', 'L’équipe Innovate étudie chaque demande et organise le contact avec les candidats.'],
        ['building-2', 'Compte recruteur vérifié', 'Entreprises, entrepreneurs, ONG et partenaires : l’équipe Innovate vérifie que l’organisation existe vraiment.'],
        ['megaphone', 'Publication d’offres', 'Rédigez vos offres depuis votre tableau de bord : elles sont relues puis diffusées aux candidats concernés.'],
        ['layout-dashboard', 'Tableau de bord', 'Offres, candidatures reçues, vues, demandes de mise en relation et abonnement au même endroit.'],
    ]],
    'securite' => ['Sécurité et respect des données', [
        ['lock', 'Mots de passe protégés', 'Ils sont chiffrés de façon irréversible. Les essais répétés sont bloqués.'],
        ['key-round', 'Code de récupération', 'Vous reprenez la main sur votre compte sans dépendre d’un e-mail.'],
        ['download', 'Vos données vous appartiennent', 'Téléchargez-les ou supprimez votre compte à tout moment.'],
        ['shield-check', 'Aucune publicité', 'Votre CV n’est pas revendu et vos coordonnées ne sont pas affichées.'],
    ]],
];
echo page_head('Tout pour avancer, au même endroit', 'De la première version de votre CV jusqu’à l’entretien.', ['eyebrow' => 'Fonctionnalités', 'crumb' => 'Fonctionnalités']);
?>
<section class="wrap"><nav class="chips-row" aria-label="Aller à une section">
  <?php foreach ($blocks as $id => $b): ?><a href="#<?= e($id) ?>"><?= e($b[0]) ?></a><?php endforeach; ?>
</nav></section>
<?php foreach ($blocks as $id => $b): ?>
<section class="wrap block" id="<?= e($id) ?>" style="scroll-margin-top:90px"><h2><?= e($b[0]) ?></h2><div class="cards-4">
  <?php foreach ($b[1] as $f): ?><article class="card"><span class="ico c-cyan"><?= icon($f[0]) ?></span><h3><?= e($f[1]) ?></h3><p><?= e($f[2]) ?></p></article><?php endforeach; ?>
</div></section>
<?php endforeach; ?>
<?php page_end();
