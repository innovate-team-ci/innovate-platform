<?php
require __DIR__ . '/inc/boot.php';
$trial = (int)setting('trial_days', '7');
page_start('Aide', ['active' => 'aide', 'desc' => 'Réponses aux questions sur le compte, le CV, les lettres, les offres, les recruteurs et vos données.']);
echo page_head('Aide et questions fréquentes', 'Trouvez une réponse en quelques secondes. Sinon, écrivez-nous.', ['eyebrow' => 'Aide', 'narrow' => true, 'actions' => '<a class="btn btn-primary" href="contact.php">' . icon('mail') . 'Nous écrire</a>']);
$groups = [
    'compte' => ['Compte et connexion', 'user', [
        ['Comment créer un compte ?', '<p>Cliquez sur « Créer un compte », indiquez votre nom, votre e-mail et un mot de passe de 8 caractères minimum. Vous profitez ensuite de ' . $trial . ' jours d’essai des fonctions Essentiel, sans carte bancaire, puis vous gardez la formule Gratuit.</p>'],
        ['J’ai oublié mon mot de passe.', '<p>Utilisez <a href="recuperation.php">la page « Mot de passe oublié »</a> avec le code de récupération affiché à la création du compte. Il vous permet de choisir un nouveau mot de passe, sans e-mail.</p>'],
        ['J’ai perdu mon code de récupération.', '<p><a href="contact.php?sujet=aide">Écrivez à l’assistance</a> depuis l’adresse e-mail de votre compte : l’équipe vous aide à reprendre la main.</p>'],
        ['Puis-je installer Innovate sur mon téléphone ?', '<p>Oui. Ouvrez le menu du site puis « Installer l’application », ou utilisez « Ajouter à l’écran d’accueil » dans votre navigateur.</p>'],
    ]],
    'cv' => ['CV et lettres', 'file-text', [
        ['Dois-je créer un compte pour faire un CV ?', '<p>Oui. Le CV, les lettres et le Studio sont réservés aux comptes : vos documents sont ainsi enregistrés et vous les retrouvez sur tous vos appareils. <a href="inscription.php">Créer un compte</a> prend une minute, et la formule Gratuit reste gratuite à vie.</p>'],
        ['Que se passe-t-il après l’essai ?', '<p>Vous gardez la formule Gratuit : 1 CV enregistré, 3 modèles, 1 lettre par mois, PDF avec une petite mention Innovate en bas de page, suivi des 5 dernières candidatures. Vos documents et candidatures restent conservés. Les formules payantes (à la semaine, au mois ou à l’année) retirent ces limites. Voir <a href="tarifs.php">les tarifs</a>.</p>'],
        ['Quels formats puis-je télécharger ?', '<p>Votre CV s’exporte en PDF et en Word. L’aperçu montre exactement ce que vous allez télécharger.</p>'],
        ['Puis-je cacher mon âge ou ma photo ?', '<p>Oui. Vous choisissez ce qui apparaît : âge, date de naissance, photo, téléphone.</p>'],
        ['Les lettres sont-elles écrites à ma place ?', '<p>Elles sont proposées comme un brouillon à partir de quelques faits que vous indiquez. Relisez-les, corrigez avec vos mots et retirez tout ce qui n’est pas vrai.</p>'],
    ]],
    'offres' => ['Offres et candidatures', 'briefcase', [
        ['Comment postuler à une offre ?', '<p>Ouvrez l’offre, vérifiez votre CV et votre profil, ajoutez un message si vous le souhaitez, puis envoyez votre candidature. Un compte est nécessaire pour envoyer et suivre vos candidatures.</p>'],
        ['Où voir l’avancement de mes candidatures ?', '<p>Dans « Mes candidatures » : chaque candidature a un statut (envoyée, en cours d’examen, entretien, retenue, non retenue).</p>'],
        ['Faut-il payer pour obtenir un emploi ?', '<p>Jamais. Si on vous demande de l’argent au nom d’Innovate, <a href="contact.php?sujet=signalement">signalez-le</a>.</p>'],
    ]],
    'recruteurs' => ['Recruteurs', 'users', [
        ['Comment publier une offre ?', '<p>Créez un <a href="inscription.php?type=recruteur">compte recruteur</a>, faites vérifier votre organisation (entreprise, entrepreneur, ONG ou partenaire), puis publiez depuis votre tableau de bord. <a href="publier-offre.php">Voir les étapes</a>.</p>'],
        ['Pourquoi vérifiez-vous les organisations ?', '<p>Pour protéger les candidats contre les fausses offres. Nous contrôlons le numéro d’enregistrement, un justificatif et les coordonnées avant de publier.</p>'],
        ['Comment contacter un talent ?', '<p>Dans <a href="talents.php">le catalogue</a>, sélectionnez jusqu’à 10 profils et envoyez une seule demande. L’équipe organise la mise en relation : les coordonnées ne sont pas publiques.</p>'],
        ['Y a-t-il des frais ?', '<p>Consulter le catalogue et envoyer une demande ne vous engage à rien. Si des frais s’appliquent, ils vous sont annoncés et attendent votre accord avant tout transfert de contact.</p>'],
    ]],
    'donnees' => ['Vos données', 'shield-check', [
        ['Mes coordonnées sont-elles visibles ?', '<p>Non. Votre profil n’apparaît dans le catalogue que si vous le publiez, après validation, et vos coordonnées restent cachées.</p>'],
        ['Puis-je récupérer ou supprimer mes données ?', '<p>Oui, depuis « Mon compte » : téléchargez vos données ou supprimez votre compte à tout moment. Voir aussi la <a href="confidentialite.php">politique de confidentialité</a>.</p>'],
    ]],
];
?>
<section class="wrap narrow"><nav class="chips-row" aria-label="Choisir un sujet">
  <?php foreach ($groups as $id => $g): ?><a href="#<?= e($id) ?>"><?= icon($g[1]) ?><?= e($g[0]) ?></a><?php endforeach; ?>
</nav></section>
<?php foreach ($groups as $id => $g): ?>
<section class="wrap narrow block" id="<?= e($id) ?>" style="scroll-margin-top:90px">
  <h2 style="display:flex;gap:10px;align-items:center"><?= icon($g[1]) ?><?= e($g[0]) ?></h2>
  <div class="faq-list"><?php foreach ($g[2] as $qa) echo faq_item($qa[0], $qa[1]); ?></div>
</section>
<?php endforeach; ?>
<section class="wrap narrow block"><div class="panel center"><h2>Vous ne trouvez pas votre réponse ?</h2><p class="muted">Écrivez-nous : l’équipe vous répond à l’adresse indiquée.</p><a class="btn btn-primary" href="contact.php"><?= icon('mail') ?>Contacter l’assistance</a></div></section>
<?php page_end();
