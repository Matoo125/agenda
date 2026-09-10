'use client';
import { readJson } from '@/lib/http';
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
export default function Newsletter() {
  const [state,setState] = useState(''); const [busy,setBusy] = useState(false);
  return <form className="newsletter" onSubmit={async(e)=>{ e.preventDefault(); setBusy(true); const f=e.currentTarget; const data=Object.fromEntries(new FormData(f)); try { const r=await fetch('/api/submissions',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,kind:'newsletter'})}); if(!r.ok) throw new Error((await readJson<{error?:string}>(r)).error); setState('You’re on the list. Thank you for staying connected.'); f.reset(); }catch(err){ setState(err instanceof Error?err.message:'Please try again.'); }finally{setBusy(false);} }}>
    <label htmlFor="newsletter-email">Stay close to the agenda</label><p>New field notes, useful connections and invitations.</p>
    <div className="newsletter-input"><input id="newsletter-email" name="email" type="email" placeholder="Your email address" maxLength={254} required autoComplete="email"/><button aria-label="Join the updates list" disabled={busy}>{busy ? 'Saving…' : <ArrowRight/>}</button></div>
    <label className="consent"><input type="checkbox" name="consent" required/>I’d like to receive updates from Agenda:Flourishing.</label>
    <input className="honeypot" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"/>
    <p className="form-message" role="status">{state}</p>
  </form>;
}
