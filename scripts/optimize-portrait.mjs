import sharp from 'sharp';
import {access} from 'node:fs/promises';
const input='public/images/sanjeev-profile.png';
try{await access(input)}catch{process.exit(0)}
for(const width of [640,1280]){
 await sharp(input).resize({width,withoutEnlargement:true}).webp({quality:85,alphaQuality:100}).toFile('public/images/sanjeev-profile-'+width+'.webp');
}
