<?php
require __DIR__ . '/inc/boot.php';
page_start('Conditions d’utilisation', ['desc' => 'Règles d’utilisation d’Innovate.']);
?>
<?= page_head('Conditions d’utilisation', 'Version du 29 novembre 2026. En créant un compte ou en utilisant les formulaires, vous les acceptez.', ['eyebrow' => 'Conditions']) ?>
<section class="wrap legal">
<nav class="legal-toc" aria-label="Sommaire"><b>Sommaire</b><a href="#le-service">Le service</a><a href="#votre-compte">Votre compte</a><a href="#vos-contenus">Vos contenus</a><a href="#recruteurs-et-annonceurs">Recruteurs et annonceurs</a><a href="#abonnements">Abonnements et paiements</a><a href="#prudence">Prudence</a></nav>
<div class="legal-body">
<section id="le-service">
<div class="panel"><h2>Le service</h2><p>Innovate aide à préparer des documents de candidature, à consulter des offres et à relier candidats et recruteurs. Il ne garantit ni embauche, ni entretien, ni résultat d’un logiciel de tri.</p></div>
</section>
<section id="votre-compte">
<div class="panel"><h2>Votre compte</h2><p>Gardez votre mot de passe et votre code de récupération pour vous. Un compte peut être suspendu en cas d’abus, de fausse identité ou de contenu illégal.</p></div>
</section>
<section id="vos-contenus">
<div class="panel"><h2>Vos contenus</h2><p>Vous êtes responsable de leur exactitude. Les textes proposés par le rédacteur sont des brouillons : relisez-les et retirez ce qui n’est pas vrai. N’ajoutez pas les données personnelles d’autres personnes sans leur accord.</p></div>
</section>
<section id="recruteurs-et-annonceurs">
<div class="panel"><h2>Recruteurs et annonceurs</h2><ul><li>Les profils consultés servent uniquement à un recrutement réel.</li><li>Pas de copie en masse, de revente ni de démarchage.</li><li>Seules les organisations vérifiées par l’équipe Innovate peuvent publier des offres ou demander une mise en relation. La vérification porte sur l’existence réelle de l’organisation : numéro d’enregistrement, justificatif, coordonnées.</li><li>Les offres doivent être réelles, légales et sans discrimination. Elles sont relues avant publication et peuvent être refusées. Une offre qui demande de l’argent à un candidat est retirée et l’organisation suspendue.</li><li>Les éventuels frais de mise en relation sont annoncés et acceptés avant toute transmission de contact.</li></ul></div>
</section>
<section id="abonnements">
<div class="panel"><h2>Abonnements et paiements</h2><ul><li>Une formule Gratuit existe pour les candidats comme pour les recruteurs, sans limite de durée. Ses limites sont affichées sur la page Tarifs.</li><li>L’inscription ouvre aussi un essai gratuit de 7 jours, sans carte bancaire. Il est volontairement plus restreint que la formule payante qu’il fait découvrir (par exemple, pour les candidats : 2 CV, 6 modèles, 2 lettres, PDF et texte, sans Word, Studio ni dictée). Sa durée est affichée à la création du compte et sur la page Tarifs.</li><li>Les formules payantes ajoutent des fonctions et lèvent des limites, à la semaine, au mois ou à l’année. Les prix sont affichés avant tout paiement.</li><li>Le paiement se fait uniquement par Wave, puis il est vérifié par l’équipe Innovate. Aucun prélèvement automatique n’est effectué : une formule se termine à sa date de fin sauf si vous la prolongez.</li><li>Vos documents, candidatures et offres restent conservés à la fin d’un essai ou d’une formule : seules certaines fonctions se limitent.</li><li>Innovate ne facture jamais les candidats pour postuler à une offre.</li></ul></div>
</section>
<section id="prudence">
<div class="panel"><h2>Prudence</h2><p>Ne versez pas d’argent à une personne qui vous promet un emploi en se réclamant d’Innovate. Signalez-le par la <a href="contact.php?sujet=signalement">page de contact</a>.</p></div>
</section>
</div>
</section>
<?php page_end();
