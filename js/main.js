/* Tyler N. Miller — portfolio interactions */

/* ---- one page-load reveal ---- */
const reveal = () => document.body.classList.add('loaded');
if (document.readyState === 'complete') reveal();
else window.addEventListener('load', reveal);
setTimeout(reveal, 1200); // fallback if a font or image stalls

/* ---- expand and collapse roles ---- */
document.querySelectorAll('.role-head').forEach((btn) => {
  btn.addEventListener('click', () => {
    const role = btn.closest('.role');
    const open = role.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
  });
});

/* ---- top bar fills in once the hero scrolls away ---- */
const topbar = document.getElementById('topbar');
const hero = document.getElementById('top');
if ('IntersectionObserver' in window && hero) {
  new IntersectionObserver(
    ([entry]) => topbar.classList.toggle('pinned', !entry.isIntersecting),
    { rootMargin: '-72px 0px 0px 0px', threshold: 0 }
  ).observe(hero);
} else {
  window.addEventListener('scroll', () => {
    topbar.classList.toggle('pinned', window.scrollY > window.innerHeight * 0.75);
  }, { passive: true });
}

/* ---- scroll-spy on the nav ---- */
const links = [...document.querySelectorAll('.topbar nav a')];
const sections = links
  .map((a) => document.querySelector(a.getAttribute('href')))
  .filter(Boolean);

if ('IntersectionObserver' in window && sections.length) {
  const ratios = new Map();
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => ratios.set(e.target.id, e.intersectionRatio));
      let best = null;
      let top = 0;
      ratios.forEach((ratio, id) => {
        if (ratio > top) { top = ratio; best = id; }
      });
      links.forEach((a) =>
        a.setAttribute('aria-current', String(best !== null && a.getAttribute('href') === '#' + best))
      );
    },
    { rootMargin: '-25% 0px -50% 0px', threshold: [0, 0.2, 0.5, 1] }
  );
  sections.forEach((s) => spy.observe(s));
}

/* ---- skill filtering ---- */
const chips = [...document.querySelectorAll('.filters button')];
const skills = [...document.querySelectorAll('.skills li')];
chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    const cat = chip.dataset.cat;
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    skills.forEach((li) => {
      li.hidden = !(cat === 'all' || li.dataset.cat === cat);
    });
  });
});

/* ---- copy email ---- */
const copyBtn = document.getElementById('copy');
const emailEl = document.getElementById('email');
if (copyBtn && emailEl) {
  copyBtn.addEventListener('click', async () => {
    const value = emailEl.textContent.trim();
    try {
      await navigator.clipboard.writeText(value);
      copyBtn.textContent = 'Copied';
    } catch {
      copyBtn.textContent = 'Press Ctrl+C';
      const range = document.createRange();
      range.selectNodeContents(emailEl);
      const sel = getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    }
    copyBtn.classList.add('done');
    setTimeout(() => {
      copyBtn.textContent = 'Copy email';
      copyBtn.classList.remove('done');
    }, 2200);
  });
}
