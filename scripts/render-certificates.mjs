import {readdir} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
const files=await readdir('public');
const install=spawnSync('python3',['-m','pip','install','--target','/tmp/portfolio-pdf-render','PyMuPDF==1.26.5'],{stdio:'inherit'});
if(install.status!==0)console.warn('PDF renderer installation failed');
const jobs=[['Oracle.pdf','oracle'],[files.find(f=>f.startsWith('Academy Accreditation - AI Agent Fundamentals')&&f.endsWith('.pdf')),'databricks']];
for(const [file,name] of jobs){if(!file||!files.includes(file))continue;const result=spawnSync('python3',['-c','import fitz,sys; d=fitz.open(sys.argv[1]); p=d[0]; m=max(p.rect.width,p.rect.height); p.get_pixmap(matrix=fitz.Matrix(2000/m,2000/m),alpha=False).save(sys.argv[2]); p.get_pixmap(matrix=fitz.Matrix(720/m,720/m),alpha=False).save(sys.argv[3])','public/'+file,'public/credentials/'+name+'-original.png','public/credentials/'+name+'-thumb.png'],{encoding:'utf8',env:{...process.env,PYTHONPATH:'/tmp/portfolio-pdf-render'}});if(result.status===0)console.log('Original and thumbnail rendered: '+name);else console.warn('Certificate rendering unavailable: '+name);}
