(function () {
  "use strict";
  const PIXABAY_KEY = "navegaid-images";
  const MAIL = "faiz69af@gmail.com";
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- clone templates ---- */
  $$("[data-clone]").forEach((host) => {
    const t = document.getElementById(host.dataset.clone);
    if (!t) return;
    host.appendChild(t.content.cloneNode(true));
    const cur = host.dataset.current;
    if (cur) {
      const c = host.querySelector('[data-slug="' + cur + '"]');
      if (c) c.remove();
    }
  });
  $("#year").textContent = new Date().getFullYear();

  /* ---- split letters ---- */
  $$("[data-split]").forEach((el) => {
    const text = el.textContent;
    el.setAttribute("aria-label", text.trim());
    const walk = (node) => {
      Array.from(node.childNodes).forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((w) => {
            if (/^\s+$/.test(w) || w === "") { frag.appendChild(document.createTextNode(w)); return; }
            const word = document.createElement("span");
            word.style.display = "inline-block";
            word.setAttribute("aria-hidden", "true");
            Array.from(w).forEach((c) => {
              const s = document.createElement("span");
              s.className = "ch"; s.textContent = c; word.appendChild(s);
            });
            frag.appendChild(word);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    walk(el);
  });

  /* ---- reveal observer ---- */
  const io = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      io.unobserve(el);
      if (el.matches("[data-split]")) {
        const chars = $$(".ch", el);
        chars.forEach((c, i) => {
          const mid = chars.length / 2;
          const d = 300 + (Math.abs(i - mid) / Math.max(mid, 1)) * 500;
          setTimeout(() => c.classList.add("in"), reduce ? 0 : d);
        });
      } else {
        const siblings = el.parentElement ? $$(":scope > .reveal", el.parentElement) : [];
        const idx = Math.max(0, siblings.indexOf(el));
        setTimeout(() => el.classList.add("in"), reduce ? 0 : idx * 120);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }) : null;

  function observePage(page) {
    $$(".reveal,.curtain,[data-split]", page).forEach((el) => {
      if (!io) { el.classList.add("in"); $$(".ch", el).forEach((c) => c.classList.add("in")); return; }
      el.dataset.seen ? 0 : (el.dataset.seen = "1", io.observe(el));
    });
  }

  /* ---- Pixabay resolver ---- */
  const cache = {};
  const used = new Set();
  function placeholder(img) {
    img.onload = null;
    img.removeAttribute("src");
    img.classList.add("ph");
    const w = img.getAttribute("width"), h = img.getAttribute("height");
    if (w && h) img.style.aspectRatio = w + " / " + h;
  }
  function credit(img) {
    const p = img.parentElement;
    if (!p || $(".credit", p)) return;
    const c = document.createElement("span");
    c.className = "credit"; c.textContent = "Image: Pixabay";
    p.appendChild(c);
  }
  async function resolveImg(img) {
    if (img.dataset.done) return;
    img.dataset.done = "1";
    if (!PIXABAY_KEY || PIXABAY_KEY.indexOf("__") === 0) { placeholder(img); return; }
    const q = img.dataset.pixabay, o = img.dataset.orientation || "all";
    const key = q + "|" + o;
    try {
      if (!cache[key]) {
        const url = "https://www.navegaid.com/api/outreach/images?key=" + PIXABAY_KEY + "&q=" + encodeURIComponent(q) +
          "&image_type=photo&orientation=" + o + "&safesearch=true&per_page=10";
        const r = await fetch(url);
        if (!r.ok) throw new Error("bad");
        cache[key] = (await r.json()).hits || [];
      }
      const hits = cache[key];
      let hit = hits.find((h) => !used.has(h.id)) || hits[0];
      if (!hit) throw new Error("none");
      used.add(hit.id);
      img.onload = () => { img.classList.remove("ph"); credit(img); };
      img.onerror = () => placeholder(img);
      img.src = img.dataset.large ? hit.largeImageURL : hit.webformatURL;
      img.loading = img.fetchPriority === "high" ? "eager" : "lazy";
    } catch (e) { placeholder(img); }
  }
  function loadImages(page) { $$("img[data-pixabay]", page).forEach(resolveImg); }

  /* ---- router ---- */
  const pages = $$(".page");
  const byName = {};
  pages.forEach((p) => (byName[p.dataset.page] = p));
  function route() {
    let name = decodeURIComponent((location.hash || "#home").slice(1)) || "home";
    if (name === "pricing") name = "home";
    const anchor = location.hash === "#pricing";
    if (!byName[name]) name = "404";
    pages.forEach((p) => p.classList.toggle("active", p === byName[name]));
    const page = byName[name];
    document.title = page.dataset.title || document.title;
    const top = name.split("/")[0];
    $$("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === top));
    closeMenu();
    window.scrollTo(0, 0);
    observePage(page);
    loadImages(page);
    if (name === "home") slideStart();
    else slideStop();
    if (anchor) setTimeout(() => { const t = $("#pricing"); t && t.scrollIntoView(); }, 50);
  }
  window.addEventListener("hashchange", route);

  /* ---- mobile menu ---- */
  const burger = $("#burger"), nav = $("#nav");
  function closeMenu() { nav.classList.remove("open"); burger.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); burger.setAttribute("aria-label", "Open menu"); }
  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });

  /* ---- FAQ accordion ---- */
  document.addEventListener("click", (e) => {
    const q = e.target.closest(".faq-q");
    if (!q) return;
    const item = q.closest(".faq"), ans = $(".faq-a", item);
    const open = !item.classList.contains("open");
    item.classList.toggle("open", open);
    q.setAttribute("aria-expanded", String(open));
    ans.style.height = open ? ans.scrollHeight + "px" : "0px";
  });

  /* ---- slider ---- */
  const slider = $("#slider");
  const slides = $$(".slide", slider);
  const dots = $(".dots", slider);
  let cur = 0, timer = null;
  slides.forEach((_, i) => {
    const b = document.createElement("button");
    b.setAttribute("aria-label", "Show result " + (i + 1));
    b.addEventListener("click", () => go(i));
    dots.appendChild(b);
  });
  function go(i) {
    cur = (i + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle("active", k === cur));
    $$("button", dots).forEach((d, k) => d.classList.toggle("active", k === cur));
  }
  $(".prev", slider).addEventListener("click", () => go(cur - 1));
  $(".next", slider).addEventListener("click", () => go(cur + 1));
  function slideStart() { slideStop(); if (!reduce) timer = setInterval(() => go(cur + 1), 6500); }
  function slideStop() { clearInterval(timer); timer = null; }
  go(0);

  /* ---- scroll effects: parallax + timeline progress ---- */
  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const vh = window.innerHeight;
      if (!reduce) {
        const act = $(".slide.active > img", slider);
        const r = slider.getBoundingClientRect();
        if (act && r.bottom > 0 && r.top < vh) {
          const p = (r.top + r.height / 2 - vh / 2) / vh;
          act.style.transform = "translateY(" + (-5 + p * -5).toFixed(2) + "%) scale(1.05)";
        }
      }
      const tl = $("#timeline");
      if (tl && tl.offsetParent) {
        const items = $$(".tl-item", tl);
        items.forEach((it) => {
          const r2 = it.getBoundingClientRect();
          const prog = $(".prog", it);
          const v = Math.min(1, Math.max(0, (vh * 0.6 - r2.top) / Math.max(r2.height, 1)));
          if (prog) prog.style.setProperty("--pi", v.toFixed(3));
        });
      }
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);

  /* ---- forms (mailto) ---- */
  const msg = $(".form-msg", $("#contact-form"));
  $("#contact-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target;
    const name = f.name.value.trim(), email = f.email.value.trim();
    const bad = [];
    [f.name, f.email].forEach((x) => x.removeAttribute("aria-invalid"));
    if (!name) { f.name.setAttribute("aria-invalid", "true"); bad.push("name"); }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { f.email.setAttribute("aria-invalid", "true"); bad.push("email"); }
    if (bad.length) { msg.textContent = "Please add your name and a valid email address so we can reply."; return; }
    const body = "Name: " + name + "\nEmail: " + email + "\nPhone: " + f.phone.value.trim() + "\n\n" + f.message.value.trim();
    msg.textContent = "Thank you. Your email app will open so you can send your message. We reply within one working day.";
    location.href = "mailto:" + MAIL + "?subject=" + encodeURIComponent(f.subject.value + " — " + name) + "&body=" + encodeURIComponent(body);
  });
  $("#news-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const em = e.target.email.value.trim(), m = $("#news-msg");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) { m.textContent = "Please enter a valid email address."; return; }
    m.textContent = "Thank you for subscribing.";
    location.href = "mailto:" + MAIL + "?subject=" + encodeURIComponent("Newsletter signup") + "&body=" + encodeURIComponent("Please add me to the Ironvale newsletter: " + em);
  });

  route();
  onScroll();
})();
