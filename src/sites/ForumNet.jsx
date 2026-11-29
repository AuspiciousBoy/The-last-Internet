import {Lock,Users} from 'lucide-react';
import {useGame} from '../services/GameContext';
import {THREADS} from '../data/case01Data';
import {PinBtn,PassGate,Wrap,SiteHead} from '../components/ui';
export default function ForumNet(){
const {s,nav,secure}=useGame();const tid=s.paths.forum.split('/')[2];const t=THREADS.find(x=>x.id===tid);
const open=x=>{if(x.locked&&!s.unlocked.includes('forum'))secure('forum');nav('forum','/t/'+x.id)};
return <Wrap><SiteHead name="forum" sub="underground board"/>
<div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-4"><Users size={13}/>1 USER ONLINE</div>
{!t?<div className="space-y-2">{THREADS.map(x=><button key={x.id} onClick={()=>open(x)} className="card w-full text-left p-4 flex items-center justify-between hover:border-cyan-500/50">
<div><div className="font-semibold flex items-center gap-2">{x.locked&&!s.unlocked.includes('forum')&&<Lock size={13} className="text-amber-500"/>}{x.title}</div><div className="text-xs font-mono text-slate-500 mt-1">@{x.user} · {x.time}</div></div><span className={`lbl ${x.locked?'text-amber-500':''}`}>{x.cat}</span></button>)}</div>
:<div><button className="btn mb-4" onClick={()=>nav('forum','/')}>Back to threads</button>
{t.locked&&!s.unlocked.includes('forum')?<PassGate id="forum" label="Private thread. Operator token required."/>
:<div className="card p-5"><div className="lbl">{t.cat} · @{t.user} · {t.time}</div><h2 className="text-lg font-semibold mt-1">{t.title}</h2><p className="mt-3 text-slate-300 leading-relaxed max-w-prose">{t.body}</p>
<div className="flex flex-wrap gap-2 mt-4">{(t.clues||[]).map(c=><PinBtn key={c} id={c}/>)}</div></div>}</div>}</Wrap>}
