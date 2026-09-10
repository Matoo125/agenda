'use client';
import { readJson } from '@/lib/http';
import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { NativeSelect } from '@/components/ui/native-select';
import { Checkbox } from '@/components/ui/checkbox';
import { practices } from '@/lib/content';
export default function ContactForm({kind,interest='General conversation'}:{kind:'question'|'collaboration';interest?:string}){
  const [message,setMessage]=useState('');const [busy,setBusy]=useState(false);const [done,setDone]=useState(false);
  if(done)return <div className="form-success" role="status"><Check size={34}/><h2>Thank you for<br/>opening a conversation.</h2><p>{kind==='question'?'Your question is saved for Daniela to review. It will not appear publicly without editorial review and your permission.':'Your enquiry is saved for Daniela to review. The next step is a conversation about your context and what could be useful.'}</p><button className="text-link" onClick={()=>{setDone(false);setMessage('');}}>Send another {kind==='question'?'question':'enquiry'} <ArrowUpRight size={18}/></button><a className="text-link" href="/#explore">Explore the field notes <ArrowUpRight size={18}/></a></div>;
  return <form className="contact-form" onSubmit={async(e)=>{e.preventDefault();setBusy(true);setMessage('');const data=Object.fromEntries(new FormData(e.currentTarget));try{const response=await fetch('/api/submissions',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,kind})});const result=await readJson<{error?:string}>(response);if(!response.ok)throw new Error(result.error);setDone(true);}catch(error){setMessage(error instanceof Error?error.message:'Please try again.');}finally{setBusy(false);}}}>
    <div className="form-row"><label>Your name<Input name="name" autoComplete="name" maxLength={120} required/></label><label>Email address<Input name="email" type="email" autoComplete="email" maxLength={254} required/></label></div>
    <label>{kind==='question'?'I’m exploring…':'I’m interested in…'}<NativeSelect name="interest" defaultValue={interest}>{['General conversation',...(kind==='question'?['Human flourishing','Education & learning','Work & organisations','AI for Human Flourishing','Deeply Human Summit','Communities & the living world']:practices.map(p=>p.title))].map(x=><option key={x}>{x}</option>)}</NativeSelect></label>
    <label>{kind==='question'?'Your question or observation':'What are you working on?'}<Textarea name="message" rows={7} minLength={10} maxLength={4000} required placeholder={kind==='question'?'A question, a challenge, or a connection you think is worth exploring…':'Tell us a little about your context, the people involved and what you hope might become possible…'}/></label>
    <label className="consent"><Checkbox name="consent" required/><span>I agree that Agenda:Flourishing may store my details and contact me about this {kind==='question'?'question':'enquiry'}. <a href="/privacy">How your information is used</a>.</span></label>
    {kind==='question'&&<label className="consent"><Checkbox name="publicationConsent"/><span>You may adapt my question anonymously for a public editorial response. (Optional)</span></label>}
    <input className="honeypot" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"/>
    <p className="form-message" role="alert">{message}</p><button className="primary-button" disabled={busy}>{busy?'Saving…':kind==='question'?'Share your question':'Send your enquiry'} <ArrowUpRight size={19}/></button>
    <p className="form-footnote">Read and considered by Daniela. This is a conversation with a person.</p>
  </form>;
}
