import {useState} from 'react';
import {Briefcase,Link2,Lightbulb} from 'lucide-react';
import {useGame} from '../services/GameContext';
import {CLUES,TYPES} from '../data/case01Data';
export default function EvidenceDrawer(){
const {s,act}=useGame();const [tab,setTab]=useState('locker');const [sel,setSel]=useState([]);const [m,setM]=useState(null);
const tog=id=>setSel(x=>x.includes(id)?x.filter(i=>i!==id):x.length<2?[...x,id]:[x[1],id]);
const xref=async()=>{const r=await act('combineClues',...sel);setM(r);if(r.ok)setSel([])};
const hint=async()=>{const r=await act('spendBandwidth','hint');setM(r.ok?null:r)};
const T=[['locker','Locker',Briefcase],['synth','Link',Link2],['hints','Hints',Lightbulb]];
return <aside className="w-80 max-w-full h-full flex flex-col bg-ink border-l border-slate-800">
<div className="flex border-b border-slate-800">{T.map(([k,l,I])=><button key={k} onClick={()=>{setTab(k);setM(null)}} className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-mono ${tab===k?'text-cyan-400 border-b-2 border-cyan-500':'text-slate-500'}`}><I size={13}/>{l}</button>)}</div>
<div className="flex-1 overflow-auto p-3 space-y-3">
{tab==='locker'&&(s.clues.length?TYPES.map(t=>{const c=s.clues.filter(i=>CLUES[i].type===t);return c.length>0&&<div key={t}><div className="lbl mb-1">{t}</div>{c.map(i=><div key={i} className="card p-2.5 mb-1.5"><div className="text-sm font-semibold">{CLUES[i].title}</div><div className="text-xs text-slate-400 mt-0.5">{CLUES[i].text}</div></div>)}</div>}):<p className="text-sm text-slate-500">No clues yet. Pin evidence from any site.</p>)}
{tab==='synth'&&<><p className="text-xs text-slate-400">Select two clues, then cross-reference them.</p>
{s.clues.map(i=><button key={i} onClick={()=>tog(i)} className={`w-full text-left text-xs p-2 rounded border ${sel.includes(i)?'border-cyan-500 bg-cyan-500/10':'border-slate-700'}`}>{CLUES[i].title}</button>)}
<button className="btn btn-solid w-full justify-center" disabled={sel.length!==2} onClick={xref}>Cross-reference</button>
{m&&<p className={`text-xs font-mono ${m.ok?'text-cyan-400':'text-amber-500'}`}>{m.msg}</p>}</>}
{tab==='hints'&&<><p className="text-xs text-slate-400">A hint reads your progress. Each one costs 15% bandwidth and lowers your rank.</p>
<button className="btn btn-solid w-full justify-center" onClick={hint}>Request hint (-15%)</button>
{m&&!m.ok&&<p className="text-xs font-mono text-red-500">{m.msg}</p>}
{[...s.hintLog].reverse().map((h,i)=><div key={i} className="card p-2.5 text-xs text-amber-500">{h}</div>)}</>}
</div></aside>}
