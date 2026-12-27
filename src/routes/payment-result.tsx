import { createFileRoute, Link } from '@tanstack/react-router';
import { ShieldCheck, Clock3 } from 'lucide-react';
import { Header,Footer,Sharing,pageMeta } from '@/components/campaign-ui';
export const Route=createFileRoute('/payment-result')({head:()=>pageMeta('Payment verification','Your contribution is counted only after payment verification.'),component:Result});
function Result(){return <><Header/><main className="wrap result-page"><Clock3 size={40}/><h1>Let’s verify your contribution.</h1><p>No verified payment is available. Payment methods are currently awaiting connection and testing.</p><div className="result-note"><ShieldCheck size={18}/> An unverified payment is never shown as successful.</div><Link to="/pay" className="button">Retry contribution</Link><Link to="/" className="text-link">Back to homepage</Link><Sharing/></main><Footer/></>}
