/* ============================================================
   DÂNDI STORE — script.js
   1) Biblioteca de ícones SVG (linha fina, elegantes)
   2) Injeção dos ícones nos elementos [data-ico]
   3) Interações: navbar, menu mobile, reveal, lightbox
   ============================================================ */

/* ---------- 1) ÍCONES SVG ---------- */
const ICONS = {
  // Anel com gema (Prata 925)
  ring: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="15" r="5.5"/><path d="M8.6 10.3 10 6h4l1.4 4.3"/><path d="M9.7 10.2 12 7.4l2.3 2.8"/></svg>',
  // Brilho / faísca 4 pontas (Ouro 18k)
  sparkle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c.4 4.6 2.4 6.6 8 7-5.6.4-7.6 2.4-8 7-.4-4.6-2.4-6.6-8-7 5.6-.4 7.6-2.4 8-7Z"/><path d="M19 14c.15 1.6.9 2.35 2.5 2.5-1.6.15-2.35.9-2.5 2.5-.15-1.6-.9-2.35-2.5-2.5 1.6-.15 2.35-.9 2.5-2.5Z"/></svg>',
  // Gema / diamante lapidado (Semijoias)
  gem: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12l3.2 5.2L12 21 2.8 8.2 6 3Z"/><path d="M2.8 8.2h18.4M9 3l3 5.2L15 3M8.4 8.2 12 21l3.6-12.8"/></svg>',
  // Casal / feminino & masculino (Ela & Ele)
  couple: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="7" r="2.6"/><path d="M4 20c0-3 1.8-5 4-5s4 2 4 5"/><circle cx="16.5" cy="7" r="2.6"/><path d="M12.8 20c.2-3 2-5 3.7-5 2.2 0 4 2 4 5"/></svg>',
  // Localização
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21.5c4.2-4.3 6.5-7.8 6.5-11a6.5 6.5 0 0 0-13 0c0 3.2 2.3 6.7 6.5 11Z"/><circle cx="12" cy="10.3" r="2.4"/></svg>',
  // Coração (feito com amor)
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.3C7 16.9 3.5 13.9 3.5 10a4.3 4.3 0 0 1 8-2.2A4.3 4.3 0 0 1 19.5 10c0 3.9-3.5 6.9-7.5 10.3Z"/></svg>',
  // Folha (antialérgico)
  leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 19.5C3.5 11 8.5 4.5 20 4.5c0 11.5-6.5 16.5-15 15.5"/><path d="M4.5 19.5C8 16 12 12 18 8"/></svg>',
  // Presente (presenteável)
  gift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="8" width="17" height="4" rx="1"/><path d="M5 12v8.5h14V12"/><path d="M12 8v12.5"/><path d="M12 8C10.5 8 7 8 7 5.5S10.5 4.5 12 8ZM12 8c1.5 0 5 0 5-2.5S13.5 4.5 12 8Z"/></svg>',
  // Balão de conversa (atendimento)
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 5h15a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H9l-4 3.5V16H4.5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z"/><path d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01"/></svg>',
  // Check
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5 10 17.5 19.5 7"/></svg>',
  // Ampliar (lightbox)
  expand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4H4v5M15 4h5v5M15 20h5v-5M9 20H4v-5"/></svg>',
  // WhatsApp (preenchido)
  whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.945C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 018.413 3.488 11.82 11.82 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zM6.6 20.013c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.978-.607zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>',
  // Instagram (preenchido)
  instagram: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 01-1.38-.9 3.7 3.7 0 01-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16zm0 3.68A6.16 6.16 0 1018.16 12 6.16 6.16 0 0012 5.84zm0 10.16A4 4 0 1116 12a4 4 0 01-4 4zm6.41-10.4a1.44 1.44 0 11-1.44-1.44 1.44 1.44 0 011.44 1.44z"/></svg>'
};

/* ---------- 2) INJETAR ÍCONES ---------- */
document.querySelectorAll('[data-ico]').forEach(el => {
  const name = el.getAttribute('data-ico');
  if (ICONS[name]) el.innerHTML = ICONS[name];
});

/* ---------- 3) INTERAÇÕES ---------- */

// Navbar ao rolar
const header = document.getElementById('header');
window.addEventListener('scroll', () =>
  header.classList.toggle('scrolled', window.scrollY > 40)
);

// Menu mobile
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
burger.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => nav.classList.remove('open'))
);

// Reveal ao rolar
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  });
}, { threshold: 0.14 });
document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = (i % 3) * 90 + 'ms';
  io.observe(el);
});

// Lightbox da galeria
const items = [...document.querySelectorAll('.g-item')];
const lb = document.getElementById('lb');
const lbImg = document.getElementById('lbImg');
let idx = 0;

function openLB(i){ idx = i; lbImg.src = items[i].dataset.full; lb.classList.add('open'); document.body.style.overflow = 'hidden'; }
function closeLB(){ lb.classList.remove('open'); document.body.style.overflow = ''; }
function moveLB(d){ idx = (idx + d + items.length) % items.length; lbImg.src = items[idx].dataset.full; }

items.forEach((it, i) => it.addEventListener('click', () => openLB(i)));
document.getElementById('lbClose').addEventListener('click', closeLB);
document.getElementById('lbPrev').addEventListener('click', e => { e.stopPropagation(); moveLB(-1); });
document.getElementById('lbNext').addEventListener('click', e => { e.stopPropagation(); moveLB(1); });
lb.addEventListener('click', e => { if (e.target === lb) closeLB(); });
document.addEventListener('keydown', e => {
  if (!lb.classList.contains('open')) return;
  if (e.key === 'Escape') closeLB();
  if (e.key === 'ArrowLeft') moveLB(-1);
  if (e.key === 'ArrowRight') moveLB(1);
});
