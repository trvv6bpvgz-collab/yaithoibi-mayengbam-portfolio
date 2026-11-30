const progress=document.getElementById('progress');window.addEventListener('scroll',()=>{const h=document.documentElement;progress.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'});
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
document.getElementById('year').textContent=new Date().getFullYear();
document.getElementById('menuBtn').addEventListener('click',()=>document.getElementById('nav').classList.toggle('open'));document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>document.getElementById('nav').classList.remove('open')));
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');document.querySelectorAll('.project-card').forEach(card=>card.classList.toggle('hidden',btn.dataset.filter!=='all'&&card.dataset.category!==btn.dataset.filter))}));
const modal=document.getElementById('modal');document.querySelectorAll('.project-open').forEach(btn=>btn.addEventListener('click',()=>{document.getElementById('modalTitle').textContent=btn.dataset.title;document.getElementById('modalText').textContent=btn.dataset.detail;modal.classList.add('show');modal.setAttribute('aria-hidden','false')}));function closeModal(){modal.classList.remove('show');modal.setAttribute('aria-hidden','true')}document.getElementById('modalClose').addEventListener('click',closeModal);modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});

// Certification filters and large photo preview.
document.querySelectorAll('.cert-filter').forEach(btn=>btn.addEventListener('click',()=>{
  document.querySelectorAll('.cert-filter').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.cert-card').forEach(card=>card.classList.toggle('hidden',btn.dataset.certFilter!=='all'&&card.dataset.certCategory!==btn.dataset.certFilter));
}));
const certModal=document.getElementById('certModal');
let certPhotoList=[];
let certPhotoIndex=0;
const certPreview=document.getElementById('certModalImage');
function showCertPhoto(){
  if(!certPhotoList.length)return;
  certPreview.onerror=()=>{certPreview.onerror=null;certPreview.src='receiving-photos/receiving-placeholder.svg'};
  certPreview.src=certPhotoList[certPhotoIndex];
  document.getElementById('certPhotoCount').textContent=`PHOTO ${certPhotoIndex+1} / ${certPhotoList.length}`;
  const multiple=certPhotoList.length>1;
  document.getElementById('certPhotoPrev').hidden=!multiple;
  document.getElementById('certPhotoNext').hidden=!multiple;
}
document.querySelectorAll('.cert-view').forEach(btn=>btn.addEventListener('click',()=>{
  document.getElementById('certModalTitle').textContent=btn.dataset.certTitle;
  document.getElementById('certModalIssuer').textContent=btn.dataset.certIssuer;
  document.getElementById('certModalDate').textContent=btn.dataset.certDate;
  document.getElementById('certModalDescription').textContent=btn.dataset.certDescription;
  document.getElementById('certModalSkills').textContent=btn.dataset.certSkills;
  document.getElementById('certModalId').textContent=btn.dataset.certId;
  certPhotoList=(btn.dataset.receivedPhotos||'receiving-photos/receiving-placeholder.svg').split(',').map(path=>path.trim()).filter(Boolean);
  certPhotoIndex=0;
  showCertPhoto();
  certModal.classList.add('show');certModal.setAttribute('aria-hidden','false');
}));
document.getElementById('certPhotoPrev').addEventListener('click',()=>{certPhotoIndex=(certPhotoIndex-1+certPhotoList.length)%certPhotoList.length;showCertPhoto()});
document.getElementById('certPhotoNext').addEventListener('click',()=>{certPhotoIndex=(certPhotoIndex+1)%certPhotoList.length;showCertPhoto()});
function closeCertModal(){certModal.classList.remove('show');certModal.setAttribute('aria-hidden','true')}
document.getElementById('certModalClose').addEventListener('click',closeCertModal);
certModal.addEventListener('click',e=>{if(e.target===certModal)closeCertModal()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeCertModal()});

// Smooth, animated skill category accordions.
document.querySelectorAll('.skill-group').forEach(group=>{
  const button=group.querySelector('.skill-toggle');
  const details=group.querySelector('.skill-details');
  group.classList.toggle('is-collapsed',button.getAttribute('aria-expanded')!=='true');
  button.addEventListener('click',()=>{
    const expanded=button.getAttribute('aria-expanded')==='true';
    button.setAttribute('aria-expanded',String(!expanded));
    group.classList.toggle('is-collapsed',expanded);
    button.querySelector('.skill-chevron').textContent=expanded?'+':'−';
  });
});

// Smoothly reveal the related certificate when an experience link is selected.
document.querySelectorAll('.experience-cert-link').forEach(link=>link.addEventListener('click',()=>{
  const target=document.querySelector(link.getAttribute('href'));
  if(target){target.classList.add('certificate-highlight');setTimeout(()=>target.classList.remove('certificate-highlight'),1800)}
}));

// Read-only candle revenue chart. Edit only the data-value attributes in index.html.
(()=>{
  const dots=[...document.querySelectorAll('#candleRevenueDots circle')];
  const totalNode=document.getElementById('candleRevenueTotal');
  if(!dots.length||!totalNode)return;
  const values=dots.map(dot=>Math.max(0,Number(dot.dataset.value)||0));
  const total=values.reduce((sum,value)=>sum+value,0);
  const peak=Math.max(...values,0);
  const xs=[24,112,200,294], baseline=104, top=20;
  const ys=values.map(value=>baseline-(peak?value/peak:0)*(baseline-top));
  document.getElementById('candleRevenueLine').setAttribute('points',xs.map((x,i)=>`${x},${ys[i]}`).join(' '));
  dots.forEach((dot,i)=>{dot.setAttribute('cy',ys[i]);dot.setAttribute('aria-label',`Week ${i+1}: ₹${values[i].toLocaleString('en-IN')}`)});
  totalNode.textContent='₹'+total.toLocaleString('en-IN');
  document.getElementById('candleRevenuePeak').textContent='Peak: ₹'+peak.toLocaleString('en-IN');
})();

// ===== Fun & interactive layer =====
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer=matchMedia('(hover: hover) and (pointer: fine)').matches;

// Soft cursor glow
(()=>{const g=document.getElementById('cursorGlow');if(!g||!finePointer||reduceMotion)return;
  addEventListener('mousemove',e=>{g.style.opacity=1;g.style.left=e.clientX+'px';g.style.top=e.clientY+'px'});
  document.addEventListener('mouseleave',()=>g.style.opacity=0);})();

// Back-to-top + scrollspy
(()=>{const t=document.getElementById('toTop');
  t.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
  addEventListener('scroll',()=>t.classList.toggle('show',scrollY>600),{passive:true});
  const links=[...document.querySelectorAll('#nav a')];
  const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){links.forEach(l=>l.classList.toggle('active',l.getAttribute('href')==='#'+e.target.id))}}),{rootMargin:'-45% 0px -50% 0px'});
  links.forEach(l=>{const s=document.querySelector(l.getAttribute('href'));if(s)spy.observe(s)});})();

// Typewriter in hero
(()=>{const el=document.getElementById('typed');if(!el)return;
  const words=['talent acquisition','people operations','employee engagement','small business ideas','learning by doing'];
  if(reduceMotion){el.textContent=words[0];return}
  let w=0,c=0,del=false;
  (function tick(){const word=words[w];el.textContent=word.slice(0,c);
    if(!del&&c===word.length){del=true;return setTimeout(tick,1400)}
    if(del&&c===0){del=false;w=(w+1)%words.length}
    c+=del?-1:1;setTimeout(tick,del?35:70)})();})();

// Animated stat counters
(()=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);
    const n=+e.target.dataset.count,t0=performance.now();
    (function f(t){const p=Math.min((t-t0)/1200,1);e.target.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0);}),{threshold:.6});
  document.querySelectorAll('[data-count]').forEach(el=>io.observe(el));})();

// 3D tilt on cards
(()=>{if(!finePointer||reduceMotion)return;
  document.querySelectorAll('.project-card,.edu-card,.stat,.pillar').forEach(card=>{card.classList.add('tilt');
    card.addEventListener('mousemove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      card.classList.add('is-tilting');card.style.transform=`perspective(800px) rotateX(${-y*7}deg) rotateY(${x*7}deg) translateY(-4px)`});
    card.addEventListener('mouseleave',()=>{card.classList.remove('is-tilting');card.style.transform=''});});})();

// Hero parallax
(()=>{const v=document.getElementById('heroVisual');if(!v||!finePointer||reduceMotion)return;
  v.addEventListener('mousemove',e=>{const r=v.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    v.querySelector('.profile-placeholder').style.transform=`translate(${x*-14}px,${y*-14}px)`;
    v.querySelector('.card-top').style.transform=`translate(${x*24}px,${y*24}px)`;
    v.querySelector('.card-bottom').style.transform=`translate(${x*-24}px,${y*-24}px)`});
  v.addEventListener('mouseleave',()=>v.querySelectorAll('.profile-placeholder,.float-card').forEach(n=>n.style.transform=''));})();

// Magnetic buttons
(()=>{if(!finePointer||reduceMotion)return;
  document.querySelectorAll('.btn,.nav-cta').forEach(b=>{
    b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.28}px)`});
    b.addEventListener('mouseleave',()=>b.style.transform='');});})();

// Sparkle burst (blue / grey) on chips, brand and filter buttons
function burst(x,y,n=14){if(reduceMotion)return;const cols=['#2864a8','#79a9d8','#9bc2e6','#b8c2cc','#dceafa'];
  for(let i=0;i<n;i++){const s=document.createElement('i');s.className='spark-burst';const a=Math.random()*Math.PI*2,d=30+Math.random()*60;
    s.style.cssText=`left:${x}px;top:${y}px;background:${cols[i%cols.length]};--dx:${Math.cos(a)*d}px;--dy:${Math.sin(a)*d}px`;
    document.body.appendChild(s);setTimeout(()=>s.remove(),850)}}
document.querySelectorAll('.chips span,.skill-details span,.spot-chips span').forEach(c=>c.addEventListener('click',e=>{c.classList.toggle('popped');burst(e.clientX,e.clientY,10)}));
document.querySelector('.brand').addEventListener('click',e=>burst(e.clientX,e.clientY,26));
document.querySelectorAll('.filter,.cert-filter,.spot-tab').forEach(b=>b.addEventListener('click',e=>burst(e.clientX,e.clientY,8)));

// Yuki spotlight: tarnish slider, tabs, revenue count-up
(()=>{const demo=document.getElementById('shineDemo'),range=document.getElementById('shineRange');
  if(demo&&range){const set=()=>demo.style.setProperty('--pos',range.value+'%');range.addEventListener('input',set);set();
    const io=new IntersectionObserver(es=>{if(es[0].isIntersecting&&!reduceMotion){io.disconnect();let v=50,t0=performance.now();
      (function a(t){const p=(t-t0)/1800;if(p>=1){range.value=50;set();return}v=50+Math.sin(p*Math.PI*2)*35;range.value=v;set();requestAnimationFrame(a)})(t0)}},{threshold:.6});io.observe(demo);}
  const tabs=document.querySelectorAll('.spot-tab'),panes=document.querySelectorAll('.spot-pane');
  const rev=document.getElementById('yukiRevenue'),fill=document.getElementById('goalFill');
  function countUp(){const target=+rev.dataset.target,t0=performance.now();fill.style.width='0';
    requestAnimationFrame(()=>requestAnimationFrame(()=>fill.style.width='100%'));
    (function f(t){const p=Math.min((t-t0)/1500,1);rev.textContent='₹'+Math.round(target*(1-Math.pow(1-p,3))).toLocaleString('en-IN');if(p<1)requestAnimationFrame(f)})(t0)}
  tabs.forEach(t=>t.addEventListener('click',()=>{tabs.forEach(x=>x.classList.toggle('active',x===t));
    panes.forEach(p=>p.classList.toggle('show',p.dataset.pane===t.dataset.tab));if(t.dataset.tab==='numbers')countUp()}));
  document.getElementById('replayRevenue').addEventListener('click',countUp);
  document.querySelectorAll('.spot-link').forEach(l=>l.addEventListener('click',()=>{const s=document.getElementById('yuki');s.classList.remove('flash');void s.offsetWidth;s.classList.add('flash')}));})();
