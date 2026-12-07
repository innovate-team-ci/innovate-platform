<?php
require __DIR__ . '/inc/boot.php';
$trial = (int)setting('trial_days', '7');
$aud = get('public', 12) === 'recruteur' ? 'recruiter' : 'candidate';
$period = pick(get('periode', 6), array_keys(PERIODS), 'month');
$plans = db() ? plans_for($aud) : [];
$methods = db() ? pay_methods() : [];
$u = current_user();
$extra = $aud === 'recruiter' ? '&public=recruteur' : '';
page_start('Tarifs', ['active' => 'tarifs', 'desc' => 'Innovate : un palier gratuit à vie pour postuler sans payer, puis des formules payantes à la semaine, au mois ou à l’année pour gagner du temps et mettre plus de chances de votre côté.']);
echo page_head($aud === 'recruiter' ? 'Recrutez gratuitement, payez pour aller plus loin' : 'Postulez gratuitement, payez pour gagner du temps', $aud === 'recruiter' ? 'Une offre et vos premières candidatures sont gratuites. Les formules payantes ouvrent plus d’offres, toutes les candidatures et l’accès aux talents.' : 'Voir les offres et candidater est gratuit, pour toujours. Les formules payantes améliorent vos documents et vos chances.', ['eyebrow' => 'Tarifs']);
?>
<section class="wrap">
  <div class="seg audience" role="tablist" aria-label="Public"><a role="tab" href="tarifs.php?periode=<?= e($period) ?>" aria-selected="<?= $aud === 'candidate' ? 'true' : 'false' ?>"><?= icon('user') ?>Candidats</a><a role="tab" href="tarifs.php?periode=<?= e($period) ?>&amp;public=recruteur" aria-selected="<?= $aud === 'recruiter' ? 'true' : 'false' ?>"><?= icon('building-2') ?>Recruteurs</a></div>
  <?= period_tabs(url('tarifs.php'), $period, $extra) ?>
<?php if ($plans): ?>
<div class="plans plans-<?= count($plans) ?>">
<?php foreach ($plans as $p): $free = is_free_plan($p['code']);
    $cta = $free ? '<a class="btn btn-ghost btn-block" href="' . ($u ? e(url(home_for($u))) : 'inscription.php' . ($aud === 'recruiter' ? '?type=recruteur' : '')) . '">' . ($u ? 'Ouvrir mon espace' : 'Commencer gratuitement') . '</a>'
        : '<a class="btn ' . ($p['highlight'] ? 'btn-primary' : 'btn-ghost') . ' btn-block" href="' . ($u ? e(url(($aud === 'recruiter' ? 'recruteur' : 'app') . '/abonnement.php?plan=' . $p['code'] . '&periode=' . $period . '#paiement')) : 'inscription.php' . ($aud === 'recruiter' ? '?type=recruteur' : '')) . '">' . ($u ? 'Choisir' : 'Essayer ' . $trial . ' jours') . '</a>';
    echo plan_card($p, $period, $cta);
endforeach; ?>
</div>
<?= render_comparison($aud) ?>
<p class="center small muted" style="margin-top:18px">Prix en francs CFA. Aucun renouvellement automatique : vous payez uniquement quand vous le décidez, et le temps déjà payé n’est jamais perdu.</p>
<?php endif; ?>
</section>

<section class="wrap block">
  <div class="split">
    <div class="panel"><h2><?= icon('wallet') ?>Moyens de paiement</h2>
<?php if ($methods): ?>
      <p class="muted">Le paiement se fait uniquement par <b>Wave</b>, depuis votre téléphone. Vous nous envoyez ensuite la référence de la transaction : l’équipe vérifie et active votre formule, en général sous 24 h. Aucun débit automatique.</p>
      <ul class="ticks"><li><?= icon('circle-check') ?>Wave</li></ul>
<?php else: ?>
      <p class="muted"><b>Paiement Wave bientôt ouvert.</b> Wave sera le seul moyen de paiement. Rien n’est demandé pendant l’essai, et la formule Gratuit reste sans limite de durée.</p>
<?php endif; ?>
    </div>
    <div class="panel"><h2><?= icon('list-checks') ?><?= $aud === 'recruiter' ? 'Pour les recruteurs' : 'Avec la formule Gratuit, vous pouvez' ?></h2>
<?php if ($aud === 'recruiter'): ?>
      <ul class="ticks"><li><?= icon('circle-check') ?>Organisation vérifiée par Innovate, avec badge de confiance</li><li><?= icon('circle-check') ?>Tableau de bord : offres, vues, candidatures reçues</li><li><?= icon('circle-check') ?>Catalogue de talents et mise en relation</li><li><?= icon('circle-check') ?>Entreprises, entrepreneurs, ONG et partenaires</li></ul>
      <div class="row"><a class="btn btn-primary" href="inscription.php?type=recruteur">Créer un compte recruteur</a><a class="btn btn-ghost" href="publier-offre.php">Comment publier</a></div>
<?php else: ?>
      <ul class="ticks"><li><?= icon('circle-check') ?>Voir toutes les offres et postuler sans limite</li><li><?= icon('circle-check') ?>Créer un CV avec 3 modèles et le télécharger en PDF</li><li><?= icon('circle-check') ?>Écrire 1 lettre de motivation par mois</li><li><?= icon('circle-check') ?>Suivre vos candidatures dans un tableau</li><li><?= icon('circle-check') ?>Publier un profil dans le catalogue, coordonnées cachées</li></ul>
<?php endif; ?>
    </div>
  </div>
</section>

<section class="wrap block">
  <div class="section-title"><h2>Questions sur les tarifs</h2></div>
  <div class="faq-list narrow" style="margin-inline:auto">
    <?= faq_item('Dois-je payer pour postuler à une offre ?', '<p>Non. Consulter les offres et envoyer vos candidatures est gratuit et sans limite. Vous ne payez que pour gagner du temps et améliorer vos chances : plus de CV et de modèles, Word, alertes, correspondance avec les offres, profil mis en avant.</p>') ?>
    <?= faq_item('Que se passe-t-il à la fin de l’essai de ' . $trial . ' jours ?', '<p>Vous gardez la formule Gratuit, sans limite de durée. Rien n’est supprimé : vos CV, lettres et candidatures restent enregistrés. Seules les fonctions des formules payantes se limitent (nombre de CV, filigrane sur le PDF, plus de Word, etc.). L’essai lui-même est plus restreint qu’Essentiel : 2 CV, 6 modèles, 2 lettres, PDF et texte, sans Word, Studio ni dictée.</p>') ?>
    <?= faq_item('Dois-je saisir une carte bancaire pour l’essai ?', '<p>Non. L’essai démarre à la création du compte, sans moyen de paiement.</p>') ?>
    <?= faq_item('Puis-je payer à la semaine ?', '<p>Oui. Chaque formule peut être payée à la semaine, au mois ou à l’année. La semaine limite à 10 téléchargements, le mois est illimité, l’année est illimitée avec sauvegarde ZIP de tout votre espace et environ 2 mois offerts. Il n’y a pas de renouvellement automatique.</p>') ?>
    <?= faq_item('Comment mon paiement est-il pris en compte ?', '<p>Vous payez par Wave, puis vous saisissez la référence de la transaction dans votre espace. L’équipe vérifie le paiement et active votre formule.</p>') ?>
    <?= faq_item('Pourquoi mon organisation doit-elle être vérifiée ?', '<p>Pour protéger les candidats contre les fausses offres. Nous contrôlons que l’entreprise, l’entrepreneur, l’ONG ou le partenaire existe vraiment avant la publication.</p>') ?>
    <?= faq_item('Une autre question ?', '<p><a href="contact.php?sujet=tarifs">Écrivez-nous</a> : l’équipe vous répond à l’adresse indiquée.</p>') ?>
  </div>
</section>
<?php page_end();
