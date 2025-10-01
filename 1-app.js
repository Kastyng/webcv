/* ...existing code... (new file) ... */

/* Lightweight interaction layer:
   - Smooth scroll (native with small easing)
   - Intersection animations (fade + slide)
   - Parallax tilt for media-card & highlights
   - Simple nav toggle and button actions
*/

function qs(sel, el=document) { return el.querySelector(sel); }
function qsa(sel, el=document) { return Array.from(el.querySelectorAll(sel)); }

/* Smooth scroll helper */
function smoothScrollTo(el, offset=0){
  const top = el.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top, behavior:'smooth' });
}

/* Nav links and CTA scroll */
document.querySelectorAll('[data-scroll-to]').forEach(btn=>{
  btn.addEventListener('click', e=>{
    const target = qs(btn.getAttribute('data-scroll-to'));
    if(target) smoothScrollTo(target, -12);
  });
});

qs('.nav-toggle')?.addEventListener('click', ()=>{
  const links = qs('.nav-links');
  if(!links) return;
  links.style.display = links.style.display === 'flex' ? 'none' : 'flex';
});

/* Simple print/download actions */
qs('#downloadCv')?.addEventListener('click', ()=>{
  // Trigger print as simple "download"/save fallback
  window.print();
});
qs('#printCv')?.addEventListener('click', ()=> window.print());
qs('#applyNow')?.addEventListener('click', ()=>{
  const mail = 'mailto:brandoaguiliar@gmail.com?subject=Solicitud%20de%20Entrevista%20-%20Brandon%20Aguilar';
  window.location.href = mail;
});

/* Intersection reveal animations */
const appear = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('in-view');
      appear.unobserve(e.target);
    }
  });
},{threshold: 0.12});

qsa('[data-appear]').forEach(el=>{
  el.style.opacity = 0;
  el.style.transform = 'translateY(16px)';
  appear.observe(el);
});
document.addEventListener('animationend', ()=>{ /* no-op placeholder */ });

/* Add simple in-view transition via inline styles for compatibility */
const style = document.createElement('style');
style.textContent = `
[data-appear].in-view { opacity:1 !important; transform:translateY(0) !important; transition: all 700ms cubic-bezier(.16,.86,.32,1); }
.media-card { transform: translateZ(0); will-change: transform; }
`;
document.head.appendChild(style);

/* Parallax / tilt on mouse for elements with data-parallax or data-tilt */
function addTilt(el, strength=12){
  el.addEventListener('pointermove', (e)=>{
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rx = (-y * strength).toFixed(2);
    const ry = (x * strength).toFixed(2);
    el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateZ(6px)`;
  });
  el.addEventListener('pointerleave', ()=> el.style.transform = '');
}

/* Attach to hero media & highlight cards */
const media = qs('[data-parallax]');
if(media) addTilt(media, 16);
qsa('[data-tilt]').forEach(el=>{
  addTilt(el, 8);
  el.style.transition = 'transform .28s ease';
});

/* Subtle parallax on scroll for hero media */
window.addEventListener('scroll', ()=>{
  const hero = qs('#hero-media');
  if(!hero) return;
  const rect = hero.getBoundingClientRect();
  const mid = window.innerHeight/2;
  const diff = rect.top - mid;
  const offset = Math.max(Math.min(diff * -0.06, 18), -18);
  hero.style.transform = `translateY(${offset}px)`;
});

/* Accessibility: focus outlines for keyboard users */
document.addEventListener('keydown', (e)=>{
  if(e.key === 'Tab') document.body.classList.add('show-focus');
});

/* Simple progressive reveal for highlight cards */
qsa('.highlight-card').forEach((card, i)=>{
  card.style.opacity = 0;
  card.style.transform = 'translateY(18px)';
  setTimeout(()=>{ card.style.transition = 'all 520ms cubic-bezier(.2,.9,.2,1)'; card.style.opacity=1; card.style.transform='translateY(0)'; }, 120 + i*120);
});

/* Ensure images have alt text (fallback) */
qsa('img').forEach(img=>{
  if(!img.alt) img.alt = 'Imagen';
});

/* End of interactions */

