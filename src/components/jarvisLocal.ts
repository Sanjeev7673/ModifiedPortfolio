import {profile,projects,doorSkills,experience} from '../data/portfolio';
type Msg={role:'user'|'assistant';text:string};
let cachedWorker:Worker|null=null;
export async function localReply(messages:Msg[],signal:AbortSignal,progress:(s:string)=>void):Promise<string>{
 if(!('gpu' in navigator)||!await (navigator as unknown as {gpu:{requestAdapter:()=>Promise<unknown>}}).gpu.requestAdapter())throw Error('WebGPU unavailable');
 const worker=cachedWorker??(cachedWorker=new Worker('/jarvis-worker.js',{type:'module'}));
 return new Promise((resolve,reject)=>{
 const cleanup=()=>{clearTimeout(timer);signal.removeEventListener('abort',abort);worker.onmessage=null;worker.onerror=null};
 const reset=()=>{cleanup();worker.terminate();cachedWorker=null};
 const abort=()=>{reset();reject(Error('Cancelled'))};
 const timer=setTimeout(()=>{reset();reject(Error('Model timed out'))},180000);
 if(signal.aborted){abort();return}signal.addEventListener('abort',abort,{once:true});
 worker.onerror=()=>{reset();reject(Error('Local model unavailable'))};
 worker.onmessage=e=>{if(e.data.progress){progress(String(e.data.progress));return}cleanup();if(typeof e.data.answer==='string'&&e.data.answer.trim()){progress('Local AI · SmolLM2');resolve(e.data.answer.trim())}else {reset();reject(Error('Local model failed'))}};
 const facts={name:profile.name,introduction:profile.introduction,email:profile.email,projects:projects.map(p=>({title:p.title,description:p.description,technologies:p.technologies})),skills:doorSkills.map(d=>({title:d.title,skills:d.skills})),experience:experience.map(e=>({period:e.period,role:e.role,company:e.company}))};
 worker.postMessage({messages:[{role:'system',content:'You are JARVIS, a portfolio guide. Answer briefly using only these facts. If unknown, say so. '+JSON.stringify(facts).slice(0,6500)},...messages.slice(-4).map(m=>({role:m.role,content:m.text.slice(0,500)}))]});
 });
}