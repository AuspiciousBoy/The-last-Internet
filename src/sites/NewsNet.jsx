import {useGame} from '../services/GameContext';
import {NEWS} from '../data/case01Data';
import {PinBtn,Wrap,SiteHead} from '../components/ui';
export default function NewsNet(){
const {s}=useGame();
return <Wrap><SiteHead name="news" sub="archive · 5 fragments recovered"/>
<div className="space-y-4">{NEWS.map(a=><article key={a.id} className="card p-5">
<div className="lbl">{a.time}</div><h2 className="text-lg font-semibold mt-1">{a.head}</h2>
<p className="text-slate-300 mt-2 leading-relaxed max-w-prose">{a.body.map((g,i)=>typeof g==='string'?g:s.clues.includes(g.need)?<mark key={i} className="bg-amber-500/20 text-amber-500 px-1 rounded">{g.text}</mark>:<span key={i} title="Redacted. Pin the related clue to reveal." className="bg-slate-600 text-slate-400 font-mono text-xs px-1.5 py-0.5 rounded">[REDACTED]</span>)}</p>
<div className="flex flex-wrap gap-2 mt-3">{a.clues.filter(c=>!c.need||s.clues.includes(c.need)).map(c=><PinBtn key={c.id} id={c.id}/>)}</div></article>)}</div></Wrap>}
