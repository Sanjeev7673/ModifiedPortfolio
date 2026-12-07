import {useEffect,useState} from 'react';
export function VisitorCounter(){
 const [stats,setStats]=useState<{total:number;today:number;online:number}|null>(null);const [failed,setFailed]=useState(false);
 useEffect(()=>{let stopped=false;let busy=false;const controller=new AbortController();let id:string;
 try{id=sessionStorage.getItem('portfolio-visitor')||crypto.randomUUID();sessionStorage.setItem('portfolio-visitor',id);}catch{setFailed(true);return;}
 const refresh=async()=>{if(stopped||busy||document.visibilityState==='hidden')return;busy=true;try{const r=await fetch('/api/visitors',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id}),signal:controller.signal});if(!r.ok)throw Error('Unavailable');const v=await r.json();if(![v.total,v.today,v.online].every(Number.isFinite))throw Error('Invalid');if(!stopped){setStats(v);setFailed(false);}}catch{if(!stopped)setFailed(true);}finally{busy=false;}};
 void refresh();const timer=window.setInterval(refresh,60000);document.addEventListener('visibilitychange',refresh);return()=>{stopped=true;controller.abort();window.clearInterval(timer);document.removeEventListener('visibilitychange',refresh);};},[]);
 return <div aria-label="Visitor statistics" style={{display:'flex',flexWrap:'wrap',alignItems:'center',justifyContent:'center',gap:'4px 12px',fontSize:11,padding:'8px 0',fontVariantNumeric:'tabular-nums'}}><span>Visitors: <strong>{stats?.total.toLocaleString()??'—'}</strong></span><span>Today: <strong>{stats?.today.toLocaleString()??'—'}</strong></span><span>Active: <strong>{stats?.online.toLocaleString()??'—'}</strong></span>{failed&&<span title="Visitor storage unavailable">{stats?'· Last known':'· Unavailable'}</span>}</div>;
}
