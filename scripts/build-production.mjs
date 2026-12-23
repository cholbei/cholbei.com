import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { root, publicPages } from './seo.mjs';
for(const script of ['build-blog.mjs','check-resources.mjs','test-resource-handlers.mjs','test-ranking.mjs','check-blog.mjs','check-seo.mjs','check-navigation.mjs']){
  const result=spawnSync(process.execPath,['scripts/'+script],{cwd:root,stdio:'inherit'});
  if(result.status!==0)process.exit(result.status||1);
}
const output=path.resolve(root,'dist');
if(path.dirname(output)!==path.resolve(root))throw Error('Unsafe output path');
fs.rmSync(output,{recursive:true,force:true});fs.mkdirSync(output,{recursive:true});
const copy=file=>{const target=path.join(output,file);fs.mkdirSync(path.dirname(target),{recursive:true});fs.copyFileSync(path.join(root,file),target);};
for(const file of [...publicPages(),'404.html','robots.txt','sitemap.xml','_headers'])copy(file);
for(const dir of ['assets','resources/assets']){
  const walk=relative=>{for(const entry of fs.readdirSync(path.join(root,relative),{withFileTypes:true})){const file=relative+'/'+entry.name;if(entry.isDirectory())walk(file);else if(/\.(css|js|svg|png|jpe?g|webp|avif|ico|woff2?|ttf)$/i.test(entry.name))copy(file);}};walk(dir);
}
console.log('Production assets built in dist; source, automation records, documentation and secrets excluded. Cloudflare builds root functions/ separately.');
