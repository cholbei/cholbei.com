const header=document.querySelector('[data-header]'),menuButton=document.querySelector('[data-menu-toggle]'),navigation=document.querySelector('[data-nav]');
const updateHeader=()=>header?.classList.toggle('scrolled',scrollY>90);updateHeader();addEventListener('scroll',updateHeader,{passive:true});
menuButton?.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')==='true';menuButton.setAttribute('aria-expanded',String(!open));menuButton.classList.toggle('active',!open);navigation.classList.toggle('open',!open);document.body.classList.toggle('menu-open',!open)});
navigation?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{menuButton?.setAttribute('aria-expanded','false');menuButton?.classList.remove('active');navigation.classList.remove('open');document.body.classList.remove('menu-open')}));
document.querySelectorAll('[data-accordion] .faq-item button').forEach(button=>button.addEventListener('click',()=>{const item=button.closest('.faq-item'),open=item.classList.contains('open');item.parentElement.querySelectorAll('.faq-item').forEach(entry=>{entry.classList.remove('open');entry.querySelector('button').setAttribute('aria-expanded','false')});if(!open){item.classList.add('open');button.setAttribute('aria-expanded','true')}}));
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));const year=document.querySelector('[data-year]');if(year)year.textContent=new Date().getFullYear();

const aboutMenu=document.querySelector('.about-menu');
document.addEventListener('click',event=>{if(aboutMenu&&!aboutMenu.contains(event.target))aboutMenu.open=false});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&aboutMenu?.open){aboutMenu.open=false;aboutMenu.querySelector('summary').focus()}});
