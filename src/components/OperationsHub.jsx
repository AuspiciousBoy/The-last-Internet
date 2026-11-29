import {useEffect,useState} from 'react';
import {Play,Lock,RotateCcw,Radio,Clock,Gauge,Trophy} from 'lucide-react';
import {useGame} from '../services/GameContext';
import {BOARD} from '../data/case01Data';
const N=14,IDX=[...Array(N).keys()],pos=i=>[45+(i%7)*85+((i*37)%23),45+Math.floor(i/7)*110+((i*53)%40)];
function Graph(){
const [off,setOff]=useState([]);
useEffect(()=>{const t=setInterval(()=>setOff(o=>{const on=IDX.filter(i=>!o.includes(i));return on.length<=2?[]:[...o,on[Math.floor(Math.random()*on.length)]]}),900);return()=>clearInterval(t)},[]);
const tog=i=>setOff(o=>o.includes(i)?o.filter(x=>x!==i):[...o,i]);
const E=IDX.flatMap(i=>[[i,(i+1)%N],[i,(i+3)%N]]);
return <div className="card p-3"><div className="flex justify-between lbl mb-1"><span className="text-cyan-500 flex gap-1 items-center"><Radio size={11}/>Online {N-off.length}</span><span className="text-red-500">Link lost {off.length}</span></div>
<svg viewBox="0 0 640 230" className="w-full">{E.map(([a,b],k)=>{const [x1,y1]=pos(a),[x2,y2]=pos(b),d=off.includes(a)||off.includes(b);return <line key={k} x1={x1} y1={y1} x2={x2} y2={y2} stroke={d?'#EF444433':'#06B6D455'} strokeDasharray={d?'3 4':''}/>})}
{IDX.map(i=>{const [x,y]=pos(i),d=off.includes(i);return <g key={i} onClick={()=>tog(i)} className="cursor-pointer"><circle cx={x} cy={y} r={d?6:8} fill={d?'#090D16':'#06B6D4'} stroke={d?'#EF4444':'#06B6D4'} strokeWidth="2"/>{d&&<text x={x} y={y+20} fontSize="8" textAnchor="middle" fill="#EF4444" fontFamily="JetBrains Mono">LINK LOST</text>}</g>})}</svg></div>}
export default function OperationsHub(){
const {s,dispatch}=useGame();const run=s.started&&!s.verdict;
const rows=[...BOARD,...s.board].sort((a,b)=>b.s-a.s).slice(0,6);
return <div className="min-h-screen grid-bg scan"><div className="max-w-6xl mx-auto p-6 space-y-8">
<header className="grid md:grid-cols-2 gap-8 items-center pt-8"><div>
<h1 className="font-mono text-4xl md:text-5xl font-extrabold tracking-tight">THE LAST INTERNET</h1>
<p className="text-slate-400 mt-3 text-lg">When the Internet disappeared, the truth remained online.</p>
<p className="text-sm text-slate-500 mt-4 max-w-md">Six surviving .net services. One countdown. Find out why the network collapsed before the last link goes dark.</p></div><Graph/></header>
<section><h2 className="font-mono text-sm text-slate-400 mb-3">Case files</h2><div className="grid md:grid-cols-3 gap-4">
<div className="card p-5 border-cyan-500/50"><div className="lbl text-cyan-500">Case #01 · playable</div><h3 className="text-xl font-semibold mt-1">Operation Blackout</h3>
<div className="text-xs font-mono text-slate-400 mt-3 space-y-1"><div>Difficulty: Medium</div><div>Est. time: 8-12 mins</div><div>6 active nodes</div></div>
<button className="btn btn-solid mt-5" onClick={()=>dispatch({t:'START'})}><Play size={12}/>{run?'Resume investigation':'Launch case'}</button></div>
<div className="card p-5 opacity-80"><div className="lbl flex gap-1 items-center">{s.solved?'Case #02 · unlocked, preview':<><Lock size={10}/>Case #02 · locked</>}</div><h3 className="text-xl font-semibold mt-1">The Submarine Cable Silence</h3><div className="text-xs font-mono text-slate-400 mt-3">Difficulty: Hard</div><p className="text-xs text-slate-500 mt-3">{s.solved?'Briefing received. Field data arrives in a later release.':'Unlocks after solving Case #01.'}</p></div>
<div className="card p-5 opacity-60"><div className="lbl flex gap-1 items-center"><Lock size={10}/>Case #03 · locked</div><h3 className="text-xl font-semibold mt-1">Ghost Protocol</h3><div className="text-xs font-mono text-slate-400 mt-3">Difficulty: Expert</div></div></div></section>
<section className="grid md:grid-cols-2 gap-4">
<div className="card p-5"><h2 className="font-mono text-sm text-slate-400 mb-3">Strategy rules</h2><ul className="space-y-2 text-sm text-slate-300">
<li className="flex gap-2"><Clock size={15} className="text-amber-500 shrink-0 mt-0.5"/>45:00 until shutdown. A wrong passphrase costs 90 seconds.</li>
<li className="flex gap-2"><Gauge size={15} className="text-cyan-500 shrink-0 mt-0.5"/>Bandwidth starts at 100%. Searches cost 3%, pings 10%, hints 15%, wrong guesses 10%.</li>
<li className="flex gap-2"><Trophy size={15} className="text-cyan-500 shrink-0 mt-0.5"/>Rank S to C is scored on time left (30), bandwidth left (25), evidence accuracy (35) and hints used (10).</li></ul></div>
<div className="card p-5"><h2 className="font-mono text-sm text-slate-400 mb-3">Top investigators</h2><table className="w-full text-sm font-mono"><tbody>{rows.map((r,i)=><tr key={i} className={`border-t border-slate-800 ${r.n==='You'?'text-cyan-400':'text-slate-300'}`}><td className="py-1.5 w-8 text-slate-500">{i+1}</td><td>{r.n}</td><td className="text-right">{r.s}</td><td className="text-right w-10">{r.r}</td></tr>)}</tbody></table></div></section>
<footer className="pb-8"><button className="btn" onClick={()=>{if(confirm('Reset all progress?'))dispatch({t:'RESET'})}}><RotateCcw size={12}/>Reset run</button></footer></div></div>}
