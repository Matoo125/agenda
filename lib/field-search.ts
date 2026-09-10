import type {Note} from './content';
export function searchNotes(notes:Note[],query='',type='All',sector='All sectors',audience='All audiences') {
 const q=query.trim().toLowerCase();
 return notes.filter(n=>(type==='All'||n.type===type)&&(sector==='All sectors'||n.sector===sector)&&(audience==='All audiences'||n.audience===audience)&&(!q||`${n.title} ${n.summary} ${n.theme} ${n.sector} ${n.collection}`.toLowerCase().includes(q)));
}
