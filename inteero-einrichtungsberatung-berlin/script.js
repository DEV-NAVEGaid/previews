const SITE = {"lang": "de-GERMANY", "money": {"symbol": "", "decimal": ",", "thousands": ".", "after": true, "decimals": 2}, "ui": {"nav_home": "Start", "nav_services": "Leistungen", "nav_about": "Über uns", "nav_contact": "Kontakt", "page_services": "Unsere Leistungen", "page_about": "Über uns", "menu": "Menü öffnen", "close": "Schließen", "skip": "Zum Inhalt springen", "previous": "Zurück", "next": "Weiter", "learn_more": "Mehr erfahren", "request_consultation": "Beratung anfragen", "office_hours": "Öffnungszeiten", "email": "E-Mail", "phone": "Telefon", "address": "Adresse", "maps": "Google Maps", "get_in_touch": "Kontakt aufnehmen", "form_title": "Neue Anfrage", "form_name": "Name", "form_name_ph": "Anna Schmidt", "form_email": "E-Mail", "form_email_ph": "anna@beispiel.de", "form_phone": "Telefonnummer", "form_phone_ph": "030 62937640", "form_service": "Gewünschte Leistung", "form_select": "Bitte wählen…", "form_message": "Nachricht", "form_message_ph": "Erzählen Sie uns von Ihrem Vorhaben...", "form_submit": "Nachricht senden", "form_required": "Bitte füllen Sie dieses Feld aus.", "form_invalid_email": "Bitte geben Sie eine gültige E-Mail-Adresse ein.", "form_success": "Vielen Dank. Ihre Nachricht ist bei uns angekommen, wir melden uns in Kürze.", "rights": "Alle Rechte vorbehalten.", "privacy": "Datenschutzerklärung", "terms": "Allgemeine Geschäftsbedingungen", "updated": "Zuletzt aktualisiert: {date}", "rating_line": "{rating}/5 aus {count} Google-Bewertungen", "image_credit": "Bild: Pixabay", "not_found_title": "Dieser Raum ist leer.", "not_found_text": "Die gesuchte Seite gibt es nicht, aber auf der Startseite finden Sie alles Weitere.", "not_found_home": "Zurück zur Startseite"}, "business": "inteero Einrichtungsberatung", "email": "hallo@inteero.de", "phone": "493062937640", "title": "inteero Einrichtungsberatung Berlin | Interior Design"};
const PIXABAY_KEY = "navegaid-images";
document.documentElement.classList.add("js");
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const ui = SITE.ui;
const io = "IntersectionObserver" in window && !reduced
  ? new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in");
      $$("[data-count]", e.target).forEach(countUp);
      io.unobserve(e.target);
    }), { rootMargin: "0px 0px -6% 0px" })
  : null;
function reveal(root) {
  $$("[data-anim]", root).forEach((el) => (io ? io.observe(el) : el.classList.add("is-in")));
}
function countUp(el) {
  if (el.dataset.counted || reduced) return;
  el.dataset.counted = "1";
  const raw = el.dataset.count.trim();
  if (!/^\d+([.,]\d+)?$/.test(raw)) return;
  const sep = raw.includes(",") ? "," : ".";
  const decimals = raw.includes(sep) ? raw.split(sep)[1].length : 0;
  const target = parseFloat(raw.replace(",", "."));
  const start = performance.now();
  const dur = 1600;
  const step = (now) => {
    const t = Math.min(1, (now - start) / dur);
    const v = target * (1 - Math.pow(1 - t, 3));
    el.textContent = v.toFixed(decimals).replace(".", sep);
    if (t < 1) requestAnimationFrame(step);
    else el.textContent = raw;
  };
  el.textContent = (0).toFixed(decimals).replace(".", sep);
  requestAnimationFrame(step);
}
$$("[data-reveal]").forEach((el) => {
  const words = el.textContent.trim().split(/\s+/);
  el.textContent = "";
  words.forEach((w, i) => {
    const span = document.createElement("span");
    span.className = "w";
    span.textContent = w;
    el.appendChild(span);
    if (i < words.length - 1) el.appendChild(document.createTextNode(" "));
  });
});
function paintReveals() {
  const vh = window.innerHeight;
  $$("[data-reveal]").forEach((el) => {
    if (!el.offsetParent) return;
    const r = el.getBoundingClientRect();
    const p = reduced ? 1 : Math.min(1, Math.max(0, (vh * 0.9 - r.top) / (vh * 0.55)));
    const words = $$(".w", el);
    const n = Math.round(p * words.length);
    words.forEach((w, i) => w.classList.toggle("on", i < n));
  });
}
const BLANK = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
const used = new Set();
const cache = new Map();
function placeholder(img) {
  img.onload = null;
  img.onerror = null;
  img.src = BLANK;
  img.style.background = "var(--role-color-surface-alt)";
}
async function resolve(img) {
  if (img.dataset.resolved) return;
  img.dataset.resolved = "1";
  const q = img.dataset.pixabay;
  const orientation = img.dataset.orientation || "all";
  if (!PIXABAY_KEY || !q) return placeholder(img);
  const url = `https://www.navegaid.com/api/outreach/images?key=${PIXABAY_KEY}&q=${encodeURIComponent(q)}&image_type=photo&orientation=${orientation}&safesearch=true&per_page=20`;
  try {
    if (!cache.has(url)) cache.set(url, fetch(url).then((r) => (r.ok ? r.json() : Promise.reject(r.status))));
    const data = await cache.get(url);
    const hits = data.hits || [];
    const hit = hits.find((h) => !used.has(h.id)) || hits[0];
    if (!hit) return placeholder(img);
    used.add(hit.id);
    img.onload = () => {
      const parent = img.parentElement;
      if (!parent || img.offsetWidth < 200 || parent.querySelector(":scope > [data-pixabay-credit]")) return;
      if (getComputedStyle(parent).position === "static") parent.style.position = "relative";
      const credit = document.createElement("span");
      credit.setAttribute("data-pixabay-credit", "");
      credit.textContent = ui.image_credit || "Image: Pixabay";
      parent.appendChild(credit);
    };
    img.onerror = () => placeholder(img);
    img.src = img.dataset.size === "large" ? hit.largeImageURL : hit.webformatURL;
  } catch (err) {
    placeholder(img);
  }
}
function loadImages(root) {
  if (root) $$("img[data-pixabay]", root).forEach((img) => { if (img.dataset.pixabay) resolve(img); });
}
const nav = $(".nav");
const burger = $(".nav__burger");
const mobileMenu = $("#mobile-menu");
let current = null;
let lastY = window.scrollY;
function paintNav() {
  const y = window.scrollY;
  const hide = y > lastY && y > 120 && mobileMenu.hidden;
  if (Math.abs(y - lastY) > 4 || y < 120) nav.classList.toggle("nav--hidden", hide);
  lastY = y;
}
function closeMenu() {
  burger.setAttribute("aria-expanded", "false");
  mobileMenu.hidden = true;
  paintNav();
}
burger.addEventListener("click", () => {
  const open = burger.getAttribute("aria-expanded") !== "true";
  burger.setAttribute("aria-expanded", String(open));
  mobileMenu.hidden = !open;
  paintNav();
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });
let ticking = false;
window.addEventListener("scroll", () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => { paintNav(); paintReveals(); ticking = false; });
}, { passive: true });
const pages = $$(".page");
const baseTitle = document.title;
function route() {
  const name = decodeURIComponent(location.hash.replace(/^#/, "")) || "home";
  if (name === "main") return;
  let page = pages.find((p) => p.dataset.page === name);
  let anchor = null;
  if (!page) {
    anchor = document.getElementById(name);
    page = anchor ? anchor.closest(".page") : null;
  }
  if (!page) page = pages.find((p) => p.dataset.page === "404");
  pages.forEach((p) => { p.hidden = p !== page; });
  current = page;
  const top = page.dataset.page.split("/")[0];
  $$("[data-nav]").forEach((a) => a.classList.toggle("is-active", a.dataset.nav === top));
  const h1 = $("h1", page);
  document.title = top === "home" || !h1 ? baseTitle : `${h1.textContent.trim()} · ${SITE.business}`;
  closeMenu();
  reveal(page);
  loadImages(page);
  if (anchor && anchor !== page) {
    window.scrollTo({ top: anchor.getBoundingClientRect().top + window.scrollY - 100, behavior: "auto" });
  } else {
    window.scrollTo({ top: 0, behavior: "auto" });
  }
  lastY = window.scrollY;
  nav.classList.remove("nav--hidden");
  paintReveals();
}
window.addEventListener("hashchange", route);
$$("[data-slideshow]").forEach((track) => {
  const n = track.children.length;
  if (n < 2 || reduced) return;
  let i = 0;
  setInterval(() => {
    if (document.hidden || track.closest(".page").hidden) return;
    i = (i + 1) % n;
    track.style.transform = `translateX(${-100 * i}%)`;
  }, 5000);
});
$$("[data-sslider]").forEach((slider) => {
  const slides = $$("[data-slide]", slider);
  const cards = $$("[data-card]", slider);
  let i = 0;
  const show = (k) => {
    i = (k + slides.length) % slides.length;
    [slides, cards].forEach((list) => list.forEach((el, j) => {
      el.classList.toggle("is-active", j === i);
      el.setAttribute("aria-hidden", String(j !== i));
    }));
  };
  slider.addEventListener("click", (e) => {
    if (e.target.closest("[data-prev]")) show(i - 1);
    if (e.target.closest("[data-next]")) show(i + 1);
  });
});
document.addEventListener("click", (e) => {
  const head = e.target.closest(".acc__head");
  if (!head) return;
  const open = head.getAttribute("aria-expanded") !== "true";
  head.setAttribute("aria-expanded", String(open));
  head.nextElementSibling.hidden = !open;
});
$$("form[data-form]").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = $(".form-msg", form);
    let error = "";
    $$("input, textarea", form).forEach((f) => {
      const empty = f.required && !f.value.trim();
      const bad = f.type === "email" && f.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim());
      f.setAttribute("aria-invalid", String(empty || bad));
      if (!error && empty) error = ui.form_required;
      if (!error && bad) error = ui.form_invalid_email;
    });
    if (error) { msg.textContent = error; return; }
    const data = Object.fromEntries(new FormData(form));
    const body = Object.entries(data).filter(([, v]) => String(v).trim()).map(([k, v]) => `${k}: ${v}`).join("\n");
    location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`${ui.form_title} · ${SITE.business}`)}&body=${encodeURIComponent(body)}`;
    msg.textContent = ui.form_success;
    form.reset();
  });
});
const word = $(".footer__word");
function fitWord() {
  word.style.fontSize = "";
  const max = parseFloat(getComputedStyle(word).fontSize);
  word.style.fontSize = "100px";
  const at100 = $$(".footer__half", word).reduce((sum, h) => sum + h.getBoundingClientRect().width, 0) || 1;
  const room = word.clientWidth;
  word.style.fontSize = `${Math.min(max, Math.floor((room / at100) * 100 * 0.97))}px`;
}
window.addEventListener("resize", () => { fitWord(); paintReveals(); });
if (io) {
  new IntersectionObserver((entries, obs) => entries.forEach((e) => {
    if (e.isIntersecting) { word.classList.add("is-in"); obs.disconnect(); }
  }), { threshold: 0.3 }).observe(word);
} else {
  word.classList.add("is-in");
}
route();
loadImages($(".footer"));
fitWord();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitWord);

document.addEventListener("contextmenu", (e) => {
  if (!e.target.closest("input, textarea, select, [contenteditable]")) e.preventDefault();
});
