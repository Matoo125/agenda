'use client';
import { useEffect, useMemo, useState } from 'react';
import { flushSync } from 'react-dom';
import { NativeSelect } from '@/components/ui/native-select';
import { Search, X } from 'lucide-react';
import { formats, type Note } from '@/lib/content';
import NoteCard from './note-card';
import { searchNotes } from '@/lib/field-search';
export default function Explore({notes}: {notes: Note[]}) {
  const [filter,setFilter]=useState('All'); const [query,setQuery]=useState(''); const [sector,setSector]=useState('All sectors'); const [audience,setAudience]=useState('All audiences');
  const visible=useMemo(()=>searchNotes(notes,query,filter,sector,audience),[notes,filter,query,sector,audience]);
  function clear(){setFilter('All');setQuery('');setSector('All sectors');setAudience('All audiences');}
  useEffect(()=>{
    type Context={registerTool:(tool:{name:string;title:string;description:string;inputSchema:object;annotations:object;execute:(input:unknown)=>unknown},options:{signal:AbortSignal})=>unknown};
    const context=(document as Document & {modelContext?:Context}).modelContext;
    if(!context?.registerTool)return;
    const lifecycle=new AbortController();
    try{Promise.resolve(context.registerTool({name:'search_field_notes',title:'Search the field notes',description:'Search the published field notes and update the visible search and type filter. Returns matching titles and page links. Does not submit a question or change published content.',inputSchema:{type:'object',properties:{query:{type:'string',maxLength:200},type:{type:'string',enum:[...formats]}},additionalProperties:false},annotations:{readOnlyHint:false,untrustedContentHint:true},execute(input){
      if(!input||typeof input!=='object'||Array.isArray(input))throw new Error('Provide a search object.');
      const v=input as {query?:unknown;type?:unknown};
      if(Object.keys(v).some(k=>!['query','type'].includes(k))||(v.query!==undefined&&(typeof v.query!=='string'||v.query.length>200))||(v.type!==undefined&&!formats.includes(v.type as typeof formats[number])))throw new Error('Use a search of up to 200 characters and a supported content type.');
      const q=(v.query||'') as string,t=(v.type||'All') as string;
      const matches=searchNotes(notes,q,t);
      flushSync(()=>{setQuery(q);setFilter(t);setSector('All sectors');setAudience('All audiences');});
      return {count:matches.length,notes:matches.map(n=>({title:n.title,type:n.type,href:`/notes/${n.slug}`}))};
    }},{signal:lifecycle.signal})).catch(()=>{});}catch{}
    return ()=>lifecycle.abort();
  },[notes]);
  return <><div className="explore-tools"><div className="filters" role="group" aria-label="Filter by content type">{formats.map(f=><button key={f} aria-pressed={filter===f} className={filter===f?'active':''} onClick={()=>setFilter(f)}>{f}</button>)}</div><label className="search-box"><Search size={18}/><span className="sr-only">Search field notes by title, topic or theme</span><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Find a connection…"/></label></div>
    <div className="filter-details"><label><span>Sector</span><NativeSelect value={sector} onChange={e=>setSector(e.target.value)}>{['All sectors',...new Set(notes.map(n=>n.sector))].map(s=><option key={s}>{s}</option>)}</NativeSelect></label><label><span>For</span><NativeSelect value={audience} onChange={e=>setAudience(e.target.value)}>{['All audiences',...new Set(notes.map(n=>n.audience))].map(s=><option key={s}>{s}</option>)}</NativeSelect></label><span className="result-count" role="status">{visible.length} {visible.length===1?'note':'notes'}</span>{(filter!=='All'||query||sector!=='All sectors'||audience!=='All audiences')&&<button className="reset-filters" onClick={clear}>Reset <X size={14}/></button>}</div>
    <div className="notes-grid">{visible.map(note=><NoteCard key={note.slug} note={note}/>)}</div>{visible.length===0&&<div className="empty-state"><h3>A connection still to be made.</h3><p>Try another word or open up your filters.</p><button className="primary-button" onClick={clear}>Show all field notes</button></div>}</>;
}
