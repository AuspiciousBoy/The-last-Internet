import {useState} from 'react';
import {Search} from 'lucide-react';
import {useGame} from '../services/GameContext';
import {SUGGEST} from '../data/case01Data';
import {PinBtn,Wrap,SiteHead} from '../components/ui';
export default function SearchNet(){
const {act,nav}=useGame();const [q,setQ]=useState('');const [res,setRes]=useState(null);const [f,setF]=useState('All');const [msg,setMsg]=useState('');
const run=async t=>{setQ(t);const r=await act('searchQuery',t);if(!r.ok){setMsg(r.msg);return}setMsg('');setRes(r.results)};
const list=(res||[]).filter(e=>f==='All'||e.tag===f);
return <Wrap><SiteHead name="search" sub="index degraded · each query costs 3% bandwidth"/>
<form onSubmit={e=>{e.preventDefault();run(q)}} className="flex gap-2"><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search the surviving index" className="flex-1 bg-panel border border-slate-600 rounded-md px-4 py-2.5 font-mono text-sm outline-none focus:border-cyan-500"/><button className="btn btn-solid px-5"><Search size={14}/>Search</button></form>
<div className="flex flex-wrap gap-2 mt-3">{SUGGEST.map(t=><button key={t} onClick={()=>run(t)} className="text-xs font-mono px-2.5 py-1 rounded-full border border-slate-600 text-slate-300 hover:border-cyan-500 hover:text-cyan-400">{t}</button>)}</div>
<div className="flex gap-4 mt-5 border-b border-slate-800">{['All','Cached','Leaked'].map(t=><button key={t} onClick={()=>setF(t)} className={`pb-2 text-sm font-mono ${f===t?'text-cyan-400 border-b-2 border-cyan-500':'text-slate-500'}`}>{t}</button>)}</div>
{msg&&<p className="mt-3 text-sm font-mono text-red-500">{msg}</p>}
{res&&!list.length&&<p className="mt-4 text-sm text-slate-500">No results in this filter. Try another keyword.</p>}
<div className="mt-4 space-y-3">{list.map(e=><div key={e.id} className={`card p-4 ${e.locked?'border-red-500/40':''}`}>
<div className="flex justify-between gap-3"><button onClick={()=>!e.locked&&nav(e.site,e.path)} className={`text-left font-semibold ${e.locked?'text-red-500 font-mono':'text-cyan-400 hover:underline'}`}>{e.title}</button><span className="lbl shrink-0">{e.tag}</span></div>
<p className="text-sm text-slate-300 mt-1">{e.snip}</p>
<div className="flex gap-4 mt-2 text-[10px] font-mono text-slate-500"><span>{e.site}.net</span><span>relevance {e.rel}%</span><span className={e.corr>50?'text-amber-500':''}>corruption {e.corr}%</span></div>
{!!e.clues?.length&&<div className="flex flex-wrap gap-2 mt-3">{e.clues.map(c=><PinBtn key={c} id={c}/>)}</div>}</div>)}</div></Wrap>}
