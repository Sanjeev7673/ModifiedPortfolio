import {readdir} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
const files=await readdir('public');
const jobs=[['Oracle.pdf','oracle'],[files.find(f=>f.startsWith('Academy Accreditation - AI Agent Fundamentals')&&f.endsWith('.pdf')),'databricks']];
for(const [file,name] of jobs){if(!file)continue;const result=spawnSync('pdftoppm',['-f','1','-l','1','-scale-to','1800','-singlefile','-png','public/'+file,'public/credentials/'+name+'-original'],{encoding:'utf8'});if(result.status===0)console.log('Original certificate rendered: '+name);else console.warn('Original certificate rendering unavailable: '+name);}
