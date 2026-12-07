<?php
require __DIR__ . '/inc/boot.php';
page_start('À propos', ['desc' => 'Innovate aide les étudiants et les demandeurs d’emploi à présenter leur parcours et à trouver des opportunités.']);
echo page_head('À propos d’Innovate', 'Un projet ivoirien pour les talents d’Afrique.', ['eyebrow' => 'À propos', 'narrow' => true]);
?>
<section class="wrap narrow">
  <div class="panel"><h2><?= icon('info') ?>Pourquoi Innovate</h2><p>Beaucoup d’étudiants et de candidats tapent encore leur CV à la main, recommencent à chaque demande et perdent du temps sur la forme. Avec Innovate, vous remplissez des champs clairs ; la mise en page est faite pour vous, et la technologie aide à rédiger.</p></div>
  <div class="panel"><h2><?= icon('users') ?>Relier candidats et employeurs</h2><p>Les personnes qui le souhaitent publient un profil. Les entreprises le consultent, font leur sélection, puis passent par notre équipe pour entrer en contact. Les candidats ne reçoivent ainsi que des demandes vérifiées.</p></div>
  <div class="panel"><h2><?= icon('shield-check') ?>Nos engagements</h2><ul class="ticks">
    <li><?= icon('circle-check') ?>Vos coordonnées ne sont jamais affichées publiquement.</li>
    <li><?= icon('circle-check') ?>Rien n’est publié sans votre accord, et vous pouvez le retirer à tout moment.</li>
    <li><?= icon('circle-check') ?>L’aide à la rédaction n’invente ni diplôme, ni expérience : ce que vous envoyez doit rester vrai.</li>
    <li><?= icon('circle-check') ?>Les organisations qui publient des offres sont vérifiées par notre équipe avant toute publication.</li>
    <li><?= icon('circle-check') ?>Les chiffres affichés sur le site sont des chiffres réels.</li>
  </ul></div>
  <div class="split">
    <div class="panel"><h2><?= icon('file-text') ?>Vous cherchez un emploi ?</h2><p class="muted">Créez votre CV, écrivez vos lettres et suivez vos candidatures.</p><a class="btn btn-primary" href="inscription.php">Créer un compte</a></div>
    <div class="panel"><h2><?= icon('briefcase') ?>Vous recrutez ?</h2><p class="muted">Créez un compte recruteur : nous vérifions votre organisation, puis vous publiez vos offres et parcourez le catalogue.</p><a class="btn btn-ghost" href="inscription.php?type=recruteur">Créer un compte recruteur</a></div>
  </div>
  <p class="center"><a class="btn btn-ghost" href="contact.php"><?= icon('mail') ?>Nous contacter</a></p>
</section>
<?php page_end();
