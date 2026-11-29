import {createContext,useContext,useEffect,useReducer,useRef,useState} from 'react';
import {api,reducer,initialState,KEY} from './gameEngine';
const Ctx=createContext();
export const useGame=()=>useContext(Ctx);
const load=()=>{try{const v=JSON.parse(localStorage.getItem(KEY));if(v&&v.paths)return v}catch{}return initialState()};
export function GameProvider({children}){
const [s,dispatch]=useReducer(reducer,null,load);
const [glitch,setGlitch]=useState(false);
const ref=useRef(s);ref.current=s;
useEffect(()=>{try{localStorage.setItem(KEY,JSON.stringify(s))}catch{}},[s]);
useEffect(()=>{if(s.view!=='game'||s.verdict)return;const t=setInterval(()=>dispatch({t:'TICK'}),1000);return()=>clearInterval(t)},[s.view,s.verdict]);
const act=async(name,...args)=>{const r=await api[name](ref.current,...args);if(r.delta)dispatch({t:'APPLY',d:r.delta});return r};
const secure=k=>{if(ref.current.seen.includes(k))return;dispatch({t:'SEEN',k});setGlitch(true);setTimeout(()=>setGlitch(false),1500)};
const nav=(tab,path)=>{if(tab==='drive')secure('drive');dispatch({t:'NAV',tab,path})};
return <Ctx.Provider value={{s,dispatch,act,nav,secure,glitch}}>{children}</Ctx.Provider>}
