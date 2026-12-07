'use client';
import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { supabaseConfigured } from '@/lib/env';

export default function Connexion() {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!supabaseConfigured) { setError('La base n’est pas encore reliée (voir docs/SETUP.md).'); return; }
    const f = new FormData(e.currentTarget);
    setBusy(true); setError('');
    const { error } = await createClient().auth.signInWithPassword({
      email: String(f.get('email')), password: String(f.get('password')),
    });
    setBusy(false);
    if (error) setError('E-mail ou mot de passe incorrect.');
    else window.location.assign('/compte');
  }

  return (
    <>
      <h1>Connexion</h1>
      <form className="stack" onSubmit={onSubmit}>
        <label>E-mail<input name="email" type="email" autoComplete="email" required /></label>
        <label>Mot de passe<input name="password" type="password" autoComplete="current-password" required /></label>
        {error && <div className="alert err" role="alert">{error}</div>}
        <button disabled={busy}>{busy ? 'Connexion…' : 'Se connecter'}</button>
      </form>
    </>
  );
}
