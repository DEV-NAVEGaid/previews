(() => {
  'use strict';
  const PIXABAY_KEY = "navegaid-images";
  const NAME = 'Kirkstall Bridge Plumbing & Heating';
  const EMAIL = 'faiz04@gmail.com';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  document.documentElement.classList.add('js');

  const SERVICES = [
    { slug: 'boiler-servicing', title: 'Boiler servicing', tag: 'Heating', text: 'A yearly check that keeps your boiler safe, efficient and within its warranty terms.', q: 'boiler service engineer checklist', alt: 'Engineer servicing a gas boiler' },
    { slug: 'boiler-repairs', title: 'Boiler repairs', tag: 'Heating', text: 'No heating or hot water? We find the fault and repair it, often on the same visit.', q: 'boiler repair tools', alt: 'Boiler casing open with tools beside it' },
    { slug: 'leak-repair', title: 'Leak repair', tag: 'Plumbing', text: 'We trace the source of a leak, stop it and repair the pipe, joint or fitting.', q: 'leaking pipe repair', alt: 'Water dripping from a leaking pipe joint' },
    { slug: 'bathroom-installation', title: 'Bathroom installation', tag: 'Bathrooms', text: 'Full refits: strip out, plumbing, fitting and finishing, managed from start to end.', q: 'bathroom fitting shower installation', alt: 'Shower being installed in a new bathroom' },
    { slug: 'emergency-call-outs', title: 'Emergency call-outs', tag: 'Emergency', text: 'Same-day attendance for burst pipes, major leaks and heating failures across Leeds.', q: 'burst pipe emergency plumber', alt: 'Plumber stopping a burst pipe' }
  ];

  /* ---- clones & generated blocks (before routing / images) ---- */
  $$('[data-clone]').forEach(h => {
    const src = $('.page[data-page="home"] [data-section="' + h.dataset.clone + '"]');
    if (!src) return;
    const c = src.cloneNode(true);
    h.replaceWith(c);
  });
  $$('[data-other]').forEach(g => {
    g.innerHTML = SERVICES.filter(s => s.slug !== g.dataset.other).slice(0, 4).map(s =>
      `<a class="scard" href="#service/${s.slug}"><div><p class="tag">${s.tag}</p><h3 class="h5">${s.title}</h3><p>${s.text}</p></div><span class="btn ghost">Learn more →</span><div class="ph"><img data-pixabay="${s.q}" data-orientation="vertical" alt="${s.alt}" width="268" height="272"></div></a>`
    ).join('');
  });
  $('#yr').textContent = new Date().getFullYear();

  /* ---- split letters + reveal ---- */
  $$('[data-split]').forEach(h => {
    const text = h.textContent; h.setAttribute('aria-label', text); h.textContent = '';
    let i = 0;
    text.split(' ').forEach((w, wi, arr) => {
      const word = document.createElement('span'); word.style.display = 'inline-block'; word.setAttribute('aria-hidden', 'true');
      [...w].forEach(ch => { const s = document.createElement('span'); s.className = 'ch'; s.textContent = ch; s.style.transitionDelay = (0.3 + i++ * 0.02) + 's'; word.appendChild(s); });
      h.appendChild(word); if (wi < arr.length - 1) h.appendChild(document.createTextNode(' '));
    });
  });
  $$('.page .wrap > *, .page .hero-copy, .page .cta-card').forEach(el => { if (!el.matches('[data-split]')) el.classList.add('rv'); });
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.08 }) : null;
  const observe = root => $$('.rv, [data-split]', root).forEach(el => io ? io.observe(el) : el.classList.add('in'));

  /* ---- Pixabay images ---- */
  const cache = {}, used = new Set();
  const hitsFor = (q, o) => {
    const k = q + '|' + o;
    if (!cache[k]) cache[k] = fetch(`https://www.navegaid.com/api/outreach/images?key=${PIXABAY_KEY}&q=${encodeURIComponent(q)}&image_type=photo&orientation=${o}&safesearch=true&per_page=10`)
      .then(r => r.ok ? r.json() : Promise.reject()).then(d => d.hits || []);
    return cache[k];
  };
  const fail = img => { img.onload = null; img.onerror = null; img.removeAttribute('src'); img.classList.remove('ok'); const p = img.parentElement; p.classList.add('noimg'); const c = $('.credit', p); if (c) c.remove(); };
  const resolve = async img => {
    if (img.dataset.done) return; img.dataset.done = '1';
    if (!PIXABAY_KEY) return fail(img);
    try {
      const hits = await hitsFor(img.dataset.pixabay, img.dataset.orientation || 'all');
      const hit = hits.find(h => !used.has(h.id)) || hits[0];
      if (!hit) throw 0;
      used.add(hit.id);
      img.onload = () => { img.classList.add('ok'); if (!$('.credit', img.parentElement)) { const c = document.createElement('span'); c.className = 'credit'; c.textContent = 'Image: Pixabay'; img.parentElement.appendChild(c); } };
      img.onerror = () => fail(img);
      img.src = img.closest('[data-big]') ? hit.largeImageURL : hit.webformatURL;
    } catch (e) { fail(img); }
  };
  const resolveImages = root => $$('img[data-pixabay]', root).forEach(resolve);

  /* ---- router ---- */
  const pages = $$('.page');
  const route = () => {
    const h = decodeURIComponent(location.hash.slice(1)) || 'home';
    const page = pages.find(p => p.dataset.page === h) || pages.find(p => p.dataset.page === '404');
    pages.forEach(p => { p.hidden = p !== page; });
    document.title = (page.dataset.page === 'home' ? NAME + ' — Gas Safe plumbers in Leeds' : page.dataset.title + ' — ' + NAME);
    const base = page.dataset.page.split('/')[0];
    $$('[data-nav]').forEach(a => { const on = a.dataset.nav === base; a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    closeMenu();
    window.scrollTo(0, 0);
    resolveImages(page); observe(page); sizeAnswers(page);
  };
  window.addEventListener('hashchange', route);

  /* ---- mobile menu ---- */
  const burger = $('#burger'), menu = $('#menu');
  function closeMenu() { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Open menu'); }
  burger.addEventListener('click', () => { const o = menu.classList.toggle('open'); burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  /* ---- FAQ accordion (delegated, works on clones) ---- */
  function sizeAnswers(root) { $$('.fq[aria-expanded="true"]', root).forEach(b => { b.nextElementSibling.style.height = b.nextElementSibling.scrollHeight + 'px'; }); }
  document.addEventListener('click', e => {
    const b = e.target.closest('.fq'); if (!b) return;
    const a = b.nextElementSibling, open = b.getAttribute('aria-expanded') === 'true';
    b.setAttribute('aria-expanded', !open);
    $('.pm', b).textContent = open ? '+' : '−';
    a.style.height = open ? '0px' : a.scrollHeight + 'px';
  });

  /* ---- slider ---- */
  $$('[data-slider]').forEach(s => {
    const tr = $('.track', s), n = tr.children.length, dots = $('.dots', s); let i = 0;
    for (let k = 0; k < n; k++) { const d = document.createElement('button'); d.setAttribute('aria-label', 'Go to project ' + (k + 1)); d.addEventListener('click', () => go(k)); dots.appendChild(d); }
    const go = k => { i = (k + n) % n; tr.style.transform = `translateX(-${i * 100}%)`; $$('button', dots).forEach((d, j) => d.classList.toggle('on', j === i)); $('.prev', s).style.opacity = i === 0 ? .5 : 1; };
    $('.prev', s).addEventListener('click', () => go(i - 1));
    $('.next', s).addEventListener('click', () => go(i + 1));
    s.tabIndex = 0; s.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') go(i - 1); if (e.key === 'ArrowRight') go(i + 1); });
    let x0 = null; s.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    s.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1)); x0 = null; });
    go(0);
  });

  /* ---- forms (mailto, no backend) ---- */
  const validEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  const cf = $('#contact-form');
  cf.addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(cf), email = (f.get('email') || '').trim();
    const err = $('.ferr', cf), ok = $('.fok', cf);
    if (!validEmail(email)) { err.hidden = false; ok.hidden = true; $('#f-email').focus(); return; }
    err.hidden = true;
    const body = `Name: ${f.get('name')}\nEmail: ${email}\nPhone: ${f.get('phone')}\n\n${f.get('message')}`;
    ok.hidden = false;
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent((f.get('subject') || 'Enquiry') + ' — website enquiry')}&body=${encodeURIComponent(body)}`;
  });
  const nf = $('#news-form'), nm = $('.nmsg');
  nf.addEventListener('submit', e => {
    e.preventDefault();
    const v = $('#n-email').value.trim(); nm.hidden = false;
    if (!validEmail(v)) { nm.textContent = '— Enter a valid email address.'; return; }
    nm.textContent = 'Thank you. Your email app should open to confirm.';
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Subscribe to updates')}&body=${encodeURIComponent('Please add ' + v + ' to your updates list.')}`;
  });

  route();
})();
