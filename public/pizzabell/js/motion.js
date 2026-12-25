// Creative motion layer. Needs common.js first. Remove this file and motion.css to turn it all off.
{
const live=window.PB_LIVE,root=document.documentElement,$=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const still=()=>document.body.classList.contains('still');
// Runs fn every frame, only while el is on screen and the page is not paused.
const whileSeen=(el,fn)=>{let on=false,raf=0;const loop=t=>{raf=0;if(!on)return;if(!still())fn(t);raf=requestAnimationFrame(loop)};
 new IntersectionObserver(([e])=>{on=e.isIntersecting;if(on&&!raf)raf=requestAnimationFrame(loop)}).observe(el)};
const IC=['<circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="8"/>','<circle cx="24" cy="24" r="20"/><circle cx="24" cy="24" r="13"/>','<path d="M5 24C5 11 14 5 24 5s19 6 19 19c-6 3-11 3-14 2v13c0 5-10 5-10 0V26c-4 1-9 1-14-2z"/>','<path d="M36 12C40 28 24 42 5 41c14-5 19-15 20-28 3-5 9-5 11-1zM31 9q1-5 6-6"/>','<path d="M8 40C6 18 20 6 41 6c1 21-12 34-33 34zM8 40 32 15"/>'];
// Toppings thrown outwards from a point inside box.
const burst=(box,n,reach,opt={})=>{if(!live)return;for(let i=0;i<n;i++){const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 48 48');s.setAttribute('class','burst');s.setAttribute('aria-hidden','true');s.innerHTML=IC[i%IC.length];
 if(opt.x!=null){s.style.position='fixed';s.style.left=opt.x+'px';s.style.top=opt.y+'px'}if(opt.colors)s.style.stroke=opt.colors[i%opt.colors.length];if(opt.z!=null)s.style.zIndex=opt.z;
 box.append(s);const a=(i+Math.random()*.7)/n*Math.PI*2,d=reach*(.65+Math.random()*.5),x=Math.cos(a)*d,y=Math.sin(a)*d,r=Math.random()*500-250;
 s.animate([{transform:'translate(0,0) scale(.2)',opacity:0},{transform:`translate(${x*.8}px,${y*.8}px) rotate(${r*.7}deg) scale(1)`,opacity:1,offset:.45},{transform:`translate(${x}px,${y+(opt.fall||20)}px) rotate(${r}deg) scale(.7)`,opacity:0}],{duration:opt.ms||1300,easing:'cubic-bezier(.15,.7,.3,1)'}).onfinish=()=>s.remove()}};

/* page change: a red circle grows from the click, the next page opens out of it */
window.PB_WIPE=(e,then)=>{if(!live){then();return}
 const w=document.createElement('div'),x=e.clientX||innerWidth/2,y=e.clientY||innerHeight/2;w.className='wipe';document.body.append(w);
 const at=` at ${x}px ${y}px)`;let done=false;
 const next=()=>{if(done)return;done=true;then();setTimeout(()=>{const o=w.animate([{clipPath:'circle(150% at 50% 50%)'},{clipPath:'circle(0% at 50% 50%)'}],{duration:520,easing:'cubic-bezier(.7,0,.2,1)',fill:'forwards'});o.onfinish=()=>w.remove()},window.PB_ONEPAGE?80:1500)};
 w.animate([{clipPath:'circle(0px'+at},{clipPath:'circle(150%'+at}],{duration:380,easing:'cubic-bezier(.6,0,.4,1)',fill:'forwards'}).onfinish=next;setTimeout(next,700)};
if(!window.PB_ONEPAGE)document.addEventListener('click',e=>{const a=e.target.closest('a');
 if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target||!/\.html(\?|#|$)/.test(a.getAttribute('href')||''))return;
 if(a.pathname===location.pathname&&a.hash)return;
 e.preventDefault();PB_WIPE(e,()=>{try{sessionStorage.pbWipe=1}catch{}location.href=a.href})});
addEventListener('pageshow',e=>{if(e.persisted)$$('.wipe').forEach(w=>w.remove())});

/* headline letters fall into place */
if(live)$$('h1').forEach(h=>{const text=h.textContent.replace(/\s+/g,' ').trim();let c=0;
 const split=n=>{[...n.childNodes].forEach(k=>{if(k.nodeType===3){const f=document.createDocumentFragment();k.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.append(' ');return}const s=document.createElement('span');s.className='wd';s.style.cssText='display:inline-block;color:inherit';s.setAttribute('aria-hidden','true');for(const l of w){const b=document.createElement('b');b.className='ch';b.style.setProperty('--c',c++);b.textContent=l;s.append(b)}f.append(s)});k.replaceWith(f)}else split(k)})};
 split(h);h.setAttribute('aria-label',text)});

/* hero: mouse depth, toppings burst on every dish change */
const hero=$('.hero'),stage=$('#stage');
if(hero&&live){
 if(matchMedia('(hover:hover)').matches)hero.addEventListener('pointermove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;stage.style.translate=`${x*-22}px ${y*-16}px`;$$('.fl',hero).forEach((f,i)=>f.style.translate=`${x*(40+i*26)}px ${y*(34+i*20)}px`)});
 let first=true;addEventListener('pb-dish',()=>{if(first){first=false;return}if(stage.clientWidth&&scrollY<innerHeight)burst(stage,7,stage.clientWidth*.5,{z:0,ms:1500})});
}

/* melting colour edges */
$$('.drip').forEach(d=>{const n=innerWidth<700?7:15,L=Array.from({length:n*2+1},(_,i)=>i%2?.35+((i*37)%60)/92:.03+((i*13)%10)/160);
 d.innerHTML='<svg viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true"><path/></svg>';const p=$('path',d),st=1000/(L.length-1);
 const draw=t=>{const r=d.getBoundingClientRect(),g=live?clamp((innerHeight*1.02-r.top)/(innerHeight*.75),.12):1;
  const y=L.map((v,i)=>Math.max(1,(v*g+(i%2&&live?Math.sin(t/900+i*1.7)*.035:0))*100));let s=`M0 -2H1000V${y[y.length-1]}`;
  for(let i=y.length-1;i>0;i--){const a=i*st,b=(i-1)*st;s+=`C${a-st*.62} ${y[i]} ${b+st*.62} ${y[i-1]} ${b} ${y[i-1]}`}p.setAttribute('d',s+'Z')};
 draw(0);if(live)whileSeen(d,draw)});

/* giant words roll sideways, faster when you scroll */
const big=$('.big');if(big){const rows=$$('div',big).map(r=>{r.innerHTML+=r.innerHTML;return r});let x=0,ly=scrollY,v=0,lt=0;
 if(live)whileSeen(big,t=>{const dt=Math.min(50,t-lt||16);lt=t;v+=((scrollY-ly)-v)*.12;ly=scrollY;x+=dt*.05+Math.abs(v)*.9;
  rows.forEach((r,i)=>{const w=r.scrollWidth/2;if(!w)return;const o=x%w;r.style.transform=`translate3d(${i?o-w:-o}px,0,0) skewX(${clamp(v*.12,-7,7)*(i?-1:1)}deg)`;for(const m of r._i||(r._i=$$('img',r)))m.style.transform=`rotate(${(i?1:-1)*x*.45}deg)`})})}

/* pizza eaten slice by slice as you read; press it to go back up */
if($('.hero')){const b=document.createElement('button');b.className='eaten';b.setAttribute('aria-label','Back to top');
 b.innerHTML=Array.from({length:8},(_,i)=>{const p=a=>`${50+80*Math.sin(a*Math.PI/180)}% ${50-80*Math.cos(a*Math.PI/180)}%`,m=(i*45+22.5)*Math.PI/180;return `<i style="clip-path:polygon(50% 50%,${p(i*45)},${p(i*45+22.5)},${p(i*45+45)});--x:${Math.sin(m)*34}px;--y:${-Math.cos(m)*34}px"></i>`}).join('')+'<b>Top</b>';
 document.body.append(b);const s=$$('i',b);b.onclick=()=>scrollTo({top:0,behavior:live?'smooth':'auto'});
 PB_SCROLL.push(()=>{const h=root.scrollHeight-innerHeight,p=clamp(scrollY/Math.max(1,h)),k=Math.min(8,Math.floor(p*8.3));const g=$('.build').getBoundingClientRect(),busy=innerWidth<=900&&g.top<innerHeight*.6&&g.bottom>innerHeight*.7;b.classList.toggle('on',scrollY>innerHeight*.5&&!!hero.offsetParent&&!busy);s.forEach((e,i)=>e.classList.toggle('gone',i<k));b.classList.toggle('done',k===8)})}

/* about text lights up word by word */
const lit=$('.lit');if(lit&&live){lit.innerHTML=lit.textContent.split(' ').map(w=>`<span class="dim">${w}</span>`).join(' ');const w=$$('span',lit);
 PB_SCROLL.push(()=>{const r=lit.getBoundingClientRect(),p=clamp((innerHeight*.9-r.top)/(innerHeight*.3));w.forEach((e,i)=>e.classList.toggle('dim',i/w.length>=p))})}

if(live&&matchMedia('(hover:hover) and (pointer:fine)').matches){
 $$('.fav').forEach(c=>{c.onpointermove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%');c.style.transitionDelay='0s';c.style.transform=`perspective(1000px) rotateX(${(.5-y)*7}deg) rotateY(${(x-.5)*9}deg)`};c.onpointerleave=()=>c.style.transform=''});
 const cats=$('#cats');if(cats){const f=document.createElement('div');f.className='chase';f.setAttribute('aria-hidden','true');f.innerHTML='<img alt="">';document.body.append(f);const im=$('img',f);let x=0,y=0,tx=0,ty=0,raf=0;
  const go=()=>{x+=(tx-x)*.14;y+=(ty-y)*.14;f.style.transform=`translate(${x}px,${y}px) rotate(${(tx-x)*.35}deg)`;raf=Math.abs(tx-x)+Math.abs(ty-y)>.3?requestAnimationFrame(go):0};
  cats.addEventListener('pointermove',e=>{const s=$('img',e.target.closest('a')||f);if(!s)return;const src=s.getAttribute('src').replace('_small','');const ok=!src.includes('/art/');f.style.opacity=ok?1:0;if(ok&&im.getAttribute('src')!==src)im.src=src;tx=Math.min(innerWidth-140,e.clientX+150);ty=e.clientY;if(!raf)raf=requestAnimationFrame(go)});
  cats.addEventListener('pointerleave',()=>f.style.opacity=0);addEventListener('scroll',()=>f.style.opacity=0,{passive:true})}
}

/* the bell in Pizza Bell */
const bell=$('.ringer');if(bell){let ac,off;const say=$('b',bell),sub=$('span span',bell);
 bell.onclick=()=>{bell.classList.remove('go');void bell.offsetWidth;bell.classList.add('go');clearTimeout(off);off=setTimeout(()=>bell.classList.remove('go'),1500);
  say.textContent='Ding! Hungry now?';sub.textContent='Call your nearest outlet below.';
  const r=$('svg',bell).getBoundingClientRect();burst(document.body,18,260,{x:r.left+r.width/2,y:r.top+r.height/2,colors:['#fff','#ff8a8f','#fff'],ms:1700,fall:150});
  try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume&&ac.resume();const t=ac.currentTime;[[1568,.16,1.6],[3136,.06,.9],[4230,.03,.5]].forEach(([f,v,d])=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)})}catch{}}}

/* menu: dishes are dealt out, and each + throws a plate at your list */
const groups=$('#groups');if(groups){const list=$('#list');
 const deal=()=>{if(!live)return;groups.classList.remove('deal');$$('li',groups).slice(0,24).forEach((l,i)=>l.style.setProperty('--n',i));void groups.offsetWidth;groups.classList.add('deal');setTimeout(()=>groups.classList.remove('deal'),1200)};
 addEventListener('pb-cat',deal);deal();
 const pic={'Pizzas':'pizza_small','Pastas':'pasta_small','Subs':'sub_small','Salads':'salad_small','Desserts & Drinks':'mocktail_small','Breads':'garlic_bread'};
 const tally=()=>{const a=$('.bar a');let n=0;$$('#items b').forEach(b=>n+=+b.textContent);let t=$('.tally',a);if(!n||a.textContent.startsWith('View')){t&&t.remove();return}if(!t){t=document.createElement('span');t.className='tally';a.append(t)}t.textContent=n};
 addEventListener('pb-list',e=>{tally();const b=e.detail&&e.detail.from;if(!b||!live)return;
  const small=innerWidth<=1000&&$('.bar').offsetParent!==null||getComputedStyle($('.bar')).display!=='none',to=small?$('.bar a'):$('h2',list),A=b.getBoundingClientRect(),B=to.getBoundingClientRect(),im=new Image();
  im.className='flyer';im.alt='';im.src=`assets/images/${pic[e.detail.section]||'pizza_small'}_v01.webp`;document.body.append(im);
  const x0=A.left+A.width/2-27,y0=A.top+A.height/2-27,x1=B.left+Math.min(B.width/2,90)-27,y1=clamp(B.top+B.height/2-27,0,innerHeight-54),K=12;
  im.animate(Array.from({length:K+1},(_,i)=>{const t=i/K;return{transform:`translate(${x0+(x1-x0)*t}px,${y0+(y1-y0)*t-Math.sin(t*Math.PI)*110}px) rotate(${t*540}deg) scale(${1.1-t*.6})`,opacity:t>.92?.3:1}}),{duration:680,easing:'ease-in'}).onfinish=()=>{im.remove();to.classList.remove('bump');void to.offsetWidth;to.classList.add('bump')}});
 addEventListener('pb-view',tally);tally()}
dispatchEvent(new Event('scroll'));
}
