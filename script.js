/* ================================================
   BIRTHDAY CARD — script.js
   ================================================ */

// ── Halaman aktif ──────────────────────────────
const pages = document.querySelectorAll('.page');

function showPage(id) {
  pages.forEach(p => p.classList.remove('active'));
  const target = document.getElementById(id);
  if (target) target.classList.add('active');
}

// ── Auto-play music ─────────────────────────────
// Music akan dicoba autoplay saat pertama kali user tap/klik
const music = document.getElementById('bgMusic');

function tryPlayMusic() {
  if (music && music.paused) {
    music.volume = 0.55;
    music.play().catch(() => {/* browser block, will retry on next tap */});
  }
}

// Coba autoplay langsung (beberapa browser mengizinkan sebelum interaksi)
window.addEventListener('load', () => {
  tryPlayMusic();
});

// Fallback: play saat interaksi pertama user
document.addEventListener('click', tryPlayMusic, { once: true });
document.addEventListener('touchstart', tryPlayMusic, { once: true });

// ── Navigasi ────────────────────────────────────
document.getElementById('envelopeBtn').addEventListener('click', () => {
  tryPlayMusic();
  animateEnvelopeOpen(() => showPage('page2'));
});

document.getElementById('toPage3Btn').addEventListener('click', () => showPage('page3'));
document.getElementById('backTo1Btn').addEventListener('click', () => showPage('page1'));
document.getElementById('backTo2Btn').addEventListener('click', () => showPage('page2'));
document.getElementById('toPage4Btn').addEventListener('click', () => {
  showPage('page4');
  launchSparkles();
});
document.getElementById('backTo3Btn').addEventListener('click', () => showPage('page3'));

// ── Animasi buka amplop ─────────────────────────
function animateEnvelopeOpen(callback) {
  const wrapper = document.getElementById('envelopeBtn');
  wrapper.style.transition = 'transform .5s ease, opacity .5s ease';
  wrapper.style.transform  = 'scale(1.12) rotate(-3deg)';
  wrapper.style.opacity    = '0';
  setTimeout(() => {
    wrapper.style.transform = 'scale(0.6)';
    setTimeout(callback, 300);
  }, 400);
}

// ── Kelopak bunga jatuh ─────────────────────────
const PETALS  = ['🌸','🌺','🌹','🩷','✿'];
const SPARKLE_ICONS = ['✨','⭐','💫','🌟','❤️'];

function createPetals(containerId, count = 18) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';

  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = 'petal';
    el.textContent = PETALS[Math.floor(Math.random() * PETALS.length)];
    el.style.left     = Math.random() * 100 + 'vw';
    el.style.fontSize = (.8 + Math.random() * .9) + 'rem';
    el.style.animationDuration = (6 + Math.random() * 8) + 's';
    el.style.animationDelay    = (Math.random() * 6) + 's';
    container.appendChild(el);
  }
}

function launchSparkles() {
  const container = document.getElementById('sparkles4');
  if (!container) return;
  container.innerHTML = '';
  for (let i = 0; i < 22; i++) {
    const el = document.createElement('span');
    el.className = 'sparkle';
    el.textContent = SPARKLE_ICONS[Math.floor(Math.random() * SPARKLE_ICONS.length)];
    el.style.left   = Math.random() * 100 + 'vw';
    el.style.top    = Math.random() * 100 + 'vh';
    el.style.fontSize = (.9 + Math.random() * 1.2) + 'rem';
    el.style.animationDuration = (1.5 + Math.random() * 2.5) + 's';
    el.style.animationDelay    = (Math.random() * 2) + 's';
    container.appendChild(el);
  }
}

// Init petals
createPetals('petals1', 20);
createPetals('petals2', 14);
