import { getDb } from '@/lib/db';
import { isEditor, getNotes } from '@/lib/editorial';
import { formats, type Note } from '@/lib/content';
const json=(data:unknown,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}});
export async function GET(){if(!await isEditor()) return json({error:'Owner access is required.'},403);try{const db=getDb(); const [notes,inbox,subscribers]=await Promise.all([getNotes(true),db.prepare('SELECT * FROM submissions ORDER BY created_at DESC LIMIT 200').all(),db.prepare('SELECT email, consent_at FROM subscribers ORDER BY consent_at DESC').all()]);return json({notes,inbox:inbox.results,subscribers:subscribers.results});}catch{return json({error:'The studio could not load. Please try again.'},503);}}
export async function POST(request:Request){
  if(!await isEditor())return json({error:'Owner access is required.'},403);
  if(request.headers.get('origin')!==new URL(request.url).origin)return json({error:'Please save from this website.'},403);
  let data;try{const raw=await request.text();if(raw.length>64000)return json({error:'This entry is too long.'},413);data=JSON.parse(raw);}catch{return json({error:'Please check the entry.'},400);}
  try{
    if(data.action==='review'){
      if(!['new','reviewed','archived'].includes(data.status)||typeof data.id!=='string')return json({error:'Choose a valid review status.'},400);
      await getDb().prepare('UPDATE submissions SET status = ? WHERE id = ?').bind(data.status,data.id).run();return json({ok:true});
    }
    const n=data.note;
    if(data.create && n?.slug && (await getNotes(true)).some(note=>note.slug===n.slug))return json({error:'That page address is already in use. Choose another.'},409);
    if(!n||!['draft','review','published'].includes(n.status)||!formats.includes(n.type)||n.type==='All')return json({error:'Choose a content type and status.'},400);
    if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(n.slug)||n.slug.length>120||typeof n.title!=='string'||!n.title.trim()||n.title.length>180)return json({error:'Add a title and a short link using lowercase words separated by hyphens.'},400);
    for(const key of ['summary','why','body','question','sourceTitle','sourceUrl','theme','sector','audience','collection','date']) if(typeof n[key]!=='string'||n[key].length>(key==='body'?24000:2000))return json({error:'One of the fields is missing or too long.'},400);
    if(!/^\d{4}-\d{2}-\d{2}$/.test(n.date)||!['coral','sage','ochre','violet','moss','blue'].includes(n.accent))return json({error:'Choose a date and a colour.'},400);
    if(n.sourceUrl){let url;try{url=new URL(n.sourceUrl);}catch{return json({error:'Add a complete source URL beginning with https://.'},400);}if(!['https:','http:'].includes(url.protocol))return json({error:'Source links must start with https:// or http://.'},400);}
    if(n.status==='published'&&(!n.summary.trim()||!n.body.trim()||!n.why.trim()||!n.question.trim()||(['Knowledge','Signal','Case'].includes(n.type)&&(!n.sourceUrl||!n.sourceTitle))))return json({error:'To publish, add the summary, main text, why it matters, a question and a source for research, signals or cases.'},400);
    const note:Note={slug:n.slug,title:n.title.trim(),type:n.type,theme:n.theme,sector:n.sector,audience:n.audience,summary:n.summary,why:n.why,body:n.body,question:n.question,sourceTitle:n.sourceTitle,sourceUrl:n.sourceUrl,related:Array.isArray(n.related)?n.related.filter((x:unknown)=>typeof x==='string'&&/^[a-z0-9-]+$/.test(x as string)).slice(0,6):[],accent:n.accent,status:n.status,date:n.date,collection:n.collection};
    if(n.download==='/resources/flourishing-conversation-guide.html')note.download=n.download;
    await getDb().prepare('INSERT INTO notes (slug,payload,status,planned_date,updated_at) VALUES (?,?,?,?,?) ON CONFLICT(slug) DO UPDATE SET payload=excluded.payload,status=excluded.status,planned_date=excluded.planned_date,updated_at=excluded.updated_at').bind(note.slug,JSON.stringify(note),note.status,note.date,new Date().toISOString()).run();
    return json({ok:true,note});
  }catch{return json({error:'Your changes could not be saved. Please try again.'},503);}
}
