// ── INTERSECTION OBSERVER for scroll animations ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animationPlayState = 'running';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.animate-in').forEach(el => {
  el.style.animationPlayState = 'paused';
  observer.observe(el);
});

// ── TOOL ICONS – replace with colored text badges if images fail ──
const toolMap = {
  'Photoshop':         { label: 'Ps', color: '#31a8ff' },
  'Illustrator':       { label: 'Ai', color: '#ff9a00' },
  'Affinity':          { label: 'Af', color: '#7e4dd2' },
  'Krita':             { label: 'Kr', color: '#3db4f2' },
  'Maya':              { label: 'Ma', color: '#37a5e7' },
  'Blender':           { label: 'Bl', color: '#e87d0d' },
  'Substance Painter': { label: 'Sp', color: '#a24121' },
};

document.querySelectorAll('.tool-icon').forEach(icon => {
  const title = icon.getAttribute('title');
  const img = icon.querySelector('img');
  if (img) {
    img.addEventListener('error', () => {
      const info = toolMap[title] || { label: title?.slice(0,2) || '?', color: '#888' };
      icon.innerHTML = `<span class="tool-text" style="color:${info.color};font-size:13px;font-weight:800;font-family:'Syne',sans-serif;">${info.label}</span>`;
    });
  }
});

// ── CURSOR GLOW EFFECT ──
const glow = document.createElement('div');
glow.style.cssText = `
  position:fixed; pointer-events:none; z-index:9998;
  width:300px; height:300px; border-radius:50%;
  background:radial-gradient(circle, rgba(200,169,110,0.05) 0%, transparent 70%);
  transform:translate(-50%,-50%); transition:opacity 0.3s ease;
  top:0; left:0;
`;
document.body.appendChild(glow);

let mouseX = 0, mouseY = 0;
let glowX = 0, glowY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animateGlow() {
  glowX += (mouseX - glowX) * 0.08;
  glowY += (mouseY - glowY) * 0.08;
  glow.style.left = glowX + 'px';
  glow.style.top  = glowY + 'px';
  requestAnimationFrame(animateGlow);
}
animateGlow();

// ── STAGGERED TAG ANIMATIONS ──
document.querySelectorAll('.tag').forEach((tag, i) => {
  tag.style.animationDelay = `${0.7 + i * 0.07}s`;
  tag.style.opacity = '0';
  tag.style.animation = `fadeUp 0.4s cubic-bezier(0.22,1,0.36,1) forwards`;
  tag.style.animationDelay = `${0.75 + i * 0.07}s`;
});

// ── TOOL ICON STAGGER ──
document.querySelectorAll('.tool-icon').forEach((icon, i) => {
  icon.style.opacity = '0';
  icon.style.animation = 'fadeUp 0.4s cubic-bezier(0.22,1,0.36,1) forwards';
  icon.style.animationDelay = `${0.35 + i * 0.06}s`;
});

// ── CHIP hover ripple ──
document.querySelectorAll('.chip').forEach(chip => {
  chip.addEventListener('mouseenter', function(e) {
    const rect = this.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position:absolute; border-radius:50%;
      background:rgba(200,169,110,0.15);
      width:10px; height:10px;
      left:${e.clientX - rect.left - 5}px;
      top:${e.clientY - rect.top - 5}px;
      transform:scale(0); pointer-events:none;
      animation:ripple 0.4s ease-out forwards;
    `;
    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 400);
  });
});

// inject ripple keyframe
const style = document.createElement('style');
style.textContent = `@keyframes ripple { to { transform:scale(20); opacity:0; } }`;
document.head.appendChild(style);
