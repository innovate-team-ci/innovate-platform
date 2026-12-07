import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Innovate — emploi, talents et outils pro', template: '%s · Innovate' },
  description: 'Offres d’emploi, catalogue de talents, CV et lettres de motivation. Fait en Côte d’Ivoire.',
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#0b1220' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <header className="top">
          <div className="wrap">
            <Link href="/" className="logo">Innovate<span>.</span></Link>
            <nav aria-label="Navigation principale">
              <Link href="/offres">Offres</Link>
              <Link href="/connexion">Connexion</Link>
              <Link href="/inscription">Créer un compte</Link>
              <Link href="/compte">Mon compte</Link>
            </nav>
          </div>
        </header>
        <main className="wrap">{children}</main>
        <footer>
          <div className="wrap">© Innovate · INFINI-TECH · Paiement par Wave, validé manuellement par l’équipe.</div>
        </footer>
      </body>
    </html>
  );
}
