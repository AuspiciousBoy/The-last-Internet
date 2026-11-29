import {useState} from 'react';
import {Pin,Check,Lock,KeyRound} from 'lucide-react';
import {useGame} from '../services/GameContext';
import {CLUES} from '../data/case01Data';
export const PinBtn=({id})=>{const {s,act}=useGame();const on=s.clues.includes(id);
return <button className="btn" disabled={on} onClick={()=>act('pinClue',id)}>{on?<Check size={12}/>:<Pin size={12}/>}{on?'Pinned':'Pin'}: {CLUES[id].title}</button>};
export function PassGate({id,label}){const {act}=useGame();const [v,setV]=useState('');const [m,setM]=useState(null);
const go=async e=>{e.preventDefault();setM(await act('unlockNode',id,v))};
return <form onSubmit={go} className="card p-5 max-w-md border-amber-500/40"><div className="flex items-center gap-2 text-amber-500 font-mono text-sm"><Lock size={14}/>{label}</div>
<div className="mt-3 flex gap-2"><input autoFocus value={v} onChange={e=>setV(e.target.value)} placeholder="passphrase" className="flex-1 bg-ink border border-slate-600 rounded px-3 py-1.5 font-mono text-sm outline-none focus:border-cyan-500"/><button className="btn btn-solid"><KeyRound size={12}/>Unlock</button></div>
{m&&!m.ok&&<p className="mt-2 text-xs font-mono text-red-500">{m.msg}</p>}</form>}
export const Wrap=({children})=><div className="p-6 max-w-4xl mx-auto">{children}</div>;
export const SiteHead=({name,sub})=><div className="flex items-baseline justify-between border-b border-slate-700 pb-3 mb-4"><h1 className="font-mono text-2xl font-extrabold text-cyan-500">{name}<span className="text-slate-500">.net</span></h1><span className="text-xs font-mono text-slate-500">{sub}</span></div>;
