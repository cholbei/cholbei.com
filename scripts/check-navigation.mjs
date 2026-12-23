import fs from 'node:fs';
import assert from 'node:assert/strict';
import { root, publicPages } from './seo.mjs';
import { renderSiteHeader } from '../functions/_lib/site-header.js';
const check = (html,label) => {
 const header=html.match(/<header class="site-header"[\s\S]*?<\/header>/)?.[0];
 assert.ok(header,label+' shared header');
 const nav=header.match(/<nav class="site-nav"[\s\S]*?<\/nav>/)[0];
 const menu=nav.match(/<details class="policy-menu about-menu">[\s\S]*?<\/details>/)?.[0];
 assert.ok(menu,label+' About dropdown');
 assert.match(menu,/<summary>About us<\/summary>/);
 for(const name of ['About us','Contact us','Privacy Policy','Terms &amp; Conditions','Delivery &amp; Refund Policy'])assert.ok(menu.includes('>'+name+'</a>'),label+' submenu '+name);
 assert.match(nav,/<a class="button button-small button-primary" href="[^"]*contact-us\/">Discuss your project ↗<\/a><\/nav>$/,label+' final highlighted contact button');
 const top=nav.replace(menu,'');
 assert.deepEqual([...top.matchAll(/<a\b[^>]*>([^<]*)<\/a>/g)].map(m=>m[1]),['Home','Products','Services','Portfolio','Resources','Blog','Discuss your project ↗'],label+' navigation order');
};
for(const file of publicPages())check(fs.readFileSync(root+'/'+file,'utf8'),file);
check(renderSiteHeader('/','resources'),'dynamic resource categories');
for(const slug of ['what-is-web-hosting','what-is-envato-themeforest']){
 const html=fs.readFileSync(root+'/blog/'+slug+'/index.html','utf8');
 assert.match(html,/REFERRALCODE=ZFGHOSSAI3JC/);
 assert.match(html,/rel="sponsored noopener noreferrer"/);
 assert.match(html,/class="coupon-code">ZFGHOSSAI3JC/);
 assert.match(html,/Referral disclosure:/);
 assert.match(html,/<a[^>]+href="[^" ]*resources\/"[^>]*>Browse Envato templates/);
}
console.log('Shared navigation, About submenu, English affiliate guides and referral CTAs passed.');
