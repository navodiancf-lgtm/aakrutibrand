// Shows one view at a time: #home, #about (inside home), #menu, #locations.
{
const show=()=>{const h=location.hash.slice(1),v=['menu','locations'].includes(h)?h:'home';
 document.querySelectorAll('.view').forEach(e=>e.hidden=e.id!=='view-'+v);
 document.querySelectorAll('[data-nav]').forEach(a=>a.dataset.nav===v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 const first=document.querySelector('.bar a');first.textContent=v==='menu'?'My order list':'View menu';first.href='#menu';first.dataset.list=v==='menu'?'1':'';
 dispatchEvent(new Event('resize'));dispatchEvent(new Event('pb-view'));
 if(h==='about')document.getElementById('about').scrollIntoView({behavior:'instant'});else scrollTo({top:0,behavior:'instant'});
};
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;
 if(a.className==='skip'){e.preventDefault();document.getElementById('main').focus();return}
 if(a.dataset.list){e.preventDefault();document.getElementById('list').scrollIntoView();return}
 if(a.getAttribute('href')==='#menu')PB_CAT(a.dataset.cat||'All');
 const to=a.getAttribute('href');if(to===location.hash){e.preventDefault();show();return}
 if(/^#(home|about|menu|locations)$/.test(to)){const v=t=>/menu|loc/.test(t)?t:'#home';if(v(to)!==v(location.hash)){e.preventDefault();PB_WIPE(e,()=>{location.hash=to})}}
});
addEventListener('hashchange',show);show();
}
