import { env } from 'cloudflare:workers';
export function getDb(): D1Database {
  const db = (env as unknown as { DB: D1Database }).DB;
  if (!db) throw new Error('The editorial database is unavailable.');
  return db;
}
export function editorEmail(): string {
  return ((env as unknown as { EDITOR_EMAIL?: string }).EDITOR_EMAIL || '').toLowerCase();
}
