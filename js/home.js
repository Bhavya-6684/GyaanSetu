// home.js — Landing page animations and interactions

document.addEventListener('DOMContentLoaded', () => {
  buildNavbar('home');
  buildFooter();
  initHeroTyping();
  initStatCounters();
  initDomainCards();
});

/* ============================================================
   HERO — Typing effect for subtitle
   ============================================================ */
function initHeroTyping() {
  const phrases = [
    'Where Wisdom Meets Ambition.',
    'Retire Skills, Ignite Futures.',
    'Exchange Knowledge, Change Lives.',
    'Learn from Those Who Lived It.'
  ];
  const el = document.getElementById('heroTagline');
  if (!el) return;

  let phraseIdx = 0;
  let charIdx = 0;
  let deleting = false;
  let pauseEnd = 0;

  function tick() {
    const current = phrases[phraseIdx];
    if (deleting) {
      charIdx--;
      el.textContent = current.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        pauseEnd = Date.now() + 400;
      }
    } else {
      if (Date.now() < pauseEnd) { setTimeout(tick, 50); return; }
      charIdx++;
      el.textContent = current.slice(0, charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(tick, 2000);
        return;
      }
    }
    setTimeout(tick, deleting ? 40 : 80);
  }
  tick();
}

/* ============================================================
   STAT COUNTERS
   ============================================================ */
function initStatCounters() {
  // handled by global.js IntersectionObserver via data-count attrs
}

/* ============================================================
   DOMAIN CARDS — navigate to courses with filter
   ============================================================ */
function initDomainCards() {
  document.querySelectorAll('.domain-card[data-domain]').forEach(card => {
    card.addEventListener('click', () => {
      window.location.href = `courses.html?domain=${encodeURIComponent(card.dataset.domain)}`;
    });
  });
}
