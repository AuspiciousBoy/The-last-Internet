import {useState} from 'react';
import {Crosshair} from 'lucide-react';
import {useGame} from '../services/GameContext';
import {NODES,EDGES} from '../data/case01Data';
import {PinBtn,SiteHead} from '../components/ui';
export default function MapsNet(){
const {s,nav,act}=useGame();const [m,setM]=useState('');const id=s.paths.maps.split('/')[2];const n=NODES.find(x=>x.id===id);
const by=Object.fromEntries(NODES.map(x=>[x.id,x]));const pinged=n&&s.pinged.includes(n.id);
const ping=async()=>{const r=await act('spendBandwidth','ping',n.id);setM(r.ok?'':r.msg)};
return <div className="p-6 max-w-5xl mx-auto"><SiteHead name="maps" sub="infrastructure map · ping costs 10%"/>
<div className="grid lg:grid-cols-[1fr_320px] gap-4">
<div className="card p-2"><svg viewBox="0 0 700 330" className="w-full">
{EDGES.map(([a,b],i)=><line key={i} x1={by[a].x} y1={by[a].y} x2={by[b].x} y2={by[b].y} stroke="#06B6D433" strokeDasharray="4 4"/>)}
{NODES.map(x=>{const on=x.id===id,p=s.pinged.includes(x.id);return <g key={x.id} onClick={()=>{setM('');nav('maps','/node/'+x.id)}} className="cursor-pointer">
<circle cx={x.x} cy={x.y} r={on?16:11} fill="#090D16" stroke={x.id==='hx07'?'#F59E0B':'#06B6D4'} strokeWidth="2"/><circle cx={x.x} cy={x.y} r="4" fill={p?'#06B6D4':'#334155'}/>
<text x={x.x} y={x.y+28} fontSize="10" textAnchor="middle" fill="#94a3b8" fontFamily="JetBrains Mono">{x.name}</text></g>})}</svg></div>
<div className="card p-4">{!n?<p className="text-sm text-slate-500">Select a node to read its telemetry.</p>:<>
<div className="lbl">{n.kind}</div><h2 className="font-semibold">{n.name}</h2>
<pre className="mt-3 text-xs font-mono text-slate-300 whitespace-pre-wrap">{n.log.join('\n')}</pre>
<div className="flex flex-wrap gap-2 mt-3">{n.free.map(c=><PinBtn key={c} id={c}/>)}</div>
<button className="btn btn-solid mt-4" disabled={pinged} onClick={ping}><Crosshair size={12}/>{pinged?'Pinged':'Ping node (-10%)'}</button>
{m&&<p className="mt-2 text-xs font-mono text-red-500">{m}</p>}
{pinged&&<div className="mt-4 border-t border-slate-700 pt-3 text-xs font-mono space-y-1"><div className="text-cyan-400">COORDS {n.hid.c}</div><div className="text-cyan-400">ENGINEER {n.hid.e}</div><div className="text-amber-500 whitespace-pre-wrap">{n.hid.l}</div>
<div className="flex flex-wrap gap-2 pt-2">{n.ping.map(c=><PinBtn key={c} id={c}/>)}</div></div>}</>}</div></div></div>}
