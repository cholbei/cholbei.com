import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { root, publicPages } from './seo.mjs';
import { resourceCategories } from '../config/featured-resources.js';
const titles = new Set(), descriptions = new Set();
const routes = new Set(Object.keys(resourceCategories).map(s=>'/resources/'+s+'/'));
const sitemap = fs.readFileSync(path.join(root,'sitemap.xml'),'utf8');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
assert.equal(new Set(urls).size, urls.length, 'Duplicate sitemap URLs');
let links = 0;
for (const file of publicPages()) {
  const html = fs.readFileSync(path.join(root,file),'utf8');
  const canonical = 'https://cholbei.com/'+(file==='index.html'?'':file.replace(/index\.html$/,''));
  assert.equal((html.match(/rel="canonical"/g)||[]).length,1,file+' canonical count');
  assert.ok(html.includes('rel="canonical" href="'+canonical+'"'),file+' canonical');
  assert.ok(urls.includes(canonical),file+' sitemap coverage');
  assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1,file+' H1');
  assert.match(html,/<html lang="en"/);
  assert.doesNotMatch(html,/<meta name="robots"[^>]*noindex/);
  for (const [pattern, seen, label] of [[/<title>(.*?)<\/title>/s,titles,'title'],[/name="description" content="([^"]+)"/,descriptions,'description']]) {
    const value=html.match(pattern)?.[1];assert.ok(value,file+' missing '+label);assert.ok(!seen.has(value),'Duplicate '+label);seen.add(value);
  }
  for(const property of ['og:title','og:description','og:url','og:image','og:image:alt']) assert.ok(html.includes('property="'+property+'"'),file+' '+property);
  assert.ok(html.includes('name="twitter:card"'),file+' Twitter card');
  assert.ok(html.includes('application/ld+json'),file+' structured data');
  for(const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g))JSON.parse(m[1]);
  for(const m of html.matchAll(/(?:href|src)="([^" ]+)"/g)){
    const value=m[1];if(/^(https?:|mailto:|tel:|data:)/.test(value))continue;
    const [relative,fragment]=value.split('#');const clean=relative.split('?')[0];
    if(routes.has(clean)){links++;continue;}
    let target=clean?(clean.startsWith('/')?path.join(root,clean):path.resolve(path.dirname(path.join(root,file)),clean)):path.join(root,file);
    assert.ok(fs.existsSync(target),file+' missing '+value);
    if(fs.statSync(target).isDirectory())target=path.join(target,'index.html');
    assert.ok(fs.existsSync(target),file+' missing index '+value);
    if(fragment)assert.ok(fs.readFileSync(target,'utf8').includes('id="'+fragment+'"'),file+' missing anchor '+value);
    links++;
  }
  for(const img of html.matchAll(/<img\b[^>]*>/g))assert.match(img[0],/\balt="[^"]*"/,file+' image alt');
}
for(const url of urls) assert.ok(url.startsWith('https://cholbei.com/')&&!/[?#]/.test(url),'Invalid sitemap URL');
assert.ok(fs.readFileSync(path.join(root,'robots.txt'),'utf8').includes('Sitemap: https://cholbei.com/sitemap.xml'));
assert.match(fs.readFileSync(path.join(root,'404.html'),'utf8'),/name="robots" content="noindex/);
console.log(`SEO audit passed: ${publicPages().length} static pages, ${urls.length} sitemap URLs, ${links} local links/assets; metadata, canonical URLs, structured data and image alt text.`);
