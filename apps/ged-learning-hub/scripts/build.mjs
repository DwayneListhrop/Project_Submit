import {cp,mkdir,readdir,readFile,writeFile,rm} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import path from 'node:path';import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const root=new URL('../',import.meta.url),dest=new URL('../dist/',import.meta.url);
await rm(dest,{recursive:true,force:true});await mkdir(new URL('vendor/',dest),{recursive:true});
for(const [source,target] of [
 ['node_modules/pdfjs-dist/legacy/build/pdf.min.mjs','vendor/pdf.min.mjs'],
 ['node_modules/pdfjs-dist/legacy/build/pdf.worker.min.mjs','vendor/pdf.worker.min.mjs'],
 ['node_modules/pdfjs-dist/cmaps','vendor/cmaps'],['node_modules/pdfjs-dist/standard_fonts','vendor/standard_fonts'],
 ['node_modules/tesseract.js/dist/tesseract.min.js','vendor/tesseract.min.js'],
 ['node_modules/tesseract.js/dist/worker.min.js','vendor/worker.min.js'],
 ['node_modules/@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz','vendor/eng.traineddata.gz']])await cp(new URL(source,root),new URL(target,dest),{recursive:true});
await mkdir(new URL('vendor/core/',dest));for(const f of await readdir(new URL('node_modules/tesseract.js-core/',root)))if(f.endsWith('.wasm')||f.endsWith('.wasm.js'))await cp(new URL('node_modules/tesseract.js-core/'+f,root),new URL('vendor/core/'+f,dest));
await mkdir(new URL('licenses/',dest));
for(const [source,target] of [['node_modules/tesseract.js/LICENSE.md','tesseract-js.txt'],['node_modules/tesseract.js-core/LICENSE','tesseract-core.txt'],['node_modules/pdfjs-dist/LICENSE','pdfjs.txt'],['node_modules/tesseract.js/dist/tesseract.min.js.LICENSE.txt','tesseract-bundle.txt'],['node_modules/tesseract.js/dist/worker.min.js.LICENSE.txt','tesseract-worker.txt']])await cp(new URL(source,root),new URL('licenses/'+target,dest));
await writeFile(new URL('licenses/english-data.txt',dest),'English model from @tesseract.js-data/eng 1.0.0 (MIT package); upstream trained data: https://github.com/tesseract-ocr/tessdata_best (Apache-2.0). See bundled Apache license in tesseract-core.txt.\n');
for(const f of ['index.html','README.md','RELEASE_STATUS.md'])await cp(new URL(f,root),new URL(f,dest));
await mkdir(new URL('assets/',dest),{recursive:true});for(const [file,exportName] of [['commerce-client.js','client'],['commerce-storefront.js','storefront'],['commerce-brand.css','brand.css'],['commerce-account.css','account.css'],['assets/dbuilds-faith-in-motion.png','brand-logo']])await cp(require.resolve('@dbuilds/commerce-core/'+exportName),new URL(file,dest));
await cp(new URL('connected/',root),new URL('connected/',dest),{recursive:true});
await writeFile(new URL('_headers',dest),'/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: no-referrer\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n  X-Frame-Options: DENY\n/connected/*\n  Cache-Control: private, no-store\n/licensed/*\n  Cache-Control: private, no-store\n');
const manifest={};async function walk(dir,rel=''){for(const entry of await readdir(dir,{withFileTypes:true})){const name=path.posix.join(rel,entry.name),url=new URL(entry.name+(entry.isDirectory()?'/':''),dir);if(entry.isDirectory())await walk(url,name);else manifest[name]=createHash('sha256').update(await readFile(url)).digest('hex')}}await walk(dest);await writeFile(new URL('SHA256SUMS.json',dest),JSON.stringify(manifest,null,2));
console.log(`Built ${Object.keys(manifest).length} files with local OCR/PDF dependencies and SHA-256 manifest.`);
// Create the licensed offline distribution from clean static build files only.
import {deflateRawSync} from 'node:zlib';
const zipFiles=[];async function collectZip(dir,rel=''){for(const entry of await readdir(dir,{withFileTypes:true})){if(!rel&&entry.name==='licensed')continue;const name=path.posix.join(rel,entry.name),url=new URL(entry.name+(entry.isDirectory()?'/':''),dir);if(entry.isDirectory())await collectZip(url,name);else zipFiles.push({name,bytes:await readFile(url)})}}await collectZip(dest);
function crc32(bytes){let crc=0xffffffff;for(const byte of bytes){crc^=byte;for(let k=0;k<8;k++)crc=(crc>>>1)^(crc&1?0xedb88320:0)}return (crc^0xffffffff)>>>0}
const chunks=[],central=[];let offset=0;for(const file of zipFiles){const name=Buffer.from(file.name),compressed=deflateRawSync(file.bytes),crc=crc32(file.bytes),header=Buffer.alloc(30);header.writeUInt32LE(0x04034b50,0);header.writeUInt16LE(20,4);header.writeUInt16LE(0x800,6);header.writeUInt16LE(8,8);header.writeUInt16LE(33,12);header.writeUInt32LE(crc,14);header.writeUInt32LE(compressed.length,18);header.writeUInt32LE(file.bytes.length,22);header.writeUInt16LE(name.length,26);chunks.push(header,name,compressed);const c=Buffer.alloc(46);c.writeUInt32LE(0x02014b50,0);c.writeUInt16LE(20,4);c.writeUInt16LE(20,6);c.writeUInt16LE(0x800,8);c.writeUInt16LE(8,10);c.writeUInt16LE(33,14);c.writeUInt32LE(crc,16);c.writeUInt32LE(compressed.length,20);c.writeUInt32LE(file.bytes.length,24);c.writeUInt16LE(name.length,28);c.writeUInt32LE(offset,42);central.push(c,name);offset+=header.length+name.length+compressed.length}const directory=Buffer.concat(central),end=Buffer.alloc(22);end.writeUInt32LE(0x06054b50,0);end.writeUInt16LE(zipFiles.length,8);end.writeUInt16LE(zipFiles.length,10);end.writeUInt32LE(directory.length,12);end.writeUInt32LE(offset,16);await mkdir(new URL('licensed/',dest),{recursive:true});await writeFile(new URL('licensed/GED_Learning_Hub_Offline.zip',dest),Buffer.concat([...chunks,directory,end]));

