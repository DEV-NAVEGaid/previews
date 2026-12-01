(function () {
  "use strict";
  const PIXABAY_KEY = "navegaid-images";
  const PHONE = "0113 496 0789", PHONE_HREF = "tel:01134960789", EMAIL = "fabdurrahman904@gmail.com";
  const BIZ = "Meanwood Electrical Services";

  const SERVICES = [
    { slug: "electrical-repairs", title: "Electrical repairs", tag: "Repairs & faults", img: "electrician repairing socket",
      short: "Faulty sockets, tripping circuits and flickering lights found and fixed properly, with a free quote first.",
      h1: "Find the fault, fix it properly",
      intro: "Whether a socket has stopped working, a circuit keeps tripping or lights flicker, we trace the cause rather than patching the symptom. You get a free written quote before any work begins.",
      benefits: [["Fault found, not guessed", "We test the circuit to find the real cause."], ["Clear price first", "A free fixed quote before we start."], ["Safe and certified", "Work is tested and signed off for peace of mind."]],
      inc: ["Free quote", "Fault diagnosis", "Repair and testing", "Tidy-up afterwards"],
      q: [["Called on Monday with a tripping fuse box and it was sorted by Wednesday. Clear price, tidy work and everything explained.", "Claire Dobson", "Homeowner, Meanwood"], ["Fixed a fault two other firms couldn’t trace. Fair price, friendly and he cleaned up after himself.", "Steve Rowley", "Homeowner, Kirkstall"]] },
    { slug: "fuse-box-upgrades", title: "Fuse box upgrades", tag: "Safety upgrades", img: "consumer unit electrician",
      short: "Modern consumer units with RCD protection, fitted, tested and certified on completion.",
      h1: "A safer fuse box, fitted in a day",
      intro: "An old fuse box can be a safety risk. We replace it with a modern consumer unit, usually in a single visit, test every circuit and give you the certificate.",
      benefits: [["Modern protection", "RCD and surge-ready consumer units."], ["Usually one day", "Most upgrades are completed in a single visit."], ["Certificate provided", "Full test results and paperwork supplied."]],
      inc: ["Free quote", "New consumer unit", "Full circuit testing", "Electrical certificate"],
      q: [["Old fuse box replaced in one morning. Calm, tidy and the certificate arrived straight away.", "Jane Whitaker", "Homeowner, Meanwood"], ["Perfect for our rental. Fair price and no fuss at all.", "Imran Shah", "Landlord, Headingley"]] },
    { slug: "ev-charger-installation", title: "EV charger installation", tag: "Home charging", img: "electric car home charger",
      short: "Home charge points fitted neatly, with a safe supply and a handover walkthrough.",
      h1: "Charge at home, fitted safely",
      intro: "We survey your property, advise on the right charger and install it with a safe dedicated supply. Free quote first, and a walkthrough when we finish.",
      benefits: [["Survey and advice", "We check your supply and recommend the right unit."], ["Neat installation", "Cable runs planned to look tidy."], ["Handover walkthrough", "We show you how everything works."]],
      inc: ["Free quote and survey", "Charger and dedicated circuit", "Testing and certificate", "Handover walkthrough"],
      q: [["Charger fitted and working the same day. Priya talked me through everything.", "Adil Hussain", "Homeowner, Roundhay"], ["Neat cable run, sensible advice and a fair price.", "Louise Marsh", "Homeowner, Adel"]] },
    { slug: "lighting-installation", title: "Lighting installation", tag: "Indoor & outdoor", img: "led lighting installation",
      short: "Downlights, outdoor and feature lighting designed around how you use each room.",
      h1: "Lighting that suits your rooms",
      intro: "From kitchen downlights to garden lighting, we plan the layout with you, install it cleanly and make good afterwards. Quotes are always free.",
      benefits: [["Planned with you", "Layouts built around how you live."], ["Clean finish", "Neat fittings and tidy making-good."], ["Efficient options", "LED lighting that lowers running costs."]],
      inc: ["Free quote", "Layout planning", "Fitting and wiring", "Testing and tidy-up"],
      q: [["Our kitchen looks brand new with the new downlights. Brilliant tidy work.", "Rachel Booth", "Homeowner, Moortown"], ["Outdoor lights fitted perfectly and on time.", "Mark Elliott", "Homeowner, Roundhay"]] },
    { slug: "emergency-call-outs", title: "Emergency call-outs", tag: "When it can’t wait", img: "electrician emergency night",
      short: "Power loss, burning smells or tripping circuits — call and we’ll get to you as quickly as we safely can.",
      h1: "Emergency electrician in Leeds",
      intro: "When the power goes or something doesn’t feel safe, call 0113 496 0789. We make the situation safe first, then explain the fix and the price before continuing.",
      benefits: [["Safety first", "We make the fault safe before anything else."], ["Honest price", "You hear the cost before we carry on."], ["Friendly and calm", "Clear explanations at a stressful time."]],
      inc: ["Rapid phone response", "Fault made safe", "Repair or clear next steps", "Free quote for follow-up work"],
      q: [["Power cut late one evening and someone came out the same night. Calm, friendly and very dependable.", "Margaret Ellis", "Homeowner, Chapel Allerton"], ["Burning smell from a socket — they were here fast and sorted it safely.", "Dave Preston", "Homeowner, Weetwood"]] }
  ];

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const arrow = '<svg class="i"><use href="#i-arrow"/></svg>';

  /* ---------- render service pages & grids ---------- */
  function svcCard(s) {
    return `<a class="scard reveal" href="#service/${s.slug}"><div class="scard-text"><div><p class="tag">${s.tag}</p><h3 class="h5">${s.title}</h3><p>${s.short}</p></div><span class="btn-outline-arrow">Learn more ${arrow}</span></div><div class="scard-img"><img data-pixabay="${s.img}" data-orientation="vertical" alt="${s.title} by Meanwood Electrical Services" width="268" height="272"></div></a>`;
  }
  function svcPage(s) {
    const others = SERVICES.filter(o => o.slug !== s.slug).map(svcCard).join("");
    return `<section class="page" data-page="service/${s.slug}" id="service/${s.slug}">
<section class="sec top" data-section="page-top"><div class="container"><div class="top-head"><h1>${s.title}</h1><p class="lead-dark">${s.h1}.</p></div><div class="top-img curtain"><img data-pixabay="${s.img}" data-orientation="horizontal" alt="${s.title} in Leeds" width="1265" height="480"></div></div></section>
<section class="sec" data-section="service-detail"><div class="container sd">
 <div class="sd-text"><div class="sd-rich reveal"><h4 class="h4">About this service</h4><p>${s.intro}</p><h4 class="h4">Why choose this service</h4><ul>${s.benefits.map(b => `<li><strong>${b[0]}</strong> – ${b[1]}</li>`).join("")}</ul></div>
 <div class="reveal"><h2 class="h4">What’s included</h2><div class="inc-grid">${s.inc.map(i => `<div class="inc"><svg class="i"><use href="#i-check"/></svg><p>${i}</p></div>`).join("")}</div></div></div>
 <div class="sd-quotes">${s.q.map(q => `<div class="sd-quote"><svg class="i"><use href="#i-quote"/></svg><h2 class="h4">“${q[0]}”</h2><div><h3 class="h6">${q[1]}</h3><p class="role">${q[2]}</p></div></div>`).join("")}</div>
</div></section>
<section class="sec" data-section="services-grid"><div class="container"><div class="center-head wide"><p class="pill-label"><span class="dot"></span>Our services</p><h2>Explore our other services</h2><p>Every job starts with a free quote.</p></div><div class="svc-grid">${others}</div></div></section>
<section class="cta-banner" data-section="cta-banner"><img class="cta-bg" data-pixabay="electrician van tools" data-orientation="horizontal" alt="Electrician’s van and tools" width="1440" height="540"><div class="container cta-in"><h2>Ready to take the next step?</h2><p>Call for a free quote or an emergency call-out today.</p><a class="btn btn-inverse" href="${PHONE_HREF}">Call ${PHONE} ${arrow}</a></div></section>
</section>`;
  }
  const main = $("main");
  const nf = $('[data-page="404"]');
  nf.insertAdjacentHTML("beforebegin", SERVICES.map(svcPage).join(""));
  $('[data-render="services-all"]').innerHTML = SERVICES.map(svcCard).join("");

  // clone home FAQ into contact page
  const cf = $("[data-clone-faq]");
  if (cf) cf.innerHTML = $("#home-faq .faq-list").innerHTML;

  /* ---------- router ---------- */
  const pages = $$(".page");
  function route() {
    let h = decodeURIComponent(location.hash.replace(/^#/, "")) || "home";
    if (h === "pricing") { h = "home"; }
    let page = pages.find(p => p.dataset.page === h);
    const goPricing = location.hash === "#pricing";
    if (!page) page = pages.find(p => p.dataset.page === "404");
    pages.forEach(p => p.classList.toggle("active", p === page));
    const key = page.dataset.page.split("/")[0];
    $$("[data-nav]").forEach(a => a.classList.toggle("active", a.dataset.nav === key));
    const h1 = $("h1", page);
    document.title = (h1 ? h1.textContent.trim() + " — " : "") + BIZ;
    closeMenu();
    if (goPricing) { const el = $("#pricing"); if (el) el.scrollIntoView(); } else window.scrollTo(0, 0);
    requestAnimationFrame(observe);
  }
  window.addEventListener("hashchange", route);

  /* ---------- mobile menu ---------- */
  const burger = $("#burger"), nav = $("#main-nav");
  function closeMenu() { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); burger.setAttribute("aria-label", "Open menu"); }
  burger.addEventListener("click", () => {
    const o = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", o); burger.setAttribute("aria-label", o ? "Close menu" : "Open menu");
  });

  /* ---------- FAQ ---------- */
  document.addEventListener("click", e => {
    const q = e.target.closest(".faq-q"); if (!q) return;
    const item = q.parentElement, a = $(".faq-a", item), open = item.classList.toggle("open");
    q.setAttribute("aria-expanded", open);
    a.style.height = open ? a.scrollHeight + "px" : "0px";
    const use = $("use", q); if (use) use.setAttribute("href", open ? "#i-minus" : "#i-plus");
  });
  // minus icon
  document.body.insertAdjacentHTML("afterbegin", '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="i-minus" viewBox="0 0 24 24"><path d="M5 12h14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></symbol></svg>');

  /* ---------- project slider ---------- */
  (function () {
    const s = $("#proj-slider"); if (!s) return;
    const track = $(".slides", s), n = $$(".slide", s).length, dots = $(".dots", s);
    let i = 0;
    for (let k = 0; k < n; k++) { const b = document.createElement("button"); b.setAttribute("aria-label", "Go to project " + (k + 1)); b.addEventListener("click", () => go(k)); dots.appendChild(b); }
    function go(k) { i = (k + n) % n; track.style.transform = `translateX(-${i * 100}%)`; $$("button", dots).forEach((b, x) => b.classList.toggle("on", x === i)); $(".prev", s).style.opacity = i === 0 ? ".5" : "1"; }
    $(".next", s).addEventListener("click", () => go(i + 1));
    $(".prev", s).addEventListener("click", () => go(i - 1));
    go(0);
  })();

  /* ---------- timeline progress ---------- */
  const tl = $("#timeline");
  function tlProgress() {
    if (!tl || !tl.offsetParent) return;
    const r = tl.getBoundingClientRect(), vh = window.innerHeight;
    const p = Math.min(1, Math.max(0, (vh * 0.6 - r.top) / r.height));
    tl.style.setProperty("--p", (p * 100).toFixed(1));
  }
  window.addEventListener("scroll", tlProgress, { passive: true });

  /* ---------- reveal ---------- */
  let io;
  function observe() {
    if (!("IntersectionObserver" in window)) { $$(".reveal").forEach(e => e.classList.add("in")); return; }
    if (!io) io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px" });
    $$(".reveal:not(.in), .curtain:not(.in)").forEach(el => io.observe(el));
    tlProgress();
  }

  /* ---------- forms ---------- */
  const cform = $("#contact-form");
  cform.addEventListener("submit", e => {
    e.preventDefault();
    const f = new FormData(cform), msg = $("#cf-msgbox");
    const email = (f.get("email") || "").trim();
    $$(".field", cform).forEach(x => x.classList.remove("err"));
    if (!/^\S+@\S+\.\S+$/.test(email)) { $("#cf-email").parentElement.classList.add("err"); msg.textContent = "— Please enter a valid email address so we can reply."; $("#cf-email").focus(); return; }
    if (!(f.get("message") || "").trim()) { $("#cf-msg").parentElement.classList.add("err"); msg.textContent = "— Please add a short message about the job."; $("#cf-msg").focus(); return; }
    const body = `Name: ${f.get("name")}\nEmail: ${email}\nPhone: ${f.get("phone")}\n\n${f.get("message")}`;
    msg.textContent = "Thank you! Your email app will open to send the message — we’ll reply soon.";
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(f.get("subject") + " — website enquiry")}&body=${encodeURIComponent(body)}`;
  });
  $("#news-form").addEventListener("submit", e => {
    e.preventDefault();
    const v = $("#news-email").value.trim(), m = $("#news-msg");
    if (!/^\S+@\S+\.\S+$/.test(v)) { m.textContent = "Please enter a valid email address."; return; }
    m.textContent = "Thank you for subscribing.";
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Newsletter sign-up")}&body=${encodeURIComponent("Please add me to your list: " + v)}`;
  });

  $("#year").textContent = new Date().getFullYear();

  /* ---------- Pixabay images ---------- */
  const used = new Set();
  function placeholder(img) { img.onload = null; img.removeAttribute("src"); img.classList.add("ph"); }
  function credit() { const c = $("#credit"); if (c && !c.textContent) c.textContent = "Image: Pixabay"; }
  function resolveImages() {
    $$("img[data-pixabay]").forEach(img => {
      if (img.dataset.done) return; img.dataset.done = "1";
      if (!img.getAttribute("width")) img.setAttribute("width", 800);
      const w = +img.getAttribute("width") || 800, h = +img.getAttribute("height") || 600;
      img.style.aspectRatio = w + " / " + h;
      if (!PIXABAY_KEY) { placeholder(img); return; }
      const q = encodeURIComponent(img.dataset.pixabay), o = img.dataset.orientation || "all";
      const big = w >= 1000;
      fetch(`https://www.navegaid.com/api/outreach/images?key=${PIXABAY_KEY}&q=${q}&image_type=photo&orientation=${o}&safesearch=true&per_page=10`)
        .then(r => { if (!r.ok) throw 0; return r.json(); })
        .then(d => {
          const hits = (d.hits || []).filter(x => !used.has(x.id));
          const hit = hits[0] || (d.hits || [])[0];
          if (!hit) throw 0;
          used.add(hit.id);
          img.onload = () => { img.classList.remove("ph"); credit(); };
          img.onerror = () => placeholder(img);
          img.loading = "lazy";
          img.src = big ? hit.largeImageURL : hit.webformatURL;
        })
        .catch(() => placeholder(img));
    });
  }

  route();
  resolveImages();
  observe();
})();
