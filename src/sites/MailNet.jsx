import {Inbox,Lock,Unlock} from 'lucide-react';
import {useGame} from '../services/GameContext';
import {MAIL} from '../data/case01Data';
import {PinBtn,PassGate,SiteHead} from '../components/ui';
export default function MailNet(){
const {s,nav,secure}=useGame();const [,box='inbox',mid]=s.paths.mail.split('/');
const ok=s.unlocked.includes('mail');const locked=box==='vance'&&!ok;
const list=MAIL.filter(m=>m.box===box);const m=list.find(x=>x.id===mid);
const pick=b=>{if(b==='vance'&&!ok)secure('mail');nav('mail','/'+b)};
return <div className="p-6 max-w-5xl mx-auto"><SiteHead name="mail" sub="recovered webmail"/>
<div className="grid md:grid-cols-[170px_240px_1fr] gap-3">
<div className="space-y-1">{[['inbox','Inbox',Inbox],['vance','M. Vance',ok?Unlock:Lock]].map(([b,l,I])=><button key={b} onClick={()=>pick(b)} className={`w-full flex items-center gap-2 px-3 py-2 rounded text-sm font-mono ${box===b?'bg-cyan-500/10 text-cyan-400':'text-slate-400 hover:bg-panel'}`}><I size={14}/>{l}</button>)}</div>
{locked?<div className="md:col-span-2"><PassGate id="mail" label="M. Vance mailbox is locked."/></div>:<>
<div className="card divide-y divide-slate-800">{list.map(x=><button key={x.id} onClick={()=>nav('mail',`/${box}/${x.id}`)} className={`w-full text-left p-3 ${mid===x.id?'bg-cyan-500/10':'hover:bg-ink/60'}`}><div className="text-xs font-mono text-slate-500 truncate">{x.from}</div><div className={`text-sm truncate ${x.corrupt?'text-amber-500':''}`}>{x.subj}</div></button>)}</div>
<div className="card p-5 min-h-48">{m?<><div className="lbl">{m.time} · {m.from}</div><h2 className="font-semibold mt-1">{m.subj}</h2><p className={`mt-3 leading-relaxed ${m.corrupt?'font-mono text-amber-500/80':'text-slate-300'}`}>{m.body}</p><div className="flex flex-wrap gap-2 mt-4">{(m.clues||[]).map(c=><PinBtn key={c} id={c}/>)}</div></>:<p className="text-sm text-slate-500">Select a message.</p>}</div></>}</div></div>}
