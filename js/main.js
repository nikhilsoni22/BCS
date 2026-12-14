// Header: solid background after scrolling
const header = document.querySelector('.header');
const onScroll = () => header && header.classList.toggle('scrolled', window.scrollY > 30);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile drawer
const drawer = document.querySelector('.drawer');
const setDrawer = (open) => {
  if (!drawer) return;
  drawer.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
};
document.querySelector('.burger')?.addEventListener('click', () => setDrawer(true));
document.querySelectorAll('[data-close-drawer]').forEach((el) => el.addEventListener('click', () => setDrawer(false)));

// Reveal on scroll
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach((el) => revealObs.observe(el));

// Animated counters
const countObs = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const target = parseFloat(el.dataset.count);
    const decimals = (el.dataset.count.split('.')[1] || '').length;
    const start = performance.now();
    const dur = 1400;
    const tick = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(decimals);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    countObs.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-count]').forEach((el) => countObs.observe(el));

// Service filter tabs
document.querySelectorAll('.tabs').forEach((tabs) => {
  const grid = document.querySelector(tabs.dataset.target);
  tabs.addEventListener('click', (e) => {
    const btn = e.target.closest('.tab');
    if (!btn || !grid) return;
    tabs.querySelectorAll('.tab').forEach((t) => t.classList.toggle('active', t === btn));
    const f = btn.dataset.filter;
    grid.querySelectorAll('.svc').forEach((card) => {
      const show = f === 'all' || card.dataset.cat === f;
      card.classList.toggle('hide', !show);
      if (show) card.classList.add('in');
    });
  });
});

// Gallery lightbox with prev / next
const lb = document.querySelector('.lightbox');
const items = [...document.querySelectorAll('[data-lightbox]')];
if (lb && items.length) {
  const img = lb.querySelector('img');
  const count = lb.querySelector('.lb-count');
  let idx = 0;
  const show = (i) => {
    idx = (i + items.length) % items.length;
    img.src = items[idx].getAttribute('href');
    count.textContent = `${idx + 1} / ${items.length}`;
  };
  const close = () => { lb.classList.remove('open'); document.body.style.overflow = ''; };
  items.forEach((a, i) => a.addEventListener('click', (e) => {
    e.preventDefault();
    show(i);
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  }));
  lb.querySelector('.lb-close').addEventListener('click', close);
  lb.querySelector('.lb-prev').addEventListener('click', () => show(idx - 1));
  lb.querySelector('.lb-next').addEventListener('click', () => show(idx + 1));
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });
}

// Enquiry form: opens the visitor's email app with the details filled in
const form = document.querySelector('#enquiry-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const subject = `Enquiry: ${d.get('service')} - ${d.get('name')}`;
    const body = `Name: ${d.get('name')}\nPhone: ${d.get('phone')}\nService: ${d.get('service')}\n\n${d.get('message') || ''}`;
    window.location.href = `mailto:rajsaini7227@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

// Footer year
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
