'use client';
export default function Error({reset}:{reset:()=>void}){return <main id="main" className="page-intro"><p className="kicker">A brief interruption</p><h1>Let’s try<br/><em>that again.</em></h1><p>This page could not load. Please try again in a moment.</p><button className="primary-button" onClick={reset}>Try again</button></main>;}
