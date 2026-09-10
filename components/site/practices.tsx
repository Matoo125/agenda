'use client';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { practices } from '@/lib/content';
export default function Practices(){return <Accordion className="practice-list">{practices.map((p,i)=><AccordionItem className="practice-item" key={p.title}><AccordionTrigger className="practice-trigger"><span className="practice-number">0{i+1}</span><span><strong>{p.title}</strong><span>{p.text}</span></span></AccordionTrigger><AccordionContent className="practice-detail"><p><b>What we can create together</b><br/>{p.outputs}</p><a href={`/collaborate?interest=${encodeURIComponent(p.title)}`}>Explore this collaboration ↗</a></AccordionContent></AccordionItem>)}</Accordion>;}
