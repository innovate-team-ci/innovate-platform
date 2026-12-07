<?php
require __DIR__ . '/inc/boot.php';
need_db();
$u = current_user(); $role = $u['role'] ?? '';
$org = $role === 'recruiter' ? org_of($u['id']) : null;
$trial = (int)setting('trial_days', '7');
page_start('Publier une offre', ['active' => 'recruteurs', 'desc' => 'Publiez une offre d’emploi ou de stage sur Innovate : compte recruteur gratuit avec une offre active, organisation vérifiée.']);
echo page_head('Publier une offre', 'Réservé aux organisations vérifiées : les candidats ne voient que des annonces réelles.', ['eyebrow' => 'Recruteurs', 'narrow' => true]);
?>
<section class="wrap narrow">
  <ol class="steps-big">
    <li><span class="num">1</span><div><h2>Créez un compte recruteur</h2><p class="muted">Entreprise, entrepreneur, ONG ou partenaire. La formule Gratuit permet 1 offre active ; <?= $trial ?> jours d’essai de la formule Entreprise, sans carte bancaire.</p></div></li>
    <li><span class="num">2</span><div><h2>Faites vérifier votre organisation</h2><p class="muted">Vous indiquez votre numéro d’enregistrement et joignez un justificatif. L’équipe Innovate contrôle que l’organisation existe vraiment.</p></div></li>
    <li><span class="num">3</span><div><h2>Publiez vos offres</h2><p class="muted">Rédigez l’offre, l’équipe la relit, puis elle est diffusée aux candidats concernés avec le badge « Organisation vérifiée ».</p></div></li>
    <li><span class="num">4</span><div><h2>Recevez les candidatures</h2><p class="muted">Tout est dans votre tableau de bord : candidatures, statuts, demandes de mise en relation avec les talents.</p></div></li>
  </ol>
  <div class="panel center">
<?php if (!$u): ?>
    <h2>Commencez maintenant</h2><div class="row" style="justify-content:center"><a class="btn btn-primary btn-lg" href="inscription.php?type=recruteur"><?= icon('building-2') ?>Créer un compte recruteur</a><a class="btn btn-ghost btn-lg" href="connexion.php?next=<?= rawurlencode('recruteur/offres.php') ?>">J’ai déjà un compte</a></div>
<?php elseif ($role === 'recruiter'): ?>
    <h2><?= $org && $org['status'] === 'verified' ? 'Votre organisation est vérifiée' : 'Votre organisation n’est pas encore vérifiée' ?></h2><p class="muted"><?= $org && $org['status'] === 'verified' ? 'Vous pouvez publier vos offres.' : 'Terminez la vérification pour publier. En attendant, vous pouvez préparer vos offres en brouillon.' ?></p>
    <div class="row" style="justify-content:center"><a class="btn btn-primary btn-lg" href="recruteur/<?= $org && $org['status'] === 'verified' ? 'offres.php?nouvelle=1' : 'organisation.php' ?>"><?= $org && $org['status'] === 'verified' ? 'Rédiger une offre' : 'Compléter ma fiche' ?></a></div>
<?php elseif ($role === 'super_admin'): ?>
    <h2>Administration</h2><p class="muted">Publiez ou validez les offres depuis l’espace d’administration.</p><a class="btn btn-primary" href="admin/offres.php">Gérer les offres</a>
<?php else: ?>
    <h2>Votre compte est un compte candidat</h2><p class="muted">Pour publier une offre, créez un compte recruteur avec l’adresse e-mail de votre organisation. Votre compte candidat reste inchangé.</p><a class="btn btn-primary" href="inscription.php?type=recruteur">Créer un compte recruteur</a>
<?php endif; ?>
  </div>
  <p class="small muted center">Innovate ne facture jamais les candidats. Toute offre qui demande de l’argent à un candidat est retirée et l’organisation suspendue.</p>
</section>
<?php page_end();
