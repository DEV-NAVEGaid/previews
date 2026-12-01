const PIXABAY_KEY = "navegaid-images";

(function () {
  'use strict';
  document.documentElement.classList.add('js');

  const NAME = 'Headingley Locksmiths';
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const ic = n => '<svg class="i" aria-hidden="true"><use href="#i-' + n + '"/></svg>';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = () => window.matchMedia('(max-width: 991px)').matches;

  /* ---------------- Data ---------------- */
  const SERVICES = [
    { slug: 'emergency-lockouts', title: 'Emergency lockouts', tag: 'Emergency', kw: 'locksmith opening door', alt: 'Locksmith opening a locked front door',
      card: 'Locked out of your home or flat? We open most doors without damage and give you a fixed price first.',
      p1: 'Being locked out is stressful, so we keep the call simple. Tell us where you are and we give you a clear arrival time and a fixed price before we start.',
      p2: 'Our locksmiths try non-destructive entry first, so your lock and door are usually left in working order. There is never a call-out fee.',
      h1: 'How an emergency lockout works',
      ben: [['Fast response', 'We aim to reach most Headingley and north Leeds addresses within about 30 minutes.'], ['No call-out fee', 'You pay for the work, not for us driving to you.'], ['Damage-free entry', 'We open the door without drilling wherever it is possible.']],
      inc: ['Arrival time on the phone', 'Non-destructive entry first', 'Fixed price before work', 'New keys cut if needed'],
      q: [['I was locked out in the rain. The locksmith was calm, quick and the door was not marked at all.', 'Rachel Whitaker', 'Tenant, Headingley'], ['A clear price on the phone and no call-out fee. Exactly what happened on the day.', 'Ben Hargreaves', 'Homeowner, Woodhouse']] },
    { slug: 'lock-changes', title: 'Lock changes', tag: 'Locks', kw: 'new lock installation door', alt: 'New lock being fitted to a wooden door',
      card: 'New locks after a move, lost keys or a break-in, fitted the same day and tested before we leave.',
      p1: 'If you have moved house, lost your keys or had a break-in, a lock change is the quickest way to feel secure again. We fit the right lock for your door.',
      p2: 'We use locks that meet common insurance requirements, explain the options plainly and agree the price with you before we pick up a tool.',
      h1: 'What a lock change involves',
      ben: [['Same-day fitting', 'Most lock changes are completed on the day you call us.'], ['Insurance-grade locks', 'We recommend locks that meet typical home insurance standards.'], ['Clear advice', 'We explain your options and never push a lock you do not need.']],
      inc: ['Free advice on lock choice', 'Fitting and testing', 'New keys supplied', 'Old lock taken away'],
      q: [['They changed the locks on three of my rental flats in one morning. Tidy and fairly priced.', 'Mohammed Iqbal', 'Landlord, Hyde Park'], ['Moving in felt safer once the locks were changed. Friendly, quick and clear about cost.', 'Emily Carter', 'Homeowner, Kirkstall']] },
    { slug: 'upvc-door-repairs', title: 'uPVC door repairs', tag: 'Doors', kw: 'upvc door handle repair', alt: 'White uPVC door handle and lock',
      card: 'Stiff handles, dropped doors and failed multipoint locks, repaired on the spot rather than replaced.',
      p1: 'A uPVC door that will not lock or will not close usually does not need replacing. Most faults come from a worn lock, a loose hinge or a dropped door.',
      p2: 'We diagnose the problem on site, explain what has gone wrong and repair it in one visit wherever we can, often for far less than a new door.',
      h1: 'Common uPVC problems we fix',
      ben: [['Repair, not replace', 'Fixing a lock or hinge costs far less than a new door.'], ['One visit', 'We carry common multipoint parts, so most repairs are done in one visit.'], ['Honest advice', 'If a door is beyond repair, we tell you plainly.']],
      inc: ['Diagnosis on site', 'Lock or handle repair', 'Door alignment', 'Smooth locking test'],
      q: [['Our door had stopped locking. The repair took under an hour and cost far less than a replacement.', 'Sarah Lindqvist', 'Homeowner, Meanwood'], ['They fixed a sagging back door that had annoyed us for years. Brilliant and tidy.', 'Paul Dennison', 'Homeowner, Far Headingley']] },
    { slug: 'key-cutting', title: 'Key cutting', tag: 'Keys', kw: 'key cutting machine', alt: 'Key being cut on a key cutting machine',
      card: 'Spare house, garage and window keys cut quickly, so you always have a back-up.',
      p1: 'A spare key in the right place saves a stressful evening. We cut copies of common house, garage, window and padlock keys while you wait.',
      p2: 'If you have lost your only key, we can usually make a new one on site once we have checked the lock. Bring your key to our Otley Road address.',
      h1: 'What we can cut for you',
      ben: [['Cut while you wait', 'Most standard keys are ready in a few minutes.'], ['Accurate copies', 'Each key is checked in the lock before you leave.'], ['Fair prices', 'Clear prices per key, with no call-out fee.']],
      inc: ['House and flat keys', 'Garage and shed keys', 'Window and padlock keys', 'Lost key replacement'],
      q: [['Needed three spare keys for my tenants. Done while I waited and every one worked first time.', 'Jamal Hussain', 'Landlord, Burley'], ['Quick, cheap and friendly. I wish I had done it years ago.', 'Fiona Gray', 'Resident, Headingley']] },
    { slug: 'security-upgrades', title: 'Security upgrades', tag: 'Security', kw: 'secure door lock home', alt: 'Secure door lock on a house front door',
      card: 'Anti-snap cylinders, door guards and letterbox protection that make your home harder to enter.',
      p1: 'Many older doors use cylinders that can be snapped in seconds. A modest upgrade makes your home much harder to get into, and often helps with insurance.',
      p2: 'We check your doors and windows, suggest sensible upgrades in order of importance and fit them neatly. You decide what goes ahead.',
      h1: 'Upgrades we fit most often',
      ben: [['A calmer home', 'Know your doors are properly protected when you leave or sleep.'], ['Sensible advice', 'We prioritise what matters, without upselling.'], ['Neat fitting', 'Every upgrade is fitted and tested, then the area is cleaned.']],
      inc: ['Door and window check', 'Anti-snap cylinder fitting', 'Door chain or guard', 'Letterbox protection'],
      q: [['They talked us through the weak points and only fitted what we needed. Very reassuring.', 'Helen Marsden', 'Homeowner, Weetwood'], ['New cylinders on all our flats, fitted in an afternoon. Neat and professional.', 'Kieran Doyle', 'Landlord, Hyde Park']] }
  ];

  /* ---------------- Render service pages ---------------- */
  const ctaHTML = (document.querySelector('[data-section="cta-banner"]') || {}).outerHTML || '';
  function card(s) {
    return '<div><a class="svc-card" href="#service/' + s.slug + '" data-anim="fade-up-30"><div class="svc-t"><div><p class="tag">' + s.tag + '</p><h3 class="h5">' + s.title + '</h3><p>' + s.card + '</p></div><span class="btn-o">Learn more ' + ic('right') + '</span></div><div class="svc-img" data-curtain><img data-pixabay="' + s.kw + '" data-orientation="horizontal" alt="' + s.alt + '" width="536" height="544"></div></a></div>';
  }
  function head(label, title, text) {
    return '<div class="head"><div class="label" data-anim="fade-up-30"><i class="dot"></i><p>' + label + '</p></div><h2 data-split>' + title + '</h2><p>' + text + '</p></div>';
  }
  $$('[data-render="services-grid"]').forEach(el => {
    el.innerHTML = '<div class="container">' + head('Our services', 'Explore our services', 'Five locksmith services, each with a fixed price agreed before we start.') + '<div class="svc-grid">' + SERVICES.map(card).join('') + '</div></div>';
  });
  $$('[data-render="service"]').forEach(el => {
    const s = SERVICES.find(x => x.slug === el.dataset.slug);
    const others = SERVICES.filter(x => x !== s).slice(0, 4);
    el.innerHTML =
      '<section class="page-top" data-section="page-top"><div class="container top-wrap"><div class="top-head"><h1 data-split>' + s.title + '</h1></div><div class="top-img" data-curtain><img data-pixabay="' + s.kw + '" data-orientation="horizontal" data-size="large" alt="' + s.alt + '" width="1440" height="844"></div></div></section>' +
      '<section class="sec" data-section="service-detail"><div class="container sd-body">' +
      '<div class="rich" data-anim="fade-up-30"><h4>' + s.h1 + '</h4><p>' + s.p1 + '</p><p>' + s.p2 + '</p><h4>Why choose this service</h4><ul>' + s.ben.map(b => '<li><strong>' + b[0] + '</strong> – ' + b[1] + '</li>').join('') + '</ul></div>' +
      '<div class="incl"><h2 class="h4" data-anim="fade-up-30">What’s included</h2><div class="incl-grid">' + s.inc.map(i => '<div data-anim="fade-up-30">' + ic('check') + '<p>' + i + '</p></div>').join('') + '</div></div>' +
      '<div class="sd-testi">' + s.q.map(q => '<div class="sd-q">' + ic('quote') + '<blockquote>“' + q[0] + '”</blockquote><div><h3 class="h6">' + q[1] + '</h3><p>' + q[2] + '</p></div></div>').join('') + '</div>' +
      '</div></section>' +
      '<section class="sec" data-section="services-grid"><div class="container">' + head('Our services', 'Explore our other services', 'Everything else we do for homes and rental properties in Leeds.') + '<div class="svc-grid">' + others.map(card).join('') + '</div></div></section>' + ctaHTML;
  });

  /* ---------------- Clone shared sections ---------------- */
  $$('[data-clone]').forEach(el => {
    const src = document.querySelector('.page[data-page="home"] [data-section="' + el.dataset.clone + '"]');
    if (src) el.replaceWith(src.cloneNode(true));
  });

  /* ---------------- Router ---------------- */
  const pages = $$('.page');
  const menu = $('#mobile-menu'), burger = $('.burger');
  function closeMenu() { menu.hidden = true; burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Open menu'); }
  function route() {
    const h = decodeURIComponent(location.hash.replace(/^#\/?/, '')) || 'home';
    const target = pages.find(p => p.dataset.page === h) || pages.find(p => p.dataset.page === '404');
    pages.forEach(p => { p.hidden = p !== target; });
    document.title = (target.dataset.page === 'home' ? NAME + ' | Locksmith in Leeds, no call-out fee' : target.dataset.title + ' | ' + NAME);
    const key = target.dataset.page.split('/')[0];
    $$('[data-nav]').forEach(a => a.classList.toggle('active', a.dataset.nav === key));
    closeMenu();
    window.scrollTo(0, 0);
    setTimeout(onScroll, 50);
  }
  window.addEventListener('hashchange', route);

  burger.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') === 'true';
    menu.hidden = open;
    burger.setAttribute('aria-expanded', String(!open));
    burger.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
  });
  window.addEventListener('resize', () => { if (!small()) closeMenu(); });

  /* ---------------- FAQ ---------------- */
  document.addEventListener('click', e => {
    const b = e.target.closest('.faq-q');
    if (!b) return;
    const item = b.closest('.faq-item');
    const open = !item.classList.contains('open');
    item.classList.toggle('open', open);
    b.setAttribute('aria-expanded', String(open));
  });

  /* ---------------- Slider ---------------- */
  $$('.slider').forEach(sl => {
    const slides = $$('.slide', sl), dots = $('.dots', sl);
    let i = 0;
    slides.forEach((_, k) => {
      const d = document.createElement('button');
      d.type = 'button'; d.setAttribute('aria-label', 'Show job ' + (k + 1));
      d.addEventListener('click', () => go(k));
      dots.appendChild(d);
    });
    function go(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach((s, k) => { s.classList.toggle('on', k === i); s.setAttribute('aria-hidden', String(k !== i)); });
      $$('button', dots).forEach((d, k) => d.classList.toggle('on', k === i));
      $('.arrow--prev', sl).classList.toggle('live', i > 0);
    }
    $('.arrow--prev', sl).addEventListener('click', () => go(i - 1));
    $('.arrow--next', sl).addEventListener('click', () => go(i + 1));
    sl.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') go(i - 1); if (e.key === 'ArrowRight') go(i + 1); });
    go(0);
  });

  /* ---------------- Entrance animations ---------------- */
  $$('[data-anim]').forEach(el => {
    const m = /fade-(up|down|left|right)-(\d+)/.exec(el.dataset.anim);
    if (!m) return;
    const n = m[2] + 'px';
    if (m[1] === 'up') el.style.setProperty('--ty', n);
    if (m[1] === 'down') el.style.setProperty('--ty', '-' + n);
    if (m[1] === 'left') el.style.setProperty('--tx', n);
    if (m[1] === 'right') el.style.setProperty('--tx', '-' + n);
  });
  $$('[data-split]').forEach(el => {
    if (el.children.length) return;
    const text = el.textContent.trim();
    el.setAttribute('aria-label', text);
    el.textContent = '';
    const chars = text.length, mid = (chars - 1) / 2;
    let idx = 0;
    text.split(' ').forEach((word, wi, arr) => {
      const w = document.createElement('span'); w.className = 'w'; w.setAttribute('aria-hidden', 'true');
      Array.from(word).forEach(ch => {
        const c = document.createElement('span'); c.className = 'c'; c.textContent = ch;
        c.style.transitionDelay = (0.3 + (Math.abs(idx - mid) / Math.max(mid, 1)) * 0.5).toFixed(2) + 's';
        w.appendChild(c); idx++;
      });
      el.appendChild(w);
      if (wi < arr.length - 1) { el.appendChild(document.createTextNode(' ')); idx++; }
    });
  });
  const animIO = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); animIO.unobserve(en.target); } });
  }, { threshold: 0.12 });
  $$('[data-anim],[data-curtain],[data-split]').forEach(el => {
    if (reduce || (el.hasAttribute('data-desk') && small())) { el.classList.add('in'); return; }
    animIO.observe(el);
  });

  /* ---------------- Scroll effects: scrub, parallax, timeline ---------------- */
  let ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const vh = window.innerHeight;
      if (!small() && !reduce) {
        $$('[data-scrub]').forEach(el => {
          if (!el.offsetParent) return;
          const r = el.getBoundingClientRect();
          const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.9)));
          const n = parseFloat(el.dataset.scrub);
          const s0 = parseFloat(el.dataset.scrubScale || 1);
          el.style.transform = 'translateY(' + ((1 - p) * n).toFixed(1) + 'px) scale(' + (s0 + (1 - s0) * p).toFixed(3) + ')';
        });
      } else {
        $$('[data-scrub]').forEach(el => { el.style.transform = ''; });
      }
      if (!reduce) {
        $$('.slider').forEach(sl => {
          if (!sl.offsetParent) return;
          const r = sl.getBoundingClientRect();
          const p = (r.top + r.height / 2 - vh / 2) / vh;
          sl.style.setProperty('--py', (p * -10).toFixed(1) + '%');
        });
      }
      $$('.tl').forEach(tl => {
        if (!tl.offsetParent) return;
        const r = tl.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (vh * 0.6 - r.top) / r.height));
        $('.tl-prog', tl).style.height = (p * 100) + '%';
      });
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  /* ---------------- Forms (mailto, no backend) ---------------- */
  const form = $('#contact-form');
  if (form) form.addEventListener('submit', e => {
    e.preventDefault();
    const msg = $('.form-msg', form);
    const email = form.email, f = form.elements;
    email.classList.remove('err');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value.trim())) {
      email.classList.add('err'); msg.textContent = '— Please enter a valid email address so we can reply.'; email.focus(); return;
    }
    const subject = (f.subject.value || 'Enquiry') + ' – message from website';
    const body = 'Name: ' + f.name.value + '\nEmail: ' + email.value + '\nPhone: ' + f.phone.value + '\n\n' + f.message.value;
    msg.textContent = 'Thank you. Your email app will open so you can send your message. You can also call 0113 496 0934.';
    window.location.href = 'mailto:faiz04af@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });
  const nf = $('#news-form');
  if (nf) nf.addEventListener('submit', e => {
    e.preventDefault();
    const inp = $('#news-email'), msg = $('#news-msg');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(inp.value.trim())) { msg.textContent = 'Something went wrong. Please check your email address and try again.'; return; }
    msg.textContent = 'Thank you for subscribing.';
    window.location.href = 'mailto:faiz04af@gmail.com?subject=' + encodeURIComponent('Newsletter sign-up') + '&body=' + encodeURIComponent('Please add this email to your updates: ' + inp.value);
    nf.reset();
  });
  const yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();

  /* ---------------- Images (Pixabay) ---------------- */
  const cache = new Map();
  const usedByPage = new WeakMap();
  function hits(q, o) {
    const k = q + '|' + o;
    if (!cache.has(k)) {
      const u = 'https://www.navegaid.com/api/outreach/images?key=' + PIXABAY_KEY + '&q=' + encodeURIComponent(q) + '&image_type=photo&orientation=' + o + '&safesearch=true&per_page=10';
      cache.set(k, fetch(u).then(r => r.ok ? r.json() : Promise.reject()).then(j => j.hits || []));
    }
    return cache.get(k);
  }
  function resolveImg(img) {
    if (img.dataset.done) return;
    img.dataset.done = '1';
    const wrap = img.parentElement;
    wrap.classList.add('media');
    const fail = () => { img.onload = null; img.onerror = null; img.removeAttribute('src'); wrap.classList.add('ph'); };
    if (!PIXABAY_KEY || PIXABAY_KEY.indexOf('__') === 0) { fail(); return; }
    const page = img.closest('.page') || document.body;
    const used = usedByPage.get(page) || new Set(); usedByPage.set(page, used);
    hits(img.dataset.pixabay, img.dataset.orientation || 'all').then(list => {
      const h = list.find(x => !used.has(x.id)) || list[0];
      if (!h) throw new Error('none');
      used.add(h.id);
      img.onload = () => {
        if (!wrap.querySelector('.credit')) {
          const c = document.createElement('span'); c.className = 'credit'; c.textContent = 'Image: Pixabay'; wrap.appendChild(c);
        }
      };
      img.onerror = fail;
      img.src = img.dataset.size === 'large' ? (h.largeImageURL || h.webformatURL) : h.webformatURL;
    }).catch(fail);
  }
  const imgIO = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { imgIO.unobserve(en.target); resolveImg(en.target); } });
  }, { rootMargin: '300px' });
  $$('img[data-pixabay]').forEach(i => imgIO.observe(i));

  route();
})();
