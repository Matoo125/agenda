import { env } from 'cloudflare:workers';
export function getDb(): D1Database {
  const db = (env as unknown as { DB: D1Database }).DB;
  if (!db) throw new Error('The editorial database is unavailable.');
  return db;
}
export function editorEmail(): string {
  return ((env as unknown as { EDITOR_EMAIL?: string }).EDITOR_EMAIL || '').toLowerCase();
}
// Cloudflare Access settings. Without both, nobody can open the studio in production.
export function accessConfig(): { teamDomain: string; audience: string } | null {
  const { ACCESS_TEAM_DOMAIN, ACCESS_AUD } = env as unknown as { ACCESS_TEAM_DOMAIN?: string; ACCESS_AUD?: string };
  return ACCESS_TEAM_DOMAIN && ACCESS_AUD ? { teamDomain: ACCESS_TEAM_DOMAIN, audience: ACCESS_AUD } : null;
}
