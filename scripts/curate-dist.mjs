import {readdir,rm} from 'node:fs/promises';
const allowed=new Set(['assets','credentials','images','projects','index.html','jarvis-worker.js','favicon.svg','icon-180.png','icon-192.png','icon-512.png','manifest.webmanifest','robots.txt','sitemap.xml']);
for(const name of await readdir('dist'))if(!allowed.has(name))await rm('dist/'+name,{recursive:true,force:true});
console.log('Public output curated: unreferenced root documents and archive excluded.');

async function excludeRawDocuments(dir){
  for(const entry of await readdir(dir,{withFileTypes:true})){
    const path=dir+'/'+entry.name;
    if(entry.isDirectory())await excludeRawDocuments(path);
    else if(/\.(pdf|docx?|xlsx?|pptx?|zip|rar|7z|tar|gz)$/i.test(entry.name))await rm(path,{force:true});
  }
}
for(const name of ['credentials','images','projects'])if((await readdir('dist')).includes(name))await excludeRawDocuments('dist/'+name);
