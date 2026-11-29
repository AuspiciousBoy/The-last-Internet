import {CLUES,RECIPES,SEARCH,NODES,LOCKS,PROOF,TIME_LIMIT,HYP} from '../data/case01Data';
// Every api.* call is async and takes (state, ...args) -> {ok,msg,delta,...}. Swap the bodies for fetch() to Express/MongoDB later.
const wait=()=>new Promise(r=>setTimeout(r,150));
export const COST={search:3,ping:10,hint:15};
export const KEY='tli-run-v1';
const U=(a,b=[])=>[...new Set([...a,...b])];
export const initialState=()=>({view:'hub',started:false,tab:'search',paths:{search:'/',news:'/',forum:'/',mail:'/inbox',maps:'/',drive:'/'},hist:[{tab:'search',path:'/'}],hi:0,bw:100,time:TIME_LIMIT,hints:0,wrong:0,clues:[],unlocked:[],keywords:[],pinged:[],hintLog:[],seen:[],verdict:null,solved:false,board:[]});
const fin=s=>s.view==='game'&&!s.verdict&&s.time<=0?{...s,verdict:{failed:true}}:s;
export function reducer(s,a){switch(a.t){
case 'START':return s.started&&!s.verdict?{...s,view:'game'}:{...initialState(),solved:s.solved,board:s.board,started:true,view:'game'};
case 'HUB':return {...s,view:'hub'};
case 'RESET':return initialState();
case 'TICK':return fin({...s,time:s.time-1});
case 'SEEN':return {...s,seen:U(s.seen,[a.k])};
case 'NAV':{const tab=a.tab,path=a.path??s.paths[tab],l=s.hist[s.hi];if(l.tab===tab&&l.path===path)return {...s,tab,paths:{...s.paths,[tab]:path}};const hist=[...s.hist.slice(0,s.hi+1),{tab,path}];return {...s,tab,paths:{...s.paths,[tab]:path},hist,hi:hist.length-1}}
case 'GO':{const h=s.hist[a.i];return h?{...s,hi:a.i,tab:h.tab,paths:{...s.paths,[h.tab]:h.path}}:s}
case 'APPLY':{const d=a.d||{};return fin({...s,bw:Math.max(0,Math.min(100,s.bw+(d.bw||0))),time:Math.max(0,s.time+(d.time||0)),hints:s.hints+(d.hints||0),wrong:s.wrong+(d.wrong||0),clues:U(s.clues,d.clues),unlocked:U(s.unlocked,d.unlocked),keywords:U(s.keywords,d.keywords),pinged:U(s.pinged,d.pinged),hintLog:d.hint?[...s.hintLog,d.hint]:s.hintLog,verdict:d.verdict||s.verdict,solved:s.solved||!!d.solved,board:d.entry?[...s.board,d.entry]:s.board})}
default:return s}}
function hintFor(s){const k=s.unlocked,c=s.clues;
return !c.includes('c_helios')?"Start with news.net or search \"Helios\". The outage has a point of origin."
:!s.pinged.includes('hx07')?"Open maps.net and ping the Sector 7 node. Free telemetry hides what a ping reveals."
:!c.includes('c_vance09')?"The Sector 7 override log lists an auth token. Pin it to your locker."
:!k.includes('forum')?"That token opens a locked thread on forum.net."
:!k.includes('mail')?"The private thread gives a recipe: the project codename from the override log, then a birth year, written together."
:!k.includes('file')?"The last email in Vance's mailbox holds a key for drive.net/final_evidence."
:"You have the proof. Choose Hypothesis C and back it with the override log, the auto-trigger email and the containment log."}
export const api={
async searchQuery(s,q){await wait();const t=q.trim().toLowerCase();if(!t)return {ok:false,msg:'Enter a query.'};
if(s.bw<COST.search)return {ok:false,msg:`Insufficient bandwidth (${COST.search}% required).`};
const results=SEARCH.filter(e=>e.kw.some(k=>t.includes(k)||k.includes(t))).map(e=>e.need&&!s.keywords.includes(e.need)?{...e,locked:true,title:'[SIGNAL CORRUPTED]',snip:'Fragment unreadable. Cross-reference related clues to recover this keyword.',clues:[]}:e);
return {ok:true,results,delta:{bw:-COST.search}}},
async unlockNode(s,id,pass){await wait();const L=LOCKS[id];
if(pass.trim().toUpperCase()===L.code)return {ok:true,msg:'ACCESS GRANTED',delta:{unlocked:[id],clues:L.gives}};
return {ok:false,msg:'ACCESS DENIED. Lockout penalty: -90s, -10% bandwidth.',delta:{time:-90,bw:-10,wrong:1}}},
async pinClue(s,id){return {ok:true,delta:{clues:[id]}}},
async combineClues(s,x,y){await wait();const r=RECIPES.find(r=>(r.a===x&&r.b===y)||(r.a===y&&r.b===x));
if(!r)return {ok:false,msg:'No correlation found between these two clues.'};
if(s.clues.includes(r.gives))return {ok:false,msg:'You already made this deduction.'};
return {ok:true,msg:r.text,delta:{clues:[r.gives],keywords:r.kw||[]}}},
async spendBandwidth(s,kind,arg){await wait();const c=COST[kind];
if(s.bw<c)return {ok:false,msg:`Insufficient bandwidth (${c}% required).`};
if(kind==='ping'){if(s.pinged.includes(arg))return {ok:true,msg:'Already pinged.'};return {ok:true,msg:'Ping returned.',delta:{bw:-c,pinged:[arg]}}}
const hint=hintFor(s);return {ok:true,msg:hint,delta:{bw:-c,hints:1,hint}}},
async submitDeduction(s,hyp,ids){await wait();
if(!s.unlocked.includes('file'))return {ok:false,msg:'Decrypt containment_core.log.enc before submitting.'};
if(!hyp||ids.length!==3)return {ok:false,msg:'Choose a hypothesis and exactly 3 supporting clues.'};
const good=ids.filter(i=>PROOF.includes(i)).length;
if(hyp!=='C'||good<2)return {ok:false,msg:hyp!=='C'?`Rejected: the evidence contradicts "${HYP[hyp].t}". Penalty: -120s, -15% bandwidth.`:'Right direction, but your support is too weak. Penalty: -120s, -15% bandwidth.',delta:{time:-120,bw:-15,wrong:1}};
const score=Math.max(0,Math.round(30*s.time/TIME_LIMIT+25*s.bw/100+35*good/3+10*Math.max(0,1-s.hints/3)-4*s.wrong));
const rank=score>=85?'S':score>=70?'A':score>=50?'B':'C';
return {ok:true,delta:{verdict:{rank,score,good,time:s.time,bw:s.bw,hints:s.hints,wrong:s.wrong},solved:true,entry:{n:'You',s:score,r:rank}}}}};
