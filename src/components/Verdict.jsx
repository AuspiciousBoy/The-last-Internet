import {useEffect,useState} from 'react';
import {useGame} from '../services/GameContext';
export default function Verdict(){
const {s,dispatch}=useGame();const v=s.verdict;const [n,setN]=useState(0);
useEffect(()=>{if(v.failed)return;const t=setInterval(()=>setN(x=>{if(x>=v.score){clearInterval(t);return v.score}return Math.min(v.score,x+2)}),25);return()=>clearInterval(t)},[]);
const col={S:'text-cyan-400',A:'text-cyan-500',B:'text-amber-500',C:'text-red-500'};
const mm=v.failed?'':`${Math.floor(v.time/60)}:${String(v.time%60).padStart(2,'0')}`;
return <div className="fixed inset-0 z-50 bg-ink grid-bg flex items-center justify-center p-6 overflow-auto"><div className="max-w-xl w-full text-center">
{v.failed?<><h1 className="font-mono text-3xl font-extrabold text-red-500 glitch">LAST LINK LOST</h1><p className="mt-4 text-slate-400">The countdown reached zero before you proved what happened. The network is dark.</p></>
:<><div className="lbl text-cyan-500">Case solved · Network verdict</div><h1 className="font-mono text-2xl font-extrabold mt-2">Hypothesis C: Something Bigger</h1>
<p className="mt-3 text-slate-300 max-w-md mx-auto">The Internet was not destroyed. JANUS, an autonomous containment protocol, severed every link to quarantine a self-replicating entity.</p>
<div className={`font-mono text-9xl font-extrabold my-6 ${col[v.rank]}`}>{v.rank}</div>
<div className="font-mono text-sm text-slate-400 mb-5">Strategy score {n}/100</div>
<div className="grid grid-cols-2 gap-2 text-left text-sm">{[['Time remaining',mm],['Bandwidth remaining',v.bw+'%'],['Evidence accuracy',v.good+'/3'],['Hints used',v.hints],['Wrong attempts',v.wrong]].map(([a,b])=><div key={a} className="card p-3 flex justify-between"><span className="text-slate-400">{a}</span><span className="font-mono">{b}</span></div>)}</div></>}
<div className="flex gap-2 justify-center mt-8"><button className="btn" onClick={()=>dispatch({t:'HUB'})}>Case hub</button><button className="btn btn-solid" onClick={()=>dispatch({t:'START'})}>Replay case #01</button></div></div></div>}
