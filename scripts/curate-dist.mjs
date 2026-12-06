import {readdir,rm} from 'node:fs/promises';
const allowed=new Set(['assets','credentials','images','projects','index.html','jarvis-worker.js','favicon.svg','icon-180.png','icon-192.png','icon-512.png','manifest.webmanifest','robots.txt','sitemap.xml']);
for(const name of await readdir('dist'))if(!allowed.has(name))await rm('dist/'+name,{recursive:true,force:true});
console.log('Public output curated: unreferenced root documents and archive excluded.');
