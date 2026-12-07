import { NextResponse } from 'next/server';
import { supabaseConfigured } from '@/lib/env';

// Pour vérifier un déploiement : https://votre-site/api/health
export const dynamic = 'force-dynamic';
export function GET() {
  return NextResponse.json({ ok: true, supabaseConfigured, time: new Date().toISOString() });
}
