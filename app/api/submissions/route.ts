import { getDb } from '@/lib/db';
const json=(data: unknown,status=200)=>Response.json(data,{status});
export async function POST(request: Request){
  if(request.headers.get('origin')!==new URL(request.url).origin) return json({error:'Please submit from this website.'},403);
  if(Number(request.headers.get('content-length')||0)>16000) return json({error:'Please keep your message under 4,000 characters.'},413);
  let data: Record<string,unknown>;
  try { const raw=await request.text(); if(raw.length>16000) return json({error:'Your message is too long.'},413); data=JSON.parse(raw); }catch{return json({error:'Please check your details and try again.'},400);}
  if(!data||typeof data!=='object') return json({error:'Please check your details.'},400);
  if(data.website) return json({ok:true});
  const kind=String(data.kind||''); const email=String(data.email||'').trim().toLowerCase();
  if(!['question','collaboration','newsletter'].includes(kind)||!/^\S+@\S+\.\S+$/.test(email)||email.length>254||!['on',true].includes(data.consent as boolean|string)) return json({error:'Please add a valid email and confirm your consent.'},400);
  try {
    const db=getDb(); const now=new Date().toISOString();
    if(kind==='newsletter'){await db.prepare('INSERT INTO subscribers (email, consent_at) VALUES (?, ?) ON CONFLICT(email) DO NOTHING').bind(email,now).run();return json({ok:true});}
    const name=String(data.name||'').trim(); const message=String(data.message||'').trim(); const interest=String(data.interest||'General conversation').trim();
    if(!name||name.length>120||message.length<10||message.length>4000||interest.length>160) return json({error:'Please add your name and a message between 10 and 4,000 characters.'},400);
    const count=await db.prepare("SELECT count(*) as total FROM submissions WHERE email = ? AND created_at > ?").bind(email,new Date(Date.now()-86400000).toISOString()).first<{total:number}>();
    if((count?.total||0)>=10) return json({error:'We have your recent messages. Please try again tomorrow.'},429);
    await db.prepare('INSERT INTO submissions (id,kind,name,email,interest,message,consent,publication_consent,status,created_at) VALUES (?,?,?,?,?,?,?,?,?,?)').bind(crypto.randomUUID(),kind,name,email,interest,message,1,data.publicationConsent==='on'?1:0,'new',now).run();
    return json({ok:true});
  }catch{return json({error:'We could not save your message. Your text is still here—please try again.'},503);}
}
