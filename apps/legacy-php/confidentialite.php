<?php
require __DIR__ . '/inc/boot.php';
page_start('Confidentialité', ['desc' => 'Comment Innovate traite vos données personnelles.']);
$ai = ai_active();
?>
<?= page_head('Politique de confidentialité', 'Version du 29 novembre 2026. Elle s’appuie sur la loi ivoirienne n° 2013-450 du 19 juin 2013 relative à la protection des données à caractère personnel.', ['eyebrow' => 'Confidentialité']) ?>
<section class="wrap legal">
<nav class="legal-toc" aria-label="Sommaire"><b>Sommaire</b><a href="#ce-que-nous-collectons">Ce que nous collectons</a><a href="#pourquoi">Pourquoi</a><a href="#catalogue-des-talents">Catalogue des talents</a><a href="#qui-peut-acceder-aux-donnees">Qui peut accéder aux données</a><a href="#duree-de-conservation">Durée de conservation</a><a href="#vos-droits">Vos droits</a><a href="#cookies-et-stockage-local">Cookies et stockage local</a></nav>
<div class="legal-body">
<section id="ce-que-nous-collectons">
<div class="panel"><h2>Ce que nous collectons</h2><ul>
<li><b>Compte</b> : nom, adresse e-mail, mot de passe (enregistré sous forme chiffrée irréversible).</li>
<li><b>Profil et documents</b> : ce que vous saisissez pour vos CV et lettres (coordonnées, parcours, photo facultative, date de naissance facultative).</li>
<li><b>Activité</b> : candidatures, offres enregistrées, notifications et journal technique des actions sensibles.</li>
<li><b>Comptes recruteurs</b> : informations de l’organisation (nom, numéro d’enregistrement, coordonnées, logo) et justificatifs de vérification (PDF, JPG ou PNG).</li>
<li><b>Paiements</b> : formule choisie, montant, numéro du payeur et référence de la transaction. Aucun numéro de carte n’est collecté ni conservé.</li>
<li><b>Formulaires publics</b> : messages et demandes de mise en relation.</li></ul></div>
</section>
<section id="pourquoi">
<div class="panel"><h2>Pourquoi</h2><p>Fournir le service que vous demandez : créer vos documents, suivre vos candidatures, vous avertir des offres, organiser les mises en relation et protéger les comptes. Vos données ne sont ni vendues ni utilisées pour de la publicité.</p></div>
</section>
<section id="catalogue-des-talents">
<div class="panel"><h2>Catalogue des talents</h2><p>Il est facultatif et repose sur votre accord. Les informations que vous publiez sont visibles par tout visiteur. Votre e-mail et votre téléphone n’y figurent pas. Un recruteur doit passer par l’équipe Innovate, qui vous consulte avant de transmettre vos coordonnées. Vous pouvez retirer votre profil à tout moment.</p></div>
</section>
<section id="qui-peut-acceder-aux-donnees">
<div class="panel"><h2>Qui peut accéder aux données</h2><ul>
<li>Les administrateurs d’Innovate, pour l’assistance, la modération, la vérification des organisations et des paiements. Les justificatifs d’une organisation ne sont visibles que par ses responsables et par l’équipe Innovate : ils ne sont jamais publiés.</li>
<li>L’hébergeur du site, qui stocke les données sur ses serveurs, éventuellement hors de Côte d’Ivoire.</li>
<?php if ($ai): ?><li><b>Rédaction par IA</b> : uniquement si vous cliquez sur « Rédiger avec l’IA », les informations du formulaire de lettre sont transmises à un prestataire d’intelligence artificielle pour produire le texte.</li><?php else: ?><li>Aucun prestataire d’intelligence artificielle ne reçoit vos données : le rédacteur de lettres fonctionne sur notre site.</li><?php endif; ?>
<li>La lecture d’un ancien CV au format PDF dans l’atelier charge un composant depuis cdnjs.cloudflare.com ; le fichier reste dans votre navigateur.</li></ul></div>
</section>
<section id="duree-de-conservation">
<div class="panel"><h2>Durée de conservation</h2><p>Les données du compte sont conservées tant que le compte existe. La suppression du compte efface le profil, les documents, les candidatures et le profil public. Les messages et demandes de recruteurs sont supprimés lorsqu’ils ne sont plus utiles.</p></div>
</section>
<section id="vos-droits">
<div class="panel"><h2>Vos droits</h2><p>Vous pouvez accéder à vos données, les corriger, les télécharger, retirer votre accord ou demander leur suppression depuis « Compte et sécurité » ou par la <a href="contact.php?sujet=donnees">page de contact</a>. Vous pouvez aussi saisir l’autorité de protection des données (ARTCI).</p></div>
</section>
<section id="cookies-et-stockage-local">
<div class="panel"><h2>Cookies et stockage local</h2><p>Deux cookies strictement nécessaires : votre connexion et la protection des formulaires. L’atelier conserve vos brouillons sur votre appareil ; le catalogue y garde votre sélection de profils. Aucun cookie publicitaire.</p></div>
</section>
</div>
</section>
<?php page_end();
