import { headers } from 'next/headers';
import { getDb, editorEmail } from './db';
import { seedNotes, type Note } from './content';
export async function isEditor() {
  const h = await headers();
  const id = h.get('oai-authenticated-user-id');
  const email = h.get('oai-authenticated-user-email')?.toLowerCase();
  return !!id && !!editorEmail() && email === editorEmail();
}
export async function getNotes(includeDrafts = false): Promise<Note[]> {
  const saved = await getDb().prepare('SELECT payload FROM notes').all<{payload: string}>();
  const map = new Map(seedNotes.map(note => [note.slug, note]));
  for (const row of saved.results) { const note: Note = JSON.parse(row.payload); map.set(note.slug, note); }
  return [...map.values()].filter(note => includeDrafts || note.status === 'published');
}
export async function getNote(slug: string) {
  return (await getNotes()).find(note => note.slug === slug);
}
