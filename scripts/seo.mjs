import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
export const root = fileURLToPath(new URL('../', import.meta.url));
export function publicPages() {
  const pages = ['index.html', 'resources/index.html'];
  const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
  for (const match of sitemap.matchAll(/<loc>https:\/\/cholbei\.com\/([^<]+)<\/loc>/g)) {
    const file = match[1] + 'index.html';
    if (fs.existsSync(path.join(root, file))) pages.push(file);
  }
  return [...new Set(pages)];
}
const descriptions = {
  'index.html': 'Explore Cholbei CommerceCore, a modular Laravel commerce platform in development, plus Laravel services, a web development portfolio and complementary resources.',
  'about-us/index.html': 'Meet Cholbei: a Laravel product creator building CommerceCore, with development services, free templates and resources for developers and small agencies.',
  'contact-us/index.html': 'Contact Cholbei about CommerceCore release updates, private beta interest, Laravel development, installation, customization or a business website.',
  'privacy-policy/index.html': 'Read how Cholbei handles enquiries, website requests, analytics and affiliate tracking, and how to contact us about your personal information.',
  'terms-and-conditions/index.html': 'Read the terms for using Cholbei, commissioning development services, third-party licences, project handover and affiliate resources.',
  'delivery-and-refund/index.html': 'Understand digital project delivery, milestone reviews, cancellation and refund requests, and third-party purchases through Cholbei Resources.'
};
const escape = s => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
export function applySEO() {
  for (const file of publicPages()) {
    const target = path.join(root, file);
    let html = fs.readFileSync(target, 'utf8');
    const canonical = html.match(/rel="canonical" href="([^"]+)"/)[1];
    const title = html.match(/<title>(.*?)<\/title>/s)[1];
    const description = descriptions[file] || html.match(/name="description" content="([^"]+)"/)[1];
    html = html.replace(/(<meta name="description" content=")[^"]*/, '$1' + escape(description));
    html = html.replace(/(<meta property="og:description" content=")[^"]*/, '$1' + escape(description));
    html = html.replace(/(<meta property="og:image:alt" content=")[^"]*/, '$1Cholbei — Laravel products and development services');
    if (!html.includes('property="og:image:alt"')) html=html.replace('</head>','<meta property="og:image:alt" content="Cholbei — Laravel products and development services">\n</head>');
    html = html.replace(/<script type="application\/ld\+json" data-site-seo>[\s\S]*?<\/script>/g, '');
    const org = {'@type':'Organization','@id':'https://cholbei.com/#organization',name:'Cholbei',url:'https://cholbei.com/',logo:'https://cholbei.com/assets/img/social-media/cholbei-profile-1080.png',email:'hello@cholbei.com',sameAs:['https://github.com/cholbei']};
    const graph = [org, {'@type':'WebSite','@id':'https://cholbei.com/#website',url:'https://cholbei.com/',name:'Cholbei',publisher:{'@id':org['@id']}}];
    if (!html.includes('application/ld+json')) {
      graph.push({'@type':file.startsWith('resources/')?'CollectionPage':file.startsWith('about-us/')?'AboutPage':file.startsWith('contact-us/')?'ContactPage':'WebPage','@id':canonical+'#page',url:canonical,name:title.replaceAll('&amp;','&'),description,isPartOf:{'@id':'https://cholbei.com/#website'}});
      if (file !== 'index.html') graph.push({'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:'https://cholbei.com/'},{'@type':'ListItem',position:2,name:title.split(' | ')[0],item:canonical}]});
    }
    html = html.replace('</head>', '<script type="application/ld+json" data-site-seo>'+JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')+'</script>\n</head>');
    fs.writeFileSync(target, html);
  }
}
