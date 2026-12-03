import {readdir} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
const files=await readdir('public');
const install=spawnSync('python3',['-m','pip','install','--target','/tmp/portfolio-pdf-render','PyMuPDF==1.26.5'],{stdio:'inherit'});
if(install.status!==0)console.warn('PDF renderer installation failed');
const jobs=[['Oracle.pdf','oracle'],[files.find(f=>f.startsWith('Academy Accreditation - AI Agent Fundamentals')&&f.endsWith('.pdf')),'databricks']];
for(const [file,name] of jobs){if(!file||!files.includes(file))continue;const result=spawnSync('pdftoppm',['-f','1','-l','1','-scale-to','1800','-singlefile','-png','public/'+file,'public/credentials/'+name+'-original'],{encoding:'utf8'});if(result.status!==0){const fallback=spawnSync('python3',['-c', 'import fitz,sys; d=fitz.open(sys.argv[1]); p=d[0]; p.get_pixmap(matrix=fitz.Matrix(3,3)).save(sys.argv[2])','public/'+file,'public/credentials/'+name+'-original.png'],{encoding:'utf8',env:{...process.env,PYTHONPATH:'/tmp/portfolio-pdf-render'}});if(fallback.status===0){console.log('Original certificate rendered: '+name);continue;}}if(result.status===0)console.log('Original certificate rendered: '+name);else console.warn('Original certificate rendering unavailable: '+name);}

for(const [,name] of jobs){const result=spawnSync('python3',['-c','import fitz,sys; d=fitz.open(sys.argv[1]); p=d[0]; scale=min(1,720/max(p.rect.width,p.rect.height)); p.get_pixmap(matrix=fitz.Matrix(scale,scale)).save(sys.argv[2])','public/credentials/'+name+'-original.png','public/credentials/'+name+'-thumb.png'],{encoding:'utf8',env:{...process.env,PYTHONPATH:'/tmp/portfolio-pdf-render'}});if(result.status!==0)console.warn('Thumbnail unavailable: '+name);}
