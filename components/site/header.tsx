'use client';
import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
export function BrandMark() { return <span className="brand-mark" aria-hidden="true"><i/><i/><i/></span>; }
export default function Header({editor = false}: {editor?: boolean}) {
  const [open, setOpen] = useState(false);
  useEffect(() => { const close = (e: KeyboardEvent) => { if(e.key === 'Escape') setOpen(false); }; window.addEventListener('keydown',close); return () => window.removeEventListener('keydown',close); },[]);
  return <><a href="#main" className="skip-link">Skip to content</a><header className="site-header">
    <a className="brand" href="/" aria-label="Agenda:Flourishing, home"><BrandMark/><span>Agenda:Flourishing</span></a>
    <nav className={open ? 'nav open' : 'nav'} id="primary-nav" aria-label="Primary navigation">
      <a href="/#agenda" onClick={()=>setOpen(false)}>The agenda</a><a href="/#explore" onClick={()=>setOpen(false)}>Explore</a><a href="/#ecosystem" onClick={()=>setOpen(false)}>Ecosystem</a><a href="/about" onClick={()=>setOpen(false)}>About</a>
      {editor && <a href="/studio">Studio</a>}<a className="nav-cta" href="/collaborate">Collaborate <ArrowUpRight size={16}/></a>
    </nav>
    <button className="menu-button" onClick={()=>setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="primary-nav">{open ? <X/> : <Menu/>}</button>
  </header></>;
}
