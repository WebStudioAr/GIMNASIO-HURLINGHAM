// nav scroll
const nav = document.getElementById('nav');
window.addEventListener('scroll', ()=>{ nav.classList.toggle('scrolled', window.scrollY > 32); });

// mobile menu toggle
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
navToggle.addEventListener('click', ()=>{
  navToggle.classList.toggle('active');
  navMenu.classList.toggle('mobile-open');
});
navMenu.querySelectorAll('a').forEach(link=>{ link.addEventListener('click', ()=>{
  navToggle.classList.remove('active');
  navMenu.classList.remove('mobile-open');
}); });

// reveal on scroll
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
},{threshold:0.12, rootMargin:'0px 0px -50px 0px'});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// FAQ
document.querySelectorAll('.faq-item').forEach(item=>{
  item.addEventListener('click', ()=>{
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i=>i.classList.remove('open'));
    if(!wasOpen) item.classList.add('open');
  });
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', (e)=>{
    const id = a.getAttribute('href');
    if(id.length>1){
      const t = document.querySelector(id);
      if(t){ e.preventDefault(); t.scrollIntoView ? window.scrollTo({top: t.getBoundingClientRect().top + window.scrollY - 60, behavior:'smooth'}) : null; }
    }
  });
});

// Apply tweaks
function applyTweaks(t){
  const root = document.documentElement;
  const hue = t.blueHue;
  const intensity = t.glowIntensity / 100;
  // shift hue via filter on root? Better: rebuild palette via OKLCH-ish using HSL approximation
  root.style.setProperty('--blue', `hsl(${hue}, 100%, 50%)`);
  root.style.setProperty('--blue-glow', `hsl(${Math.min(hue+10,260)}, 100%, ${50 + 12*intensity}%)`);
  root.style.setProperty('--blue-deep', `hsl(${hue}, 80%, 15%)`);
  document.body.classList.toggle('cinematic', !!t.cinematic);
  document.querySelectorAll('.hero-grid, .cta-final').forEach(el=>{
    el.style.setProperty('--grid-opacity', t.showGrid ? '1' : '0');
  });
  const grid = document.querySelector('.hero-grid');
  if(grid) grid.style.display = t.showGrid ? 'block' : 'none';
}
applyTweaks(window.__TWEAKS);
