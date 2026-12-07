// Anonymous session IDs only; no IP addresses or personal profiles stored.
const script = `
local now=tonumber(ARGV[1])
local id=ARGV[2]
redis.call('ZREMRANGEBYSCORE',KEYS[3],'-inf',now-120)
if redis.call('SET',KEYS[4],'1','NX','EX',86400) then redis.call('INCR',KEYS[1]) end
if redis.call('SET',KEYS[5],'1','NX','EX',172800) then redis.call('INCR',KEYS[2]) end
redis.call('EXPIRE',KEYS[2],172800)
redis.call('ZADD',KEYS[3],now,id)
return {tonumber(redis.call('GET',KEYS[1]) or '0'),tonumber(redis.call('GET',KEYS[2]) or '0'),redis.call('ZCARD',KEYS[3])}
`;
export default async function handler(req:{method?:string;body?:unknown},res:{setHeader:(k:string,v:string)=>void;status:(n:number)=>{json:(v:unknown)=>void}}){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='POST'){res.status(405).json({error:'Method not allowed'});return;}
 const id=(req.body as {id?:unknown}|undefined)?.id;
 if(typeof id!=='string'||!/^[a-f0-9-]{36}$/i.test(id)){res.status(400).json({error:'Invalid session'});return;}
 const url=process.env.UPSTASH_REDIS_REST_URL,token=process.env.UPSTASH_REDIS_REST_TOKEN;
 if(!url||!token){res.status(503).json({error:'Visitor storage not configured'});return;}
 try{
 const now=Math.floor(Date.now()/1000),day=new Date().toISOString().slice(0,10);
 const prefix='portfolio:visitors:v1:';
 const r=await fetch(url,{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(['EVAL',script,5,prefix+'total',prefix+'day:'+day,prefix+'active',prefix+'seen:'+id,prefix+'seen:'+day+':'+id,now,id]),signal:AbortSignal.timeout(5000)});
 const data=await r.json();if(!r.ok||!Array.isArray(data.result)||data.result.length!==3||!data.result.every(Number.isFinite))throw Error('Unavailable');
 res.status(200).json({total:data.result[0],today:data.result[1],online:data.result[2]});
 }catch{res.status(503).json({error:'Visitor count temporarily unavailable'});}
}
