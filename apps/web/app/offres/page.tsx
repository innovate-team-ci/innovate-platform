import type { Metadata } from 'next';
import { createClient } from '@/lib/supabase/server';
import { supabaseConfigured } from '@/lib/env';

export const metadata: Metadata = { title: 'Offres d’emploi' };

type Offer = {
  id: number; title: string; company: string; city: string | null; country: string;
  contract_type: string | null; work_mode: string | null; published_at: string | null;
};

export default async function Offres() {
  let offers: Offer[] = [];
  if (supabaseConfigured) {
    try {
      const supabase = await createClient();
      // Colonnes publiques uniquement : les coordonnées de contact ne sont pas lisibles sans compte.
      const { data } = await supabase
        .from('job_offers')
        .select('id,title,company,city,country,contract_type,work_mode,published_at')
        .order('published_at', { ascending: false, nullsFirst: false })
        .limit(50);
      offers = (data as Offer[] | null) ?? [];
    } catch { /* base indisponible : on affiche la liste vide */ }
  }
  return (
    <>
      <h1>Offres d’emploi</h1>
      {offers.length === 0 ? (
        <p className="muted">Aucune offre publiée pour le moment.</p>
      ) : (
        <div className="grid">
          {offers.map((o) => (
            <article key={o.id} className="card">
              <h3>{o.title}</h3>
              <div>{o.company}</div>
              <p className="muted">{[o.city, o.country].filter(Boolean).join(', ')}</p>
              {o.contract_type && <span className="pill">{o.contract_type}</span>}{' '}
              {o.work_mode && <span className="pill">{o.work_mode}</span>}
            </article>
          ))}
        </div>
      )}
    </>
  );
}
