import {spawnSync} from 'node:child_process';
import {readFileSync,existsSync} from 'node:fs';
const result=spawnSync('unzip',['-o','public/orbit-assets.zip','-d','public'],{stdio:'inherit'});
if(result.status!==0)throw new Error('Orbit asset extraction failed');
const records=JSON.parse(readFileSync('public/credential-manifest.json','utf8'));
if(records.length!==49||new Set(records.map(x=>x.id)).size!==49)throw new Error('Unexpected archive inventory');
for(const record of records)for(const path of [record.image,record.thumbnail])if(!existsSync('public'+path))throw new Error('Missing '+path);
console.log('Orbit archive: '+records.length+' records, all artwork and thumbnails present');
