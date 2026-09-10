import type { Metadata } from 'next';
import Header from '@/components/site/header';
import Footer from '@/components/site/footer';
import { isEditor } from '@/lib/editorial';
import './globals.css';
export const metadata: Metadata = { metadataBase: new URL('https://agenda-flourishing.ardent-larch-2405.chatgpt.site'), title: {default:'Agenda:Flourishing — Turning knowledge into possibility', template:'%s · Agenda:Flourishing'}, description:'An independent, living agenda connecting science, education, design and communities to open pathways for human and planetary flourishing.', openGraph:{title:'Agenda:Flourishing',description:'Turning knowledge into possibility for human and planetary flourishing.',type:'website'},robots:{index:false,follow:false} };
export default async function RootLayout({children}:Readonly<{children:React.ReactNode}>){const editor=await isEditor();return <html lang="en"><body><Header editor={editor}/>{children}<Footer/></body></html>;}
