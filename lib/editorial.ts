import { headers } from 'next/headers';
import { getDb, editorEmail } from './db';
import { accessEmail } from './access';
import { seedNotes, type Note } from './content';
export async function isEditor() {
  const owner = editorEmail();
  if (!owner) return false;
  const h = await headers();
  // The oai-* headers are plain text that any visitor can send. Only the local
  // dev server, which strips and sets them itself, may rely on them.
  const email = process.env.NODE_ENV === 'development'
    ? h.get('oai-authenticated-user-email')
    : await accessEmail(h);
  return email?.toLowerCase() === owner;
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
