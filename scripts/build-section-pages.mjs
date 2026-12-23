import { renderSiteHeader } from '../functions/_lib/site-header.js';
import fs from 'node:fs';
import path from 'node:path';
import { root, publicPages } from './seo.mjs';
export const sectionPages = [
{hash:'products',slug:'products',title:'Cholbei CommerceCore',lead:'A modular Laravel foundation for content, commerce and operations.',description:'Explore Cholbei CommerceCore, its modular Laravel foundation, intended users and release preparation status.',body:'<section class="section"><div class="container"><div class="section-heading"><div><p class="kicker">First Cholbei product</p><h2>Build on a modular foundation.</h2></div><p>CommerceCore brings CMS, ecommerce, inventory, order management, leads and administration into one extensible application.</p></div><p>The product is in development and release preparation. Final features, supported versions, pricing, licence and support terms will be published with the release.</p><p>Laravel developers can assess the foundation for their next project. Agencies and business owners can discuss a separately scoped implementation.</p><p><a class="button button-primary" href="../packages/">Explore planned module groups</a> <a class="text-link" href="../contact-us/">Ask about release updates ↗</a></p></div></section>'},
{hash:'solutions',slug:'services',title:'Laravel & Website Development Services',lead:'From your requirements to a working website.',description:'Discuss Laravel development, CommerceCore installation, customization and business websites with Cholbei.',source:'solutions'},
{hash:'work',slug:'portfolio',title:'Web Development Portfolio',lead:'Selected projects built with Cholbei CommerceCore.',description:'Explore 12 websites developed with Cholbei CommerceCore while working as a web developer at TailoredITBD and ilannoor.',source:'work'},
{hash:'ownership',slug:'ownership',title:'Who Cholbei Builds For',lead:'Practical foundations for developers, agencies and businesses.',description:'Find out how Cholbei supports Laravel developers, small agencies and business buyers, with clearly agreed project deliverables.',source:'ownership'},
{hash:'process',slug:'process',title:'Our Project Process',lead:'A clear next step for your project.',description:'Learn how Cholbei projects move from product exploration and requirements to agreed deliverables, pricing and support.',source:'process'},
{hash:'packages',slug:'packages',title:'CommerceCore Modules & Release Scope',lead:'Explore the planned first release.',description:'Review planned CommerceCore content, administration, commerce, order and inventory module groups and release preparation scope.',source:'packages'}
];
export function migrateLinks(html){
 for(const p of sectionPages)html=html.replace(new RegExp('href="(?:https://cholbei\\.com/|(?:\\.\\./)+|\\./|/)?#'+p.hash+'"','g'),'href="/'+p.slug+'/"');
 return html;
}
export function buildSectionPages(){
 let home=fs.readFileSync(path.join(root,'index.html'),'utf8');
 const header=home.match(/<header class="site-header"[\s\S]*?<\/header>/)[0];
 const footer=home.match(/<footer class="site-footer"[\s\S]*?<\/footer>/)[0];
 const nested=html=>migrateLinks(html).replace(/href="(?:\.\/)?"/g,'href="../"').replace(/(href|src)="(?![a-z]+:|\/|#|\.\.\/)([^" ]+)"/g,'$1="../$2"');
 const escape=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;');
 for(const p of sectionPages){
 let body=p.body||fs.readFileSync(path.join(root,'content/sections',p.source+'.html'),'utf8');
 body=body.replace('id="products"','id="module-overview"');
 if(p.slug==='portfolio')body=body.replace('id="portfolio-title"','id="portfolio-introduction"').replace('aria-labelledby="portfolio-title"','aria-labelledby="portfolio-introduction"');
 body=nested(body);
 const related=sectionPages.filter(q=>q!==p).map(q=>'<a class="text-link" href="../'+q.slug+'/">'+q.title+' ↗</a>').join(' ');
 const canonical='https://cholbei.com/'+p.slug+'/';
 const html='<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+escape(p.title)+' | Cholbei</title><meta name="description" content="'+escape(p.description)+'"><link rel="canonical" href="'+canonical+'"><meta property="og:title" content="'+escape(p.title)+' | Cholbei"><meta property="og:description" content="'+escape(p.description)+'"><meta property="og:type" content="website"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="https://cholbei.com/assets/img/social-media/cholbei-cover-wide-1640x624.png"><meta property="og:image:alt" content="Cholbei Laravel products and development services"><meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#11110f"><link rel="icon" href="../assets/img/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="../assets/css/style.css"><link rel="stylesheet" href="../assets/css/information.css"><link rel="stylesheet" href="../assets/css/portfolio.css"><script src="../assets/js/main.js" defer></script><script src="../assets/js/analytics.js" defer></script></head><body><a class="skip-link" href="#main">Skip to content</a>'+nested(header).replace('href="/'+p.slug+'/"','href="/'+p.slug+'/" aria-current="page"')+'<main id="main"><section class="information-hero"><div class="container"><nav aria-label="Breadcrumb"><a href="../">Home</a> / <span aria-current="page">'+escape(p.title)+'</span></nav><h1>'+escape(p.title)+'</h1><p class="information-lead">'+p.lead+'</p></div></section>'+body+'<section class="section"><div class="container"><h2>Continue exploring Cholbei</h2><div class="section-page-links">'+related+'</div><p><a class="button button-primary" href="../contact-us/">Discuss your project ↗</a></p></div></section></main>'+nested(footer)+'</body></html>\n';
 fs.mkdirSync(path.join(root,p.slug),{recursive:true});fs.writeFileSync(path.join(root,p.slug,'index.html'),html);
 }
 let sitemap=fs.readFileSync(path.join(root,'sitemap.xml'),'utf8');
 for(const p of sectionPages){const loc='<loc>https://cholbei.com/'+p.slug+'/</loc>';if(!sitemap.includes(loc))sitemap=sitemap.replace('</urlset>','  <url>'+loc+'<lastmod>2026-12-23</lastmod></url>\n</urlset>');}
 fs.writeFileSync(path.join(root,'sitemap.xml'),sitemap);
 home=migrateLinks(home);
 if(!home.includes('assets/js/legacy-sections.js'))home=home.replace('</head>','<script src="assets/js/legacy-sections.js"></script>\n</head>');
 fs.writeFileSync(path.join(root,'index.html'),home);
}

export function migrateAllLinks(){
 for(const file of publicPages()){
  const target=path.join(root,file), depth=file.split('/').length-1;
  const active=file==='index.html'?'home':file.split('/')[0];
  let html=migrateLinks(fs.readFileSync(target,'utf8'));
  html=html.replace(/<header class="(?:site-header|resources-header)"[\s\S]*?<\/header>/,renderSiteHeader('../'.repeat(depth),active));
  fs.writeFileSync(target,html);
 }
}
