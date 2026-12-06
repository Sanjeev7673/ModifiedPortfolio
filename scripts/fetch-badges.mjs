import {writeFile,mkdir} from 'node:fs/promises';
const ids=['863ac3f9-12d5-4dac-accf-bda395c5f8dc','bcaa7777-3d67-412f-8c91-abc413423d09','fedc1fc2-9d04-4759-83b1-26e3bd139a53','2c632757-1edf-4d35-b43a-0c8b2aca42e9','37c8bfbe-666f-4f29-867d-9059688b9b8b','f1e56a47-30ee-4582-a15f-019418adf7cf'];
await mkdir('public/credentials',{recursive:true});
await Promise.all(ids.map(async(id,i)=>{try{
let artwork;
try{const api=await fetch('https://www.credly.com/badges/'+id+'.json',{signal:AbortSignal.timeout(8000),headers:{Accept:'application/json'}});if(api.ok){const metadata=await api.json();artwork=metadata.data?.badge_template?.image_url||metadata.data?.image_url;}}catch{}
if(!artwork){const page=await fetch('https://www.credly.com/badges/'+id+'/public_url',{signal:AbortSignal.timeout(12000)});if(!page.ok)throw Error('Public badge page unavailable');const html=(await page.text()).replaceAll('&quot;','"').replaceAll('&amp;','&').replaceAll('\\/','/');const urls=html.match(/https:\/\/images\.credly\.com\/[^\s"'<>\\]+/g)||[];artwork=urls.find(u=>/\/images\/[0-9a-f-]{36}\//i.test(u)&&!/social|og.image|share/i.test(u));}
const src=artwork;
if(!src)throw Error('No official artwork metadata');
const url=new URL(src);if(url.protocol!=='https:'||!['images.credly.com','cdn.credly.com'].includes(url.hostname))throw Error('Unexpected image host');
if(url.hostname==='images.credly.com')url.pathname=url.pathname.replace(/\/size\/\d+x\d+\//,'/size/680x680/');
const img=await fetch(url,{signal:AbortSignal.timeout(12000)});if(!img.ok||!/^image\/(png|jpeg|webp)$/.test(img.headers.get('content-type')||''))throw Error('Invalid image response');
const bytes=Buffer.from(await img.arrayBuffer());if(bytes.length<1024||bytes.length>10000000)throw Error('Unexpected image size');
if(bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])))console.log('Badge '+(i+1)+' resolution: '+bytes.readUInt32BE(16)+'x'+bytes.readUInt32BE(20));
if(bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))){const w=bytes.readUInt32BE(16),h=bytes.readUInt32BE(20);if(w<400||h<400||w/h>1.4||h/w>1.4)throw Error('Rejected non-square or low-resolution artwork');}
const ext=img.headers.get('content-type').split('/')[1];await writeFile('public/credentials/badge-'+(i+1)+'-official.'+ext,bytes);console.log('Official badge '+(i+1)+' saved ('+bytes.length+' bytes)');
}catch(e){console.warn('Badge '+(i+1)+': retaining local fallback; '+e.message)}}));
