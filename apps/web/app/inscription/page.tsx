'use client';
import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { supabaseConfigured } from '@/lib/env';

export default function Inscription() {
  const [msg, setMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!supabaseConfigured) { setMsg({ kind: 'err', text: 'La base n’est pas encore reliée (voir docs/SETUP.md).' }); return; }
    const f = new FormData(e.currentTarget);
    const role = f.get('role') === 'recruiter' ? 'recruiter' : 'candidate'; // le rôle admin ne peut jamais être demandé ici
    setBusy(true); setMsg(null);
    const { error } = await createClient().auth.signUp({
      email: String(f.get('email')),
      password: String(f.get('password')),
      options: { data: { name: String(f.get('name')).trim(), role }, emailRedirectTo: `${window.location.origin}/auth/callback` },
    });
    setBusy(false);
    setMsg(error
      ? { kind: 'err', text: error.message.includes('registration_closed') ? 'Les inscriptions sont fermées pour le moment.' : 'Création impossible : vérifiez l’e-mail et utilisez un mot de passe d’au moins 8 caractères.' }
      : { kind: 'ok', text: 'Compte créé. Vérifiez votre boîte mail pour confirmer l’adresse.' });
  }

  return (
    <>
      <h1>Créer un compte</h1>
      <p className="muted">7 jours d’essai, puis formule Gratuite permanente. Aucun paiement requis pour s’inscrire.</p>
      <form className="stack" onSubmit={onSubmit}>
        <label>Nom complet<input name="name" autoComplete="name" required maxLength={80} /></label>
        <label>Je suis
          <select name="role" defaultValue="candidate">
            <option value="candidate">Candidat</option>
            <option value="recruiter">Recruteur / entreprise</option>
          </select>
        </label>
        <label>E-mail<input name="email" type="email" autoComplete="email" required /></label>
        <label>Mot de passe<input name="password" type="password" autoComplete="new-password" minLength={8} required /></label>
        {msg && <div className={`alert ${msg.kind}`} role={msg.kind === 'err' ? 'alert' : 'status'}>{msg.text}</div>}
        <button disabled={busy}>{busy ? 'Création…' : 'Créer mon compte'}</button>
      </form>
    </>
  );
}
