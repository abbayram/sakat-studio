/* ========================================================
   SAKAT — shared script
   ======================================================== */

/* ---------- CUSTOM CURSOR ---------- */
const cursor = document.getElementById('cursor');
let cx = 0, cy = 0, tx = 0, ty = 0;

if (cursor) {
  document.addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; });
  function loop() {
    cx += (tx - cx) * 0.55;
    cy += (ty - cy) * 0.55;
    if (Math.random() < 0.003) {
      cursor.style.transform = `translate(${cx + (Math.random()*14-7)}px, ${cy + (Math.random()*14-7)}px) translate(-50%, -50%)`;
      setTimeout(() => {
        cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
      }, 80);
    } else {
      cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
    }
    requestAnimationFrame(loop);
  }
  loop();

  document.querySelectorAll('a, button, .form-choice, .archive-item, .triage-cell, input, textarea').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
  });
}

/* ---------- NAV OVERLAY ---------- */
const navOverlay = document.getElementById('navOverlay');
const cornerMark = document.getElementById('cornerMark');
const navClose = document.getElementById('navClose');

if (cornerMark && navOverlay) cornerMark.addEventListener('click', () => navOverlay.classList.toggle('open'));
if (navClose && navOverlay) navClose.addEventListener('click', () => navOverlay.classList.remove('open'));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && navOverlay) navOverlay.classList.remove('open');
});

/* ---------- CURRENT PAGE INDICATOR ---------- */
(function () {
  const pageKey = document.body.dataset.page;
  if (!pageKey) return;
  document.querySelectorAll('.nav-list a').forEach(a => {
    if (a.dataset.route === pageKey) a.classList.add('current');
  });
  const indicator = document.getElementById('routeIndicator');
  if (indicator) indicator.textContent = pageKey === 'home' ? '/' : '/' + pageKey;
})();

/* ---------- FORM ---------- */
document.querySelectorAll('.form-choices').forEach(group => {
  group.querySelectorAll('.form-choice').forEach(choice => {
    choice.addEventListener('click', () => {
      group.querySelectorAll('.form-choice').forEach(c => c.classList.remove('selected'));
      choice.classList.add('selected');
      const input = choice.querySelector('input');
      if (input) input.checked = true;
    });
  });
});

const applyForm = document.getElementById('applyForm');
if (applyForm) {
  applyForm.addEventListener('submit', e => {
    e.preventDefault();
    const btn = applyForm.querySelector('.form-submit');
    if (btn) btn.style.display = 'none';
    const received = document.getElementById('formReceived');
    if (received) {
      received.classList.add('show');
      received.scrollIntoView({ behavior: 'auto', block: 'center' });
    }
  });
}

/* ---------- DROP CELL: click → crack, shake, fall, then navigate ---------- */
document.querySelectorAll('.triage-cell[data-effect="drop"]').forEach(cell => {
  cell.addEventListener('click', e => {
    if (cell.classList.contains('cracking')) return;
    e.preventDefault();
    const href = cell.getAttribute('href');
    cell.classList.add('cracking');
    // total animation: 0.18s shake + 0.72s fall = 0.9s; navigate just before end
    setTimeout(() => { window.location.href = href; }, 820);
  });
});

/* ---------- HERO: ANY KEY SCROLLS TO WHISPER ---------- */
(function () {
  if (document.body.dataset.page !== 'home') return;
  let used = false;
  document.addEventListener('keydown', e => {
    if (used) return;
    if (['Tab','Shift','Control','Alt','Meta','Escape'].includes(e.key)) return;
    const whisper = document.querySelector('.hero-whisper');
    if (whisper) { whisper.scrollIntoView(); used = true; }
  });
})();

/* ---------- ENTRY FLICKER ---------- */
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  setTimeout(() => {
    document.body.style.opacity = '0.3';
    setTimeout(() => {
      document.body.style.opacity = '1';
      document.body.style.transition = 'opacity 0.1s';
    }, 40);
  }, 20);
});
