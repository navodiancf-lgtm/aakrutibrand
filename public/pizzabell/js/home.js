{
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
/* 3D dish carousel */
const D=[
 ['pizza','Tandoori Paneer Pizza','Tandoori paneer, onion and capsicum.','Pizzas',true],
 ['pasta','Cheesy Pasta with Vegetables','Penne in red sauce, topped with mozzarella.','Pastas'],
 ['sub','Barbecue Paneer Sub','Smoky paneer and crisp veggies in barbecue sauce.','Subs'],
 ['salad','Farm Fresh Salad','Lettuce, tomatoes, olives, jalapeños and mushrooms.','Salads'],
 ['mocktail','Mocktails','Eight coolers, from Blue Lady to Spicy Mojito.','Desserts & Drinks'],
 ['dessert','Brownie with Vanilla Ice Cream','Chocolate brownie and a scoop of vanilla.','Desserts & Drinks']];
const stage=document.getElementById('stage'),thumbs=document.getElementById('thumbs'),N=D.length;
stage.insertAdjacentHTML('beforeend',D.map(([k,n],i)=>`<div class="dish"><img src="assets/images/${k}_v01.webp" alt="${i?'':n}" draggable="false"></div>`).join(''));
thumbs.innerHTML=D.map(([k,n])=>`<button aria-label="${n}" aria-pressed="false"><img src="assets/images/${k}_small_v01.webp" alt=""></button>`).join('')+'<button class="pause" aria-label="Pause animations"><i></i></button>';
const els=[...stage.querySelectorAll('.dish')],tb=[...thumbs.querySelectorAll('button:not(.pause)')],pause=thumbs.querySelector('.pause');
let pos=0,goal=0,shown=-1,raf=0,auto=PB_LIVE,hold=false,last=performance.now();
const draw=()=>{const w=stage.clientWidth;
 els.forEach((e,i)=>{let d=((i-pos)%N+N)%N;if(d>N/2)d-=N;const a=d/N*Math.PI*2,c=Math.cos(a),f=(c+1)/2;
  e.style.transform=`translate3d(${Math.sin(a)*w*.42}px,${-(1-f)*w*.36}px,0) scale(${.24+.76*Math.pow(f,1.5)}) rotate(${d*110}deg)`;e.style.zIndex=Math.round(f*100)});
 const k=((Math.round(goal)%N)+N)%N;
 if(k!==shown){shown=k;dispatchEvent(new Event('pb-dish'));const d=D[k];tb.forEach((b,i)=>b.setAttribute('aria-pressed',i===k));
  document.getElementById('dName').innerHTML=d[1]+(d[4]?'<span class="nj" title="Jain preparation is not available">NJ</span>':'');document.getElementById('dText').textContent=d[2];document.getElementById('dLink').dataset.cat=d[3]}};
const run=()=>{raf=0;const g=goal-pos;if(Math.abs(g)<.001){pos=goal;draw();return}pos+=g*(PB_LIVE?.085:1);draw();raf=requestAnimationFrame(run)};
const go=g=>{goal=g;last=performance.now();if(!raf)raf=requestAnimationFrame(run)};
tb.forEach((b,i)=>b.onclick=()=>{let d=((i-goal)%N+N)%N;if(d>N/2)d-=N;go(Math.round(goal+d))});
const mark=()=>{pause.classList.toggle('off',!auto);pause.setAttribute('aria-label',auto?'Pause animations':'Play animations')};
pause.onclick=()=>PB_CALM(auto);addEventListener('pb-still',()=>{auto=!document.body.classList.contains('still');hold=false;last=performance.now();mark()});mark();
let sx=null,sg=0;
stage.onpointerdown=e=>{sx=e.clientX;sg=goal;stage.setPointerCapture(e.pointerId)};
stage.onpointermove=e=>{if(sx!==null)go(sg-(e.clientX-sx)/stage.clientWidth*2.4)};
const up=e=>{if(sx===null)return;if(Math.abs(e.clientX-sx)<6)go(Math.round(sg)+1);else go(Math.round(goal));sx=null};
stage.onpointerup=up;stage.onpointercancel=up;
const hero=document.querySelector('.hero');hero.onpointerenter=e=>{if(e.pointerType==='mouse')hold=true};hero.onpointerleave=()=>hold=false;
setInterval(()=>{if(auto&&!hold&&sx===null&&!document.hidden&&stage.clientWidth&&scrollY<innerHeight*.6&&performance.now()-last>3200)go(Math.round(goal)+1)},400);
addEventListener('resize',draw);draw();

/* Scroll story: crust, size, toppings */
const C=[50.1,49.8],R=78,box=document.getElementById('slices');
box.innerHTML=Array.from({length:8},(_,i)=>{const p=a=>`${C[0]+R*Math.sin(a*Math.PI/180)}% ${C[1]-R*Math.cos(a*Math.PI/180)}%`;return `<i style="clip-path:polygon(${C[0]}% ${C[1]}%,${p(i*45-.15)},${p(i*45+22.5)},${p(i*45+45.15)})"></i>`}).join('');
const sl=[...box.children],pie=document.getElementById('pie');
const icons=[ // line drawings in the style of the brand poster
 '<circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="8"/><path d="M13 17q3-5 8-6"/>',
 '<circle cx="24" cy="24" r="20"/><circle cx="24" cy="24" r="14"/><circle cx="24" cy="24" r="8"/>',
 '<path d="M5 24C5 11 14 5 24 5s19 6 19 19c-6 3-11 3-14 2v13c0 5-10 5-10 0V26c-4 1-9 1-14-2zM13 17q3-5 8-6"/>',
 '<circle cx="24" cy="24" r="20"/><path d="M24 20V9q9 0 12 7zM21 23l-10-5q-3 9 3 14zM27 24l10-2q1 10-7 14zM23 28l-6 9q7 4 12 0z"/>',
 '<path d="M36 12C40 28 24 42 5 41c14-5 19-15 20-28 3-5 9-5 11-1zM31 9q1-5 6-6M31 17q0 10-8 16"/>',
 '<path d="M24 4c11 8 11 30 0 40C13 34 13 12 24 4zM17 17h14M15 26h18M18 35h12M24 5v38"/>',
 '<circle cx="24" cy="24" r="18"/><circle cx="24" cy="24" r="11"/><path d="M24 13v22M13 24h22"/><circle cx="19" cy="19" r="1"/><circle cx="29" cy="29" r="1"/>',
 '<path d="M8 40C6 18 20 6 41 6c1 21-12 34-33 34zM8 40 32 15M18 30V19M24 24h10"/>'];
pie.insertAdjacentHTML('beforeend',icons.map(p=>`<svg class="top-i" viewBox="0 0 48 48" aria-hidden="true">${p}</svg>`).join(''));
const ic=[...pie.querySelectorAll('.top-i')],inch=document.getElementById('inch'),steps=[...document.querySelectorAll('.step')],dots=[...document.querySelectorAll('.dots i')],sizes=[...document.querySelectorAll('#sizes li')],sec=document.querySelector('.build'),crusts=[...steps[0].querySelectorAll('li')],tops=[...steps[2].querySelectorAll('li')];
if(PB_LIVE){
 const S=[8,10,12],root=document.documentElement;
 // Pin the story only when the window is tall enough to show the options. Height-only changes are ignored on touch, where the address bar causes them.
 let was=0;const fit=()=>{if(was===innerWidth&&matchMedia('(pointer:coarse)').matches)return;was=innerWidth;const on=innerHeight>=(innerWidth<=900?640:610);root.classList.toggle('pinned',on);
  if(!on){[box,...sl,...ic].forEach(e=>e.style.cssText=e.style.cssText.replace(/(transform|opacity):[^;]*;?/g,''));inch.style.opacity=0;document.querySelectorAll('.step li.on').forEach(e=>e.classList.remove('on'))}};
 fit();addEventListener('resize',fit);
 PB_SCROLL.push(()=>{if(!root.classList.contains('pinned'))return;const r=sec.getBoundingClientRect(),h=innerHeight;if(r.bottom<-50||r.top>h+50)return;
  const p=clamp((86-r.top)/(r.height-h+86)),st=Math.min(2,Math.floor(p*3)),q=clamp((p-1/3)*3),x=ease(clamp((p-.68)/.2));
  const enter=clamp((h-r.top)/h);
  steps.forEach((e,i)=>{e.classList.toggle('on',i===st);e.classList.toggle('gone',i<st)});
  dots.forEach((e,i)=>e.style.setProperty('--p',clamp(p*3-i)));
  const si=Math.min(2,Math.floor(q*3)); let sc=1;
  if(p<1/3)sc=1-ease(clamp((p-.24)/.09))/3; else if(p<2/3){const u=q*3,k=Math.floor(Math.min(u,2)),f=ease(clamp((u-k-.65)/.35));sc=(S[k]+(k<2?(S[k+1]-S[k])*f:0))/12}
  sizes.forEach((e,i)=>e.classList.toggle('on',st===1&&i===si));crusts.forEach((e,i)=>e.classList.toggle('on',st===0&&i===Math.min(3,Math.floor(p*12))));tops.forEach((e,i)=>e.classList.toggle('on',st===2&&i<=(p-.7)/.27*7));inch.textContent=S[si]+'″';inch.style.opacity=st===1?1:0;
  sc*=1-.24*x;
  box.style.transform=`rotateX(${(1-ease(enter))*62+(1-clamp(p/.16))*26}deg) rotate(${p*150}deg) scale(${sc})`;
  const w=pie.clientWidth;
  sl.forEach((e,i)=>{const a=(i*45+22.5)*Math.PI/180;e.style.transform=`translate(${Math.sin(a)*x*w*.085}px,${-Math.cos(a)*x*w*.085}px)`});
  ic.forEach((e,i)=>{const a=(i*45+p*80)*Math.PI/180,d=x*w*.445;e.style.opacity=clamp(x*1.6-.5);e.style.transform=`translate(${Math.sin(a)*d}px,${-Math.cos(a)*d}px) rotate(${(1-x)*-240+p*60}deg)`});
 });
 dispatchEvent(new Event('scroll'));
}
/* Category list with live counts */
const pic={'Starters & Appetizers':'art/mushroom_a_v01','Breads':'images/garlic_bread_v01','Pastas':'images/pasta_small_v01','Subs':'images/sub_small_v01','Salads':'images/salad_small_v01','Pizzas':'images/pizza_small_v01','Desserts & Drinks':'images/mocktail_small_v01'};
const count={};PB_MENU.forEach(g=>count[g.section]=(count[g.section]||0)+g.items.length);
document.getElementById('cats').innerHTML=['Pizzas','Pastas','Subs','Salads','Desserts & Drinks','Breads','Starters & Appetizers'].map(s=>`<li><a href="#menu" data-cat="${s.replace('&','&amp;')}">${pic[s]?`<img src="assets/${pic[s]}.webp" alt="" loading="lazy">`:''}${s.replace('&','&amp;')}<span>${count[s]} dishes</span></a></li>`).join('');
}
