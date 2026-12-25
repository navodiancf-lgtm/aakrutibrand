{
const M=PB_MENU,O=PB_OUTLETS,$=id=>document.getElementById(id),esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const all=M.flatMap(g=>g.items.map(i=>g.name+' | '+i[0])),secs=['All',...new Set(M.map(g=>g.section))];
let cat='All';
let cart={};try{cart=JSON.parse(localStorage.getItem('pb-list'))||{}}catch{}
for(const k in cart)if(!all.includes(k)||!(cart[k]>0))delete cart[k];
const label=k=>{const [g,n]=k.split(' | ');return /Pizza|Subs|Khaas/.test(g)&&!/Pizza/.test(n)?n+(/Subs/.test(g)?' (sub)':' (pizza)'):n};
$('tabs').innerHTML=secs.map(s=>`<button data-s="${esc(s)}">${esc(s)}</button>`).join('');
$('outlet').innerHTML=O.map((o,i)=>`<option value="${i}">${o.name}</option>`).join('');
const lab=k=>`Add ${label(k)} to my list${cart[k]?`, ${cart[k]} in list`:''}`;
const draw=()=>{const t=$('q').value.trim().toLowerCase(),j=$('jain').checked;let n=0;
 $('groups').innerHTML=M.filter(g=>cat==='All'||g.section===cat).map(g=>{
  const it=g.items.filter(([a,d='',nj])=>!(j&&nj)&&[g.name,g.section,a,d].join(' ').toLowerCase().includes(t));n+=it.length;
  return it.length?`<section class="grp"><h2>${esc(g.name)}</h2><ul>${it.map(([a,d,nj])=>{const k=g.name+' | '+a,c=cart[k];return `<li><div><h3>${esc(a)}${nj?'<span class="nj" title="Jain preparation is not available">NJ</span>':''}</h3>${d?`<p>${esc(d)}</p>`:''}</div><button class="add ${c?'has':''}" data-k="${esc(k)}" aria-label="${esc(lab(k))}">${c||'+'}</button></li>`}).join('')}</ul></section>`:''}).join('')||'<p>No dishes match. Try another word or category.</p>';
 $('count').textContent=`${n} of ${all.length} dishes`;
 $('pizzaInfo').hidden=!!t||!['All','Pizzas'].includes(cat);$('breadInfo').hidden=!!t||!['All','Breads'].includes(cat);
 document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===cat))};
const list=()=>{const ks=Object.keys(cart),o=O[$('outlet').value];try{localStorage.setItem('pb-list',JSON.stringify(cart))}catch{}
 $('items').innerHTML=ks.map(k=>`<li><span>${esc(label(k))}</span><button data-d="-1" data-k="${esc(k)}" aria-label="One less ${esc(label(k))}">−</button><b>${cart[k]}</b><button data-d="1" data-k="${esc(k)}" aria-label="One more ${esc(label(k))}">+</button></li>`).join('');
 $('empty').hidden=!!ks.length;$('full').hidden=!ks.length;$('call').href='tel:'+o.phone.replace(/\s/g,'');$('call').textContent='Call '+o.phone};
const change=(k,d,from)=>{cart[k]=(cart[k]||0)+d;if(cart[k]<1)delete cart[k];list();dispatchEvent(new CustomEvent('pb-list',{detail:{from,section:M.find(g=>g.name===k.split(' | ')[0]).section}}));
 $('said').textContent=`${label(k)}, ${cart[k]||0} in your list`;
 document.querySelectorAll('.add').forEach(b=>{if(b.dataset.k===k){b.textContent=cart[k]||'+';b.setAttribute('aria-label',lab(k));b.classList.toggle('has',!!cart[k]);b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')}})};
// Keep the tabs just under the header, and tell the browser how much the sticky bar covers.
const tools=document.querySelector('.tools'),tabs=$('tabs'),head=document.querySelector('#list h2');let cover=230;
const fit=()=>{const root=document.documentElement;if(!tools.offsetHeight){root.style.scrollPaddingTop='';return}
 const h=$('top').offsetHeight,top=innerWidth<=900?h-tabs.offsetTop+8:h;tools.style.setProperty('--tt',top+'px');cover=top+tools.offsetHeight;root.style.scrollPaddingTop=cover+12+'px';
 const b=tabs.querySelector('[aria-pressed=true]');if(b)tabs.scrollLeft=b.offsetLeft-tabs.offsetLeft-(tabs.clientWidth-b.offsetWidth)/2};
const toTop=()=>{const y=$('body').getBoundingClientRect().top+scrollY-cover;if(scrollY>y)scrollTo({top:y,behavior:'instant'})};
for(const e of ['resize','pb-cat','pb-view','load'])addEventListener(e,fit);
addEventListener('pageshow',()=>{if($('q').value||$('jain').checked)draw();list()}); // Back can refill the fields after this script ran
$('groups').onclick=e=>{const b=e.target.closest('.add');if(b)change(b.dataset.k,1,b)};
$('items').onclick=e=>{const b=e.target.closest('button');if(!b)return;const {k,d}=b.dataset,i=[...$('items').children].indexOf(b.closest('li'));change(k,+d);
 const all=[...$('items').querySelectorAll('button')],li=$('items').children;(all.find(x=>x.dataset.k===k&&x.dataset.d===d)||(li.length?li[Math.min(i,li.length-1)].querySelector('button'):head)).focus({preventScroll:true})};
$('tabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;cat=b.dataset.s;draw();dispatchEvent(new Event('pb-cat'));toTop()};
$('q').oninput=$('jain').onchange=()=>{draw();toTop()};$('outlet').onchange=list;
$('clear').onclick=()=>{cart={};list();draw();$('said').textContent='Your list is empty';head.focus({preventScroll:true});dispatchEvent(new CustomEvent('pb-list'))};
$('copy').onclick=async()=>{const t='My Pizza Bell order:\n'+Object.entries(cart).map(([k,n])=>n+' x '+label(k)).join('\n');try{await navigator.clipboard.writeText(t);$('copy').textContent='Copied'}catch{$('copy').textContent='Copy failed'}setTimeout(()=>$('copy').textContent='Copy list',1600)};
addEventListener('DOMContentLoaded',fit);
draw();list();
window.PB_CAT=s=>{if(secs.includes(s)){cat=s;$('q').value='';draw();dispatchEvent(new Event('pb-cat'))}};
}
