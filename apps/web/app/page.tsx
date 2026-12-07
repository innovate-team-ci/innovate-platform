import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { supabaseConfigured } from '@/lib/env';

type Plan = {
  code: string; name: string; audience: 'candidate' | 'recruiter';
  price_month: number | null; price_year: number | null; features: string | null; highlight: boolean;
};

async function loadPlans(): Promise<Plan[]> {
  if (!supabaseConfigured) return [];
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from('plans')
      .select('code,name,audience,price_month,price_year,features,highlight')
      .order('sort_order');
    return (data as Plan[] | null) ?? [];
  } catch {
    return [];
  }
}

const xof = (n: number | null) => (n && n > 0 ? `${n.toLocaleString('fr-FR')} F CFA` : 'Gratuit');

export default async function Home() {
  const plans = await loadPlans();
  return (
    <>
      <h1>Trouvez le bon poste. Recrutez le bon talent.</h1>
      <p className="lead">
        Offres d’emploi, catalogue de talents, CV et lettres de motivation : tout Innovate, sur ordinateur comme sur téléphone.
      </p>
      <p><Link className="btn" href="/offres">Voir les offres</Link>{' '}<Link className="btn ghost" href="/inscription">Créer un compte</Link></p>

      {!supabaseConfigured && (
        <div className="alert warn" role="status">
          La base Supabase n’est pas encore reliée. Renseignez <code>NEXT_PUBLIC_SUPABASE_URL</code> et{' '}
          <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> (voir <code>docs/SETUP.md</code>).
        </div>
      )}

      {(['candidate', 'recruiter'] as const).map((aud) => {
        const list = plans.filter((p) => p.audience === aud);
        if (!list.length) return null;
        return (
          <section key={aud}>
            <h2>{aud === 'candidate' ? 'Formules candidats' : 'Formules recruteurs'}</h2>
            <div className="grid">
              {list.map((p) => (
                <article key={p.code} className={`card${p.highlight ? ' hl' : ''}`}>
                  <h3>{p.name}</h3>
                  <div className="price">{xof(p.price_month)}<span className="muted"> / mois</span></div>
                  {p.price_year ? <div className="muted">ou {xof(p.price_year)} par an</div> : null}
                  <ul className="plain">{(p.features ?? '').split('\n').filter(Boolean).map((f) => <li key={f}>{f}</li>)}</ul>
                </article>
              ))}
            </div>
          </section>
        );
      })}
    </>
  );
}
