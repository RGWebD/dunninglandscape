(()=>{const KEY='dpl-gallery-v1';const grid=document.getElementById('gal');if(!grid)return;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const render=items=>{grid.innerHTML=items.map(p=>'<button class="tile rv in" aria-label="Open photo"><img src="'+esc(p.src)+'" data-full="'+esc(p.full||p.src)+'" alt="'+esc(p.alt)+'" loading="lazy"></button>').join('')};
fetch('gallery.json').then(r=>r.json()).then(base=>{let items=base;try{const ls=JSON.parse(localStorage.getItem(KEY)||'null');if(Array.isArray(ls))items=ls}catch(e){}render(items)}).catch(()=>{});})();
