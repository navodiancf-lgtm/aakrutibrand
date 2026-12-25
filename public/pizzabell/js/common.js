// Shared by every page: header, footer, mobile bar, reveals, scroll progress.
{
const page=document.body.dataset.page, year=new Date().getFullYear(), O=window.PB_OUTLETS;
const tel=p=>'tel:'+p.replace(/\s/g,'');
const brand=`<a class="brand" href="#home"><img src="assets/brand/logo_v02.webp" width="66" height="66" alt=""><span><b>PIZZA BELL</b><small>Est. 2002 · Vadodara</small></span></a>`;
const nav=[['#home','Home','home'],['#menu','Our Menu','menu'],['#about','About Us',''],['#locations','Locations','locations']];
document.getElementById('top').innerHTML=`<div class="wrap">${brand}<button class="burger" aria-label="Menu" aria-controls="nav" aria-expanded="false"><i></i><i></i></button><nav id="nav" aria-label="Main">${nav.map(([h,t,k])=>`<a href="${h}"${k?` data-nav="${k}"`:''}>${t}</a>`).join('')}</nav><a class="btn" href="#menu">View Menu</a></div><span class="prog"></span>`;
document.getElementById('foot').innerHTML=`<div class="wrap">${brand}<div>${nav.slice(1).map(([h,t])=>`<a href="${h}">${t}</a>`).join('')}</div><div>${O.map(o=>`<a href="${tel(o.phone)}">${o.phone} (${o.short})</a>`).join('')}</div><p>© ${year} Pizza Bell. All rights reserved. Vadodara, Gujarat, India.<br>This is a redesign concept, not the official website.</p></div>`;
document.body.insertAdjacentHTML('beforeend','<div class="bar">'+(page==='menu'?'<a href="#list">My order list</a>':'<a href="#menu">View menu</a>')+'<a href="#locations">Call an outlet</a></div>');
const b=document.querySelector('.burger'),n=document.getElementById('nav');
const set=o=>{n.classList.toggle('open',o);b.setAttribute('aria-expanded',o)};
b.onclick=()=>set(!n.classList.contains('open'));
n.onclick=()=>set(false);
addEventListener('keydown',e=>{if(e.key==='Escape'){if(n.classList.contains('open')&&n.contains(document.activeElement))b.focus();set(false)}});

// Line-art pizza from the brand poster: eight slices, spinning, each popping out in turn.
document.querySelectorAll('.wheel').forEach(e=>e.innerHTML=[...'abababab'].map((s,i)=>`<i style="--a:${i*45}deg;--n:${i}"><b style="background-image:url(assets/art/slice_${s}_v01.webp)"></b></i>`).join(''));

// Outlet cards. Open or closed is worked out in Vadodara time.
const hour=+new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',hourCycle:'h23'}).format(new Date());
for(const outs of document.querySelectorAll('[data-outlets]')) outs.innerHTML=O.map((o,i)=>{const open=hour>=o.open&&hour<o.close,q=encodeURIComponent(o.map);
 return `<article class="out rv" style="--i:${i}"><div class="in-o"><h3>${o.name}</h3><p>${o.address}</p><p class="stat ${open?'open':''}">${open?'Open now':'Closed now'} · ${o.hours}</p><div class="btns"><a class="btn" href="${tel(o.phone)}">Call ${o.phone}</a><a class="btn line" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${q}">Get directions</a></div></div></article>`}).join('');

window.PB_LIVE=!matchMedia('(prefers-reduced-motion: reduce)').matches;
if(PB_LIVE){
 document.documentElement.classList.add('live');
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
 document.querySelectorAll('.rv').forEach(e=>io.observe(e));
}
// One switch for all moving decoration (footer button, and the pause button on the home page).
window.PB_CALM=v=>{document.body.classList.toggle('still',v);const c=document.querySelector('.calm');if(c)c.textContent=v?'Play animations':'Pause animations';dispatchEvent(new Event('pb-still'))};
if(PB_LIVE){const c=document.createElement('button');c.className='calm';c.textContent='Pause animations';c.onclick=()=>PB_CALM(!document.body.classList.contains('still'));document.querySelector('#foot p').before(c)}
const bar=document.querySelector('.prog'),px=[...document.querySelectorAll('[data-drift]')];
let queued=false; window.PB_SCROLL=[];
const tick=()=>{queued=false;const y=scrollY,h=innerHeight;
 bar.style.transform=`scaleX(${y/Math.max(1,document.documentElement.scrollHeight-h)})`;
 if(PB_LIVE)for(const e of px){const r=e.parentElement.getBoundingClientRect();if(r.bottom>-100&&r.top<h+100){const t=(r.top+r.height/2-h/2)/h;e.style.transform=`translateY(${t*-(+e.dataset.drift)}px) rotate(${t*(+e.dataset.turn||0)}deg)`}}
 PB_SCROLL.forEach(f=>f());
};
const ask=()=>{if(!queued){queued=true;requestAnimationFrame(tick)}};
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);ask();
}
