import { getNotes } from '@/lib/editorial';
export async function GET(){try{return Response.json({notes:await getNotes()});}catch{return Response.json({error:'The field notes are temporarily unavailable.'},{status:503});}}
