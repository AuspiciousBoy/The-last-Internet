import {useState} from 'react';
import {Folder,FileText,FileLock2,Send} from 'lucide-react';
import {useGame} from '../services/GameContext';
import {DRIVE_PUBLIC,FINAL,HYP,CLUES} from '../data/case01Data';
import {PinBtn,PassGate,SiteHead} from '../components/ui';
function Terminal(){
const {s,act}=useGame();const [h,setH]=useState('');const [pick,setPick]=useState([]);const [m,setM]=useState(null);
const tog=id=>setPick(p=>p.includes(id)?p.filter(x=>x!==id):p.length<3?[...p,id]:p);
return <div className="card p-5 mt-6 border-cyan-500/40"><div className="font-mono text-sm text-cyan-400">/final_evidence submission terminal</div>
<div className="grid md:grid-cols-3 gap-2 mt-3">{Object.entries(HYP).map(([k,v])=><button key={k} onClick={()=>setH(k)} className={`text-left p-3 rounded border text-sm ${h===k?'border-cyan-500 bg-cyan-500/10':'border-slate-700 hover:border-slate-500'}`}><div className="font-mono text-xs text-slate-500">Hypothesis {k}</div><div className="font-semibold">{v.t}</div><div className="text-xs text-slate-400 mt-1">{v.d}</div></button>)}</div>
<div className="lbl mt-4">Select 3 supporting clues ({pick.length}/3)</div>
<div className="grid md:grid-cols-2 gap-1 mt-2 max-h-52 overflow-auto">{s.clues.map(id=><label key={id} className={`flex gap-2 items-start p-2 rounded text-xs cursor-pointer ${pick.includes(id)?'bg-cyan-500/10':'hover:bg-ink'}`}><input type="checkbox" checked={pick.includes(id)} onChange={()=>tog(id)} className="mt-0.5"/><span>{CLUES[id].title}</span></label>)}</div>
<button className="btn btn-solid mt-4" onClick={async()=>setM(await act('submitDeduction',h,pick))}><Send size={12}/>Submit deduction</button>
{m&&!m.ok&&<p className="mt-2 text-xs font-mono text-red-500">{m.msg}</p>}</div>}
export default function DriveNet(){
const {s,nav}=useGame();const p=s.paths.drive;const [f,setF]=useState(null);const done=s.unlocked.includes('file');
return <div className="p-6 max-w-4xl mx-auto"><SiteHead name="drive" sub={p}/>
{p!=='/'&&<button className="btn mb-4" onClick={()=>nav('drive','/')}>Up to /</button>}
{p==='/'&&<div className="space-y-2">{['public','final_evidence'].map(d=><button key={d} onClick={()=>nav('drive','/'+d)} className="card w-full p-4 flex items-center gap-3 hover:border-cyan-500/50 font-mono text-sm"><Folder size={16} className="text-amber-500"/>{d}</button>)}</div>}
{p==='/public'&&<div className="space-y-2">{DRIVE_PUBLIC.map(x=><div key={x.n} className="card p-4"><button onClick={()=>setF(f===x.n?null:x.n)} className="flex items-center gap-3 font-mono text-sm"><FileText size={16}/>{x.n}</button>{f===x.n&&<pre className="mt-3 text-xs text-slate-300 whitespace-pre-wrap">{x.b}</pre>}</div>)}</div>}
{p==='/final_evidence'&&<div><div className="card p-4 flex items-center gap-3 font-mono text-sm"><FileLock2 size={16} className={done?'text-cyan-500':'text-red-500'}/>{FINAL.name}<span className="lbl ml-auto">{done?'decrypted':'encrypted'}</span></div>
{!done?<div className="mt-4"><PassGate id="file" label="Enter the decryption key."/></div>:<div className="card p-4 mt-4"><pre className="text-xs text-cyan-300 whitespace-pre-wrap leading-6">{FINAL.plain.join('\n')}</pre><div className="mt-3"><PinBtn id="c_final"/></div></div>}
<Terminal/></div>}</div>}
