// ============================================================
// BUBU CARWORLD — script.js v2.0 Ultra Premium
// ============================================================

// ── FIREBASE IMPORTS ─────────────────────────────────────────
let _getVehicleStatus = null;
let _submitEnquiry    = null;

(async () => {
  try {
    const mod = await import('./firebase-config.js');
    _getVehicleStatus = mod.getVehicleStatus;
    _submitEnquiry    = mod.submitEnquiry;
  } catch (e) {
    console.warn('Firebase module not loaded:', e.message);
  }
})();

// ── AOS ──────────────────────────────────────────────────────
function startAOS() {
  if (typeof AOS !== 'undefined') {
    AOS.init({ duration: 750, once: true, offset: 45, easing: 'ease-out-cubic' });
  }
}
if (document.readyState === 'complete') startAOS();
else window.addEventListener('load', startAOS);

// ── NAV TOP OFFSET ───────────────────────────────────────────
function syncNavTop() {
  const bar = document.getElementById('ann');
  const nav = document.getElementById('nav');
  if (bar && nav) nav.style.top = bar.offsetHeight + 'px';
}
document.addEventListener('DOMContentLoaded', syncNavTop);
window.addEventListener('resize', syncNavTop, { passive: true });

// ── SCROLL: progress + navbar + back-to-top ──────────────────
const sbEl   = document.getElementById('sb');
const navEl  = document.getElementById('nav');
const bttBtn = document.getElementById('btt');

window.addEventListener('scroll', () => {
  const s    = window.scrollY;
  const maxS = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  if (sbEl)   sbEl.style.width = (s / maxS * 100) + '%';
  if (navEl)  navEl.classList.toggle('solid', s > 60);
  if (bttBtn) bttBtn.classList.toggle('show', s > 350);
}, { passive: true });

// ── PREMIUM DUAL CURSOR (dot + ring) ─────────────────────────
(function() {
  const dot  = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;
  if (window.innerWidth <= 900) return; // skip on touch

  let mx = -200, my = -200;
  let rx = -200, ry = -200;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  }, { passive: true });

  // Ring follows with lag
  function animRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(animRing);
  }
  animRing();

  document.addEventListener('mouseleave', () => {
    if (dot)  dot.style.opacity = '0';
    if (ring) ring.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    if (dot)  dot.style.opacity = '1';
    if (ring) ring.style.opacity = '1';
  });

  document.querySelectorAll('a, button, .sc, .tc-card, .a-feat, .gi, .ba-slider').forEach(el => {
    el.addEventListener('mouseenter', () => {
      dot.classList.add('hovering');
      ring.style.width = '56px';
      ring.style.height = '56px';
      ring.style.borderColor = 'rgba(201,168,76,.5)';
    });
    el.addEventListener('mouseleave', () => {
      dot.classList.remove('hovering');
      ring.style.width = '36px';
      ring.style.height = '36px';
      ring.style.borderColor = 'rgba(201,168,76,.35)';
    });
  });
})();

// ── HAMBURGER MENU ───────────────────────────────────────────
const hmbgBtn = document.getElementById('hmbg');
const mobMenu = document.getElementById('mob');
const mobOv   = document.getElementById('mobov');

if (hmbgBtn) {
  function closeMob() {
    hmbgBtn.classList.remove('open');
    if (mobMenu) mobMenu.classList.remove('open');
    if (mobOv)   mobOv.classList.remove('open');
    document.body.style.overflow = '';
  }
  hmbgBtn.addEventListener('click', () => {
    const isOpen = mobMenu && mobMenu.classList.contains('open');
    if (isOpen) { closeMob(); }
    else {
      hmbgBtn.classList.add('open');
      if (mobMenu) mobMenu.classList.add('open');
      if (mobOv)   mobOv.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  });
  if (mobOv) mobOv.addEventListener('click', closeMob);
  if (mobMenu) mobMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMob));
}

// ── SMOOTH SCROLL ────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (!href || href === '#') return;
    const tgt = document.querySelector(href);
    if (tgt) {
      e.preventDefault();
      const offset = (navEl ? navEl.offsetHeight : 80) + 28;
      window.scrollTo({ top: tgt.offsetTop - offset, behavior: 'smooth' });
    }
  });
});

// ── TYPEWRITER ───────────────────────────────────────────────
(function() {
  const el = document.getElementById('tw');
  if (!el) return;
  const texts = [
    'Premium Ceramic Coating',
    'Paint Protection Film',
    'Expert Interior Detailing',
    "Angul's #1 Car Studio",
    'Your Car Deserves The Best',
  ];
  let ti = 0, ci = 0, del = false;
  function type() {
    const cur = texts[ti];
    if (del) {
      el.textContent = cur.substring(0, ci--);
      if (ci < 0) { del = false; ti = (ti + 1) % texts.length; setTimeout(type, 500); return; }
      setTimeout(type, 38);
    } else {
      el.textContent = cur.substring(0, ci++);
      if (ci > cur.length) { del = true; setTimeout(type, 2100); return; }
      setTimeout(type, 76);
    }
  }
  setTimeout(type, 600);
})();

// ══════════════════════════════════════════════════════════════
//  ROYAL ULTRA PARTICLES — 3-layer system
//  Gold dust  + Crimson sparks + Silver mist
//  + Shooting star streaks
// ══════════════════════════════════════════════════════════════
(function initParticles() {
  const canvas = document.getElementById('gp');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H;
  let particles = [];
  let stars = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize, { passive: true });
  resize();

  // ── PARTICLE CONFIGS ──
  const TYPES = [
    // Gold dust — main layer
    { color: 'rgba(201,168,76,', count: 70,  speed: .38, minR: .35, maxR: 2.0, drift: .42 },
    // Crimson sparks
    { color: 'rgba(204,34,34,',  count: 28,  speed: .24, minR: .3,  maxR: 1.3, drift: .28 },
    // Silver mist
    { color: 'rgba(245,228,170,',count: 35,  speed: .18, minR: .25, maxR: 1.0, drift: .20 },
    // Bright gold specks
    { color: 'rgba(245,244,220,',count: 22,  speed: .28, minR: .15, maxR: .7,  drift: .15 },
  ];

  class Particle {
    constructor(cfg) { this.cfg = cfg; this.reset(true); }
    reset(init) {
      this.x    = Math.random() * W;
      this.y    = init ? Math.random() * H : H + 12;
      this.r    = Math.random() * (this.cfg.maxR - this.cfg.minR) + this.cfg.minR;
      this.vx   = (Math.random() - .5) * .35;
      this.vy   = -(Math.random() * this.cfg.speed + .06);
      this.life = 0;
      this.maxL = Math.random() * 320 + 120;
      this.wx   = Math.sin(Math.random() * Math.PI * 2) * this.cfg.drift;
      this.phase= Math.random() * Math.PI * 2;
    }
    update() {
      this.x += this.vx + Math.sin(this.life * .016 + this.phase) * this.wx;
      this.y += this.vy;
      this.life++;
      if (this.y < -12 || this.life > this.maxL) this.reset(false);
    }
    draw() {
      const alpha = Math.sin((this.life / this.maxL) * Math.PI) * .55;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.cfg.color + alpha + ')';
      ctx.fill();
    }
  }

  TYPES.forEach(cfg => {
    for (let i = 0; i < cfg.count; i++) particles.push(new Particle(cfg));
  });

  // ── SHOOTING STAR STREAKS ──
  class ShootingStar {
    constructor() { this.reset(); }
    reset() {
      this.x  = Math.random() * W * 1.2 - W * .1;
      this.y  = Math.random() * H * .4;
      this.len= Math.random() * 90 + 50;
      this.speed= Math.random() * 4 + 2;
      this.ang = Math.PI / 4 + (Math.random() - .5) * .4;
      this.life = 0;
      this.maxL = 60 + Math.random() * 40;
      this.wait = Math.random() * 400;
      this.waiting = true;
    }
    update() {
      if (this.waiting) { this.wait--; if (this.wait <= 0) this.waiting = false; return; }
      this.x += Math.cos(this.ang) * this.speed;
      this.y += Math.sin(this.ang) * this.speed;
      this.life++;
      if (this.life > this.maxL) this.reset();
    }
    draw() {
      if (this.waiting) return;
      const alpha = Math.sin((this.life / this.maxL) * Math.PI) * .65;
      const gx = ctx.createLinearGradient(
        this.x, this.y,
        this.x - Math.cos(this.ang) * this.len,
        this.y - Math.sin(this.ang) * this.len
      );
      gx.addColorStop(0, `rgba(245,236,180,${alpha})`);
      gx.addColorStop(.3, `rgba(201,168,76,${alpha * .6})`);
      gx.addColorStop(1, 'rgba(201,168,76,0)');
      ctx.beginPath();
      ctx.moveTo(this.x, this.y);
      ctx.lineTo(
        this.x - Math.cos(this.ang) * this.len,
        this.y - Math.sin(this.ang) * this.len
      );
      ctx.strokeStyle = gx;
      ctx.lineWidth = .8 + Math.sin((this.life / this.maxL) * Math.PI) * .8;
      ctx.stroke();
      // head glow
      ctx.beginPath();
      ctx.arc(this.x, this.y, 1.2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,246,200,${alpha})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < 5; i++) stars.push(new ShootingStar());

  // ── GLOWING ORB (ambient light) ──
  let orbAngle = 0;
  function drawOrb() {
    orbAngle += .003;
    const ox = W * .5 + Math.cos(orbAngle) * W * .25;
    const oy = H * .35 + Math.sin(orbAngle * .7) * H * .12;
    const grd = ctx.createRadialGradient(ox, oy, 0, ox, oy, 220);
    grd.addColorStop(0, 'rgba(201,168,76,.025)');
    grd.addColorStop(.5, 'rgba(160,24,24,.012)');
    grd.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.beginPath();
    ctx.arc(ox, oy, 220, 0, Math.PI * 2);
    ctx.fillStyle = grd;
    ctx.fill();
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    drawOrb();
    particles.forEach(p => { p.update(); p.draw(); });
    stars.forEach(s => { s.update(); s.draw(); });
    requestAnimationFrame(animate);
  }
  animate();
})();

// ── WHEEL SPIN ───────────────────────────────────────────────
(function() {
  document.querySelectorAll('.wheel-rot').forEach(el => {
    el.style.transformBox    = 'fill-box';
    el.style.transformOrigin = 'center';
    el.style.animation       = 'wSpin .72s linear infinite';
  });
  const s = document.createElement('style');
  s.textContent = '@keyframes wSpin{to{transform:rotate(360deg)}}';
  document.head.appendChild(s);
})();

// ── STAT COUNTERS ────────────────────────────────────────────
function animCounter(el) {
  const target = parseInt(el.dataset.target || 0);
  const suf    = el.querySelector('.st-suf')?.outerHTML || '';
  let cur = 0;
  const step = Math.max(1, Math.ceil(target / 60));
  const t = setInterval(() => {
    cur = Math.min(cur + step, target);
    el.innerHTML = cur + suf;
    if (cur >= target) clearInterval(t);
  }, 20);
}
const cObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { animCounter(e.target); cObs.unobserve(e.target); } });
}, { threshold: .5 });
document.querySelectorAll('.st-num').forEach(el => cObs.observe(el));

// ── SERVICE CARD 3D TILT ─────────────────────────────────────
document.querySelectorAll('.sc').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r  = card.getBoundingClientRect();
    const rx = ((e.clientY - r.top)  / r.height - .5) * 10;
    const ry = ((e.clientX - r.left) / r.width  - .5) * -10;
    card.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-8px) scale(1.01)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transition = 'transform .55s cubic-bezier(.25,.8,.25,1)';
    card.style.transform  = '';
    setTimeout(() => { card.style.transition = ''; }, 550);
  });
  card.addEventListener('click', () => {
    const enq = document.getElementById('enq');
    if (enq) enq.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// ── VEHICLE STATUS CHECK ─────────────────────────────────────
window.checkVS = async function() {
  const inp = document.getElementById('vsIn');
  if (!inp) return;
  const id  = inp.value.trim().toUpperCase();
  const ld  = document.getElementById('vsLoad');
  const res = document.getElementById('vres');
  const err = document.getElementById('verr');

  if (!id) {
    inp.style.borderColor = 'var(--red3)';
    setTimeout(() => { inp.style.borderColor = ''; }, 1500);
    return;
  }

  if (ld)  ld.style.display = 'block';
  if (res) res.classList.remove('show');
  if (err) err.classList.remove('show');

  if (!_getVehicleStatus) {
    if (ld) ld.style.display = 'none';
    if (err) {
      err.classList.add('show');
      const h = err.querySelector('h3');
      const p = err.querySelector('p');
      if (h) h.textContent = 'Firebase Not Set Up';
      if (p) p.innerHTML = 'Please configure Firebase first. See README.md, or call us at <strong style="color:var(--gold)">082497 07032</strong>';
    }
    return;
  }

  const data = await _getVehicleStatus(id);
  if (ld) ld.style.display = 'none';

  if (data.success) {
    const d = data.data;
    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val || '—'; };
    set('vn',   d.customerName);
    set('vno',  d.vehicleNumber);
    set('vsvc', d.serviceType);
    set('vref', d.referenceId || id);
    set('veta', d.estimatedCompletion);
    set('vmsg', d.statusMessage || '');
    const vvEl = document.getElementById('vv');
    if (vvEl) vvEl.textContent = (d.vehicleModel || '') + (d.vehicleNumber ? ' · ' + d.vehicleNumber : '');

    const badge = document.getElementById('vb');
    if (badge) {
      badge.className = 'vs-badge ' + (d.status || 'received');
      const lbls = { received:'● Received', in_progress:'● In Progress', quality_check:'● Quality Check', ready:'🎉 Ready!', delivered:'✓ Delivered' };
      badge.textContent = lbls[d.status] || d.status;
    }

    const tl = document.getElementById('vtl');
    if (tl) {
      tl.innerHTML = '';
      const defaultSteps = [
        { step:'Vehicle Received', done:false, time:'' },
        { step:'Service Started',  done:false, time:'' },
        { step:'Quality Check',    done:false, time:'' },
        { step:'Ready for Pickup', done:false, time:'' },
      ];
      const steps = d.steps || defaultSteps;
      const order = ['received','in_progress','quality_check','ready','delivered'];
      const cIdx  = order.indexOf(d.status);
      steps.forEach((s, i) => {
        const isCur = !s.done && (i === cIdx || steps.slice(0,i).every(x=>x.done));
        const div = document.createElement('div');
        div.className = 'vtl-s' + (s.done?' done':'') + (isCur?' cur':'');
        div.innerHTML = `<div class="vtl-d">${s.done?'✓':(isCur?'●':i+1)}</div><div><div class="vtl-h">${s.step}</div><div class="vtl-t">${s.time||(s.done?'Completed':(isCur?'In Progress...':'Pending'))}</div></div>`;
        tl.appendChild(div);
      });
    }

    if (res) { res.classList.add('show'); res.scrollIntoView({ behavior:'smooth', block:'nearest' }); }
  } else {
    if (err) err.classList.add('show');
  }
};

document.getElementById('vsIn')?.addEventListener('keydown', e => { if (e.key === 'Enter') window.checkVS(); });

// ── ENQUIRY FORM ──────────────────────────────────────────────
document.getElementById('enqForm')?.addEventListener('submit', async e => {
  e.preventDefault();
  const f   = e.target;
  const btn = document.getElementById('fsub');
  let ok = true;

  f.querySelectorAll('.ferr').forEach(el => el.textContent = '');
  f.querySelectorAll('input,select,textarea').forEach(el => el.classList.remove('err','ok'));

  const name  = f.name?.value.trim()    || '';
  const phone = f.phone?.value.trim()   || '';
  const veh   = f.vehicle?.value.trim() || '';
  const svc   = f.service?.value        || '';

  if (!name)  { setFErr(f,'name','Name is required'); ok=false; }       else setFOk(f,'name');
  if (!phone || !/^[0-9]{10}$/.test(phone)) { setFErr(f,'phone','Enter valid 10-digit number'); ok=false; } else setFOk(f,'phone');
  if (!veh)   { setFErr(f,'vehicle','Vehicle model required'); ok=false; } else setFOk(f,'vehicle');
  if (!svc)   { setFErr(f,'service','Please select a service'); ok=false; } else setFOk(f,'service');

  if (!ok) return;

  if (btn) { btn.disabled=true; btn.innerHTML='<i class="fas fa-spinner fa-spin"></i> Sending...'; }

  const payload = { name, contactNumber:phone, vehicleModel:veh, vehicleNumber:f.regno?.value?.trim()||'', serviceRequired:svc, message:f.msg?.value?.trim()||'' };

  let result = { success: true };
  if (_submitEnquiry) result = await _submitEnquiry(payload);
  else console.log('Enquiry (Firebase not set up):', payload);

  if (result.success) {
    f.style.display = 'none';
    const ok2 = document.getElementById('fsok');
    if (ok2) ok2.classList.add('show');
  } else {
    if (btn) { btn.disabled=false; btn.innerHTML='<i class="fas fa-paper-plane"></i> &nbsp; Send Enquiry'; }
    alert('Error submitting. Please call us: 082497 07032');
  }
});

function setFErr(f, n, msg) {
  const el = f[n]; if (!el) return;
  el.classList.add('err');
  const e = el.closest('.ff')?.querySelector('.ferr');
  if (e) e.textContent = msg;
}
function setFOk(f, n) { const el = f[n]; if (el) el.classList.add('ok'); }