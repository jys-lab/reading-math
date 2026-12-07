'use strict';
const $=s=>document.querySelector(s), q=new URLSearchParams(location.search);
const academy=(q.get('name')||'').trim().slice(0,60), tel=(q.get('tel')||'').trim().slice(0,30);
if(academy){$('#personal').hidden=false;$('#personal').textContent=academy+'에서 학부모님께 드리는 수학 학습 안내';$('#academy-title').textContent=academy;document.title=academy+' · 리딩수학 학습 안내';}
const digits=tel.replace(/[^0-9+]/g,'');
if(digits&&/^\+?[0-9]{7,15}$/.test(digits)){$('#call').hidden=false;$('#call').href='tel:'+digits;$('#call').textContent='전화 상담  '+tel;$('#contact-hint').hidden=true;}
if(q.get('purpose')==='seminar'){
 $('#event').hidden=false;$('#sticky-label').textContent='리딩수학 설명회 안내';
 $('#event-when').textContent='일시: '+(q.get('when')||'학원에 문의해 주세요.');
 $('#event-place').textContent='장소: '+(q.get('place')||'학원에 문의해 주세요.');
}
const viewer=$('#viewer');
document.querySelectorAll('.zoom').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();$('#full-screen').src=a.href;$('#full-screen').alt=a.dataset.caption;$('#caption').textContent=a.dataset.caption;viewer.showModal();}));
$('#close').addEventListener('click',()=>viewer.close());
viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close();});

// Reveal headings once, without moving body copy or learning screenshots.
if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
 document.documentElement.classList.add('motion-ready');
 const reveal=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add('is-visible');reveal.unobserve(entry.target);}}},{threshold:.20});
 document.querySelectorAll('.panel').forEach(p=>reveal.observe(p));
}
