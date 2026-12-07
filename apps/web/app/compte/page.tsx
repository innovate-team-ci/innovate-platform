import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { supabaseConfigured } from '@/lib/env';

export const metadata: Metadata = { title: 'Mon compte' };

type Access = {
  role: string; planCode: string | null; planEndsAt: string | null; trialEndsAt: string | null; paywall: boolean;
  tier: { rank: number; source: string; period: string | null };
  limits?: { offers: number | null; contacts: number | null; visibleApplications: number | null; offersInUse: number; contactsInUse: number };
};

const SOURCE: Record<string, string> = { admin: 'Administrateur', paid: 'Formule payante', trial: 'Essai de 7 jours', launch: 'Lancement', free: 'Gratuit' };
const date = (s: string | null) => (s ? new Date(s).toLocaleDateString('fr-FR') : '—');
const lim = (n: number | null | undefined) => (n === null || n === undefined ? 'illimité' : String(n));

export default async function Compte() {
  if (!supabaseConfigured) redirect('/connexion');
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) redirect('/connexion');
  const { data: profile } = await supabase.from('profiles').select('name,role').eq('id', auth.user.id).single();
  const { data } = await supabase.rpc('my_access');
  const a = data as Access | null;
  return (
    <>
      <h1>Bonjour {profile?.name ?? ''}</h1>
      <div className="card">
        <p><span className="pill">{profile?.role === 'recruiter' ? 'Recruteur' : profile?.role === 'super_admin' ? 'Administrateur' : 'Candidat'}</span></p>
        {a ? (
          <>
            <p>Niveau : <b>{SOURCE[a.tier.source] ?? a.tier.source}</b> (niveau {a.tier.rank})</p>
            {a.tier.source === 'trial' && <p>Votre essai se termine le {date(a.trialEndsAt)}.</p>}
            {a.tier.source === 'paid' && <p>Formule {a.planCode} active jusqu’au {date(a.planEndsAt)}.</p>}
            {a.limits && (
              <ul className="plain">
                <li>Offres actives : {a.limits.offersInUse} / {lim(a.limits.offers)}</li>
                <li>Mises en relation sur 30 jours : {a.limits.contactsInUse} / {lim(a.limits.contacts)}</li>
                <li>Candidatures visibles par offre : {lim(a.limits.visibleApplications)}</li>
              </ul>
            )}
          </>
        ) : <p className="muted">Informations de formule indisponibles.</p>}
      </div>
      <form action="/auth/signout" method="post" style={{ marginTop: 16 }}><button className="ghost">Se déconnecter</button></form>
    </>
  );
}
