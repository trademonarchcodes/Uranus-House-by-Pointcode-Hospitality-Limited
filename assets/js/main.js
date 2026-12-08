const BOOKING_URL='https://neo.cultbooking.com/CPC/?agentcode=58078&hotelcode=128616';
const WHATSAPP='2348145112341';
const navItems=[['Home','index.html'],['Rooms & Suites','rooms.html'],['Facilities','facilities.html'],['Gallery','gallery.html'],['About','about.html'],['Contact','contact.html']];
const current=location.pathname.split('/').pop()||'index.html';
const header=document.querySelector('#site-header');
if(header){header.innerHTML=`<div class="site-header"><div class="container nav-wrap"><a class="brand" href="index.html" aria-label="Uranus House home"><span>URANUS HOUSE<small>BY POINTCODE HOSPITALITY</small></span></a><button class="menu-toggle" aria-label="Open navigation" aria-expanded="false">☰</button><nav class="nav-links" aria-label="Main navigation">${navItems.map(([n,u])=>`<a href="${u}" class="${current===u?'active':''}">${n}</a>`).join('')}<a class="nav-book" href="${BOOKING_URL}" target="_blank" rel="noopener">Reserve a room ↗</a></nav></div></div>`;}
const footer=document.querySelector('#site-footer');
if(footer){footer.innerHTML=`<footer class="site-footer"><div class="container"><div class="footer-grid"><div><a class="brand" href="index.html"><span>URANUS HOUSE<small>BY POINTCODE HOSPITALITY</small></span></a><p style="max-width:330px;margin-top:22px">A welcoming place to pause, recharge and experience Uyo with comfort at the centre of every stay.</p></div><div><div class="eyebrow">Explore</div><div class="footer-links" style="margin-top:18px">${navItems.map(([n,u])=>`<a href="${u}">${n}</a>`).join('')}</div></div><div><div class="eyebrow">Get in touch</div><div class="footer-links" style="margin-top:18px"><a href="tel:+2348145112341">+234 814 511 2341</a><a href="https://wa.me/${WHATSAPP}" target="_blank" rel="noopener">WhatsApp reservations</a><a href="${BOOKING_URL}" target="_blank" rel="noopener">Online booking ↗</a><span>Uyo, Akwa Ibom State, Nigeria</span></div></div></div><div class="footer-bottom"><span>© <span id="year"></span> Uranus House by Pointcode Hospitality Limited. All rights reserved.</span><a class="dev-credit" href="https://devlyon.pages.dev/" target="_blank" rel="noopener">Designed &amp; Developed by <strong>DEVLYON</strong></a></div></div></footer>`;}
document.querySelector('#year')?.replaceChildren(document.createTextNode(new Date().getFullYear()));
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav-links');
toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'✕':'☰';});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle?.setAttribute('aria-expanded','false');if(toggle)toggle.textContent='☰';}));
const bar=document.querySelector('.site-header');const onScroll=()=>bar?.classList.toggle('scrolled',window.scrollY>30);window.addEventListener('scroll',onScroll,{passive:true});onScroll();
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
document.querySelectorAll('[data-gallery] img').forEach(img=>img.addEventListener('click',()=>{if(!img.naturalWidth)return;const box=document.querySelector('.lightbox');if(!box)return;box.querySelector('img').src=img.src;box.classList.add('open');box.setAttribute('aria-hidden','false')}));
document.querySelector('.lightbox button')?.addEventListener('click',()=>{const box=document.querySelector('.lightbox');box.classList.remove('open');box.setAttribute('aria-hidden','true')});
const form=document.querySelector('#booking-form');form?.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const d=new FormData(form),checkin=d.get('checkin'),checkout=d.get('checkout');if(checkout<=checkin){alert('Check-out must be after check-in.');return;}const msg=['Hello Uranus House, I would like to make a reservation enquiry.','Name: '+d.get('name'),'Phone: '+d.get('phone'),'Check-in: '+checkin,'Check-out: '+checkout,'Room preference: '+d.get('room'),'Guests: '+d.get('guests'),'Additional requests: '+(d.get('requests')||'None')].join('\n');window.open('https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(msg),'_blank','noopener');});
const today=new Date().toISOString().split('T')[0];document.querySelectorAll('input[type=date]').forEach(el=>el.min=today);document.querySelector('#checkin')?.addEventListener('change',e=>{const out=document.querySelector('#checkout');out.min=e.target.value;if(out.value&&out.value<=e.target.value)out.value='';});


// Repair externally hosted hotel photographs when a listing blocks hotlinking.
const imageFallbacks=[
 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1600&q=85',
 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1600&q=85',
 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1600&q=85',
 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=85',
 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1600&q=85'
];
document.querySelectorAll('main img').forEach((img,index)=>{
 img.addEventListener('error',()=>{
  if(!img.dataset.fallbackAttempted){
   img.dataset.fallbackAttempted='true';
   img.src=imageFallbacks[index%imageFallbacks.length];
  }else{
   img.removeAttribute('src');
   img.classList.add('image-fallback');
   img.alt='';
   img.setAttribute('role','img');
   img.setAttribute('aria-label','Uranus House image placeholder');
  }
 });
});
// If the cinematic CSS background is blocked, swap it for a dependable hospitality photograph.
const heroFallbacks=[
 ['.hero','https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2200&q=88'],
 ['.page-hero','https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=2200&q=88']
];
heroFallbacks.forEach(([selector,url])=>{
 const section=document.querySelector(selector);
 if(!section)return;
 const probe=new Image();
 probe.onload=()=>{};
 probe.onerror=()=>section.classList.add('image-fallback-bg');
 probe.src=section===document.querySelector('.hero')?'https://hrelisting.com/wp-content/uploads/2022/04/Uranus-Luxury-House.jpeg':'https://hrelisting.com/wp-content/uploads/2022/04/Uranus-Luxury-House3.jpg';
 // A second image provides the visual fallback when the original property host is unavailable.
 const backup=new Image();
 backup.onerror=()=>section.classList.add('image-fallback-bg');
 backup.src=url;
});
