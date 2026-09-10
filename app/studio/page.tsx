import type { Metadata } from 'next';
import { isEditor } from '@/lib/editorial';
import Studio from '@/components/site/studio';
export const dynamic='force-dynamic';
export const metadata:Metadata={title:'Editorial studio',robots:{index:false,follow:false}};
export default async function StudioPage(){if(!await isEditor())return <main id="main" className="page-intro"><p className="kicker">Editorial studio</p><h1>A space for<br/><em>the editor.</em></h1><p>This studio is available to the site owner. Open the private site with the owner’s signed-in account.</p><a className="primary-button" href="/">Return to the agenda ↗</a></main>;return <main id="main" className="studio-page"><div className="studio-heading"><div><p className="kicker">Your editorial desk</p><h1>Keep the agenda <em>alive.</em></h1></div><a className="text-link" href="/">View the website ↗</a></div><Studio/></main>;}
