const SITE = {"lang": "de-DE", "money": {"symbol": "€", "decimal": ",", "thousands": ".", "after": true, "decimals": 2}, "ui": {"nav_home": "Startseite", "nav_about": "Über uns", "nav_services": "Sortiment", "nav_contact": "Kontakt", "menu": "Menü öffnen", "close": "Schließen", "skip": "Zum Inhalt springen", "view_all": "Gesamtes Sortiment ansehen", "learn_more": "Mehr erfahren", "previous": "Zurück", "next": "Weiter", "play_pause": "Video abspielen oder pausieren", "rating_line": "Bewertet mit {rating}/5 aus {count} Google-Bewertungen", "features_title": "Leistungen", "included_title": "Das erwartet Sie", "other_services": "Weiteres Sortiment", "form_name": "Name", "form_email": "E-Mail", "form_phone": "Telefon", "form_subject": "Betreff", "form_message": "Ihre Nachricht", "form_submit": "Nachricht senden", "form_required": "Bitte füllen Sie dieses Feld aus.", "form_invalid_email": "Bitte geben Sie eine gültige E-Mail-Adresse ein.", "form_success": "Danke. Ihr E-Mail-Programm öffnet sich, bitte senden Sie die Nachricht dort ab.", "contact_phone": "Telefon", "contact_email": "E-Mail", "contact_address": "Adresse", "contact_hours": "Öffnungszeiten", "directions": "Route anzeigen", "map_title": "Karte mit dem Standort von Obst + Genüsse", "newsletter_placeholder": "Ihre E-Mail-Adresse", "newsletter_submit": "Anmelden", "newsletter_success": "Danke, Sie sind angemeldet.", "footer_menu": "Menü", "footer_contact": "Kontakt", "footer_address": "Adresse", "rights": "Alle Rechte vorbehalten.", "image_credit": "Bild: Pixabay", "not_found_title": "Diese Seite ist leer.", "not_found_text": "Die gesuchte Seite gibt es nicht. Hier geht es zurück zur Startseite.", "not_found_button": "Zur Startseite"}, "business": "Obst + Genüsse Inh. Christian Hannig", "email": "oundg-hannig@t-online.de", "phone": "0421 273478", "title": "Obst + Genüsse – Obst & Gemüse in Bremen"};
const PIXABAY_KEY = "navegaid-images";
document.documentElement.classList.add("js");
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const pages = $$(".page");
const baseTitle = document.title;
function route() {
  const name = decodeURIComponent(location.hash.replace(/^#/, "")) || "home";
  let page = pages.find((p) => p.dataset.page === name);
  if (!page && name !== "main") page = pages.find((p) => p.dataset.page === "404");
  if (!page) page = pages.find((p) => p.dataset.page === "home");
  pages.forEach((p) => { p.hidden = p !== page; });
  const top = page.dataset.page.split("/")[0];
  document.body.dataset.current = top;
  $$("[data-nav]").forEach((a) => a.classList.toggle("is-active", a.dataset.nav === top || (top === "service" && a.dataset.nav === "services")));
  const h1 = $("h1", page);
  document.title = top === "home" || !h1 ? baseTitle : `${h1.textContent.trim()} · ${SITE.business}`;
  closeMenu();
  window.scrollTo({ top: 0, behavior: "auto" });
  reveal(page);
  loadImages(page);
}
window.addEventListener("hashchange", route);
const burger = $(".burger");
const panel = $("#menu-panel");
function closeMenu() {
  if (!burger) return;
  burger.setAttribute("aria-expanded", "false");
  panel.hidden = true;
}
burger?.addEventListener("click", () => {
  const open = burger.getAttribute("aria-expanded") !== "true";
  burger.setAttribute("aria-expanded", String(open));
  panel.hidden = !open;
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });
$$('[data-anim="split"]').forEach((el) => {
  if (reduced) return;
  const text = el.textContent;
  el.setAttribute("aria-label", text.trim());
  const chars = Array.from(text);
  const mid = (chars.length - 1) / 2;
  el.innerHTML = "";
  chars.forEach((ch, i) => {
    const s = document.createElement("span");
    s.className = "split-char";
    s.setAttribute("aria-hidden", "true");
    s.textContent = ch === " " ? " " : ch;
    s.style.transitionDelay = `${0.3 + (Math.abs(i - mid) / Math.max(mid, 1)) * 0.5}s`;
    el.appendChild(s);
  });
});
const io = "IntersectionObserver" in window && !reduced
  ? new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -8% 0px" })
  : null;
function reveal(root) {
  $$("[data-anim], .curtain", root).forEach((el, i) => {
    if (!io) { el.classList.add("is-in"); return; }
    if (!el.classList.contains("is-in")) {
      el.style.transitionDelay = el.style.transitionDelay || `${(i % 4) * 0.08}s`;
      io.observe(el);
    }
  });
}
$$("[data-slider]").forEach((slider) => {
  const slides = $$(".slide", slider);
  const dots = $$(".slider__dots span", slider);
  let i = 0, timer;
  const show = (n) => {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle("is-active", k === i));
    dots.forEach((d, k) => d.classList.toggle("is-active", k === i));
  };
  const auto = () => { if (!reduced) { clearInterval(timer); timer = setInterval(() => show(i + 1), 6000); } };
  $("[data-prev]", slider)?.addEventListener("click", () => { show(i - 1); auto(); });
  $("[data-next]", slider)?.addEventListener("click", () => { show(i + 1); auto(); });
  let x0 = null;
  slider.addEventListener("pointerdown", (e) => { x0 = e.clientX; });
  slider.addEventListener("pointerup", (e) => {
    if (x0 !== null && Math.abs(e.clientX - x0) > 40) { show(i + (e.clientX < x0 ? 1 : -1)); auto(); }
    x0 = null;
  });
  auto();
});
$(".hero__play")?.addEventListener("click", (e) => {
  const btn = e.currentTarget;
  const playing = btn.getAttribute("aria-pressed") === "true";
  btn.setAttribute("aria-pressed", String(!playing));
  $$(".marquee__track").forEach((t) => { t.style.animationPlayState = playing ? "paused" : "running"; });
});
document.addEventListener("click", (e) => {
  const head = e.target.closest(".acc__head");
  if (!head) return;
  const open = head.getAttribute("aria-expanded") !== "true";
  head.setAttribute("aria-expanded", String(open));
  head.nextElementSibling.hidden = !open;
});
let ticking = false;
function onScroll() {
  if (ticking || reduced) return;
  ticking = true;
  requestAnimationFrame(() => {
    const vh = window.innerHeight;
    $$(".page:not([hidden]) .parallax").forEach((img) => {
      const r = img.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const p = (r.top + r.height / 2 - vh / 2) / vh;
      img.style.transform = `translateY(${(-p * 10).toFixed(2)}%)`;
    });
    $$(".page:not([hidden]) .timeline__list").forEach((list) => {
      const r = list.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh * 0.6 - r.top) / r.height));
      list.style.setProperty("--progress", `${(p * 100).toFixed(1)}%`);
    });
    ticking = false;
  });
}
window.addEventListener("scroll", onScroll, { passive: true });
function mailto(subject, body) {
  location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
$$("form[data-form]").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = $(".form-msg", form);
    let error = "";
    $$("input, textarea, select", form).forEach((f) => {
      const empty = f.required && !f.value.trim();
      const bad = f.type === "email" && f.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim());
      f.setAttribute("aria-invalid", String(empty || bad));
      if (!error && empty) error = SITE.ui.form_required;
      if (!error && bad) error = SITE.ui.form_invalid_email;
    });
    if (error) { msg.textContent = error; return; }
    const data = Object.fromEntries(new FormData(form));
    if (form.dataset.form === "newsletter") {
      mailto(`${SITE.ui.newsletter_submit} · ${SITE.business}`, data.email);
      msg.textContent = SITE.ui.newsletter_success;
    } else {
      const body = Object.entries(data).map(([k, v]) => `${k}: ${v}`).join("\n");
      mailto(`${data.subject || SITE.ui.nav_contact} · ${SITE.business}`, body);
      msg.textContent = SITE.ui.form_success;
    }
    form.reset();
  });
});
const used = new Set();
const cache = new Map();
const BLANK = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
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
  const url = `https://www.navegaid.com/api/outreach/images?key=${PIXABAY_KEY}&q=${encodeURIComponent(q)}&image_type=photo&orientation=${orientation}&safesearch=true&per_page=10`;
  try {
    if (!cache.has(url)) cache.set(url, fetch(url).then((r) => (r.ok ? r.json() : Promise.reject(r.status))));
    const data = await cache.get(url);
    const hits = (data.hits || []);
    const hit = hits.find((h) => !used.has(h.id)) || hits[0];
    if (!hit) return placeholder(img);
    used.add(hit.id);
    img.onload = () => {
      const parent = img.parentElement;
      if (!parent || parent.querySelector(":scope > [data-pixabay-credit]")) return;
      if (getComputedStyle(parent).position === "static") parent.style.position = "relative";
      const credit = document.createElement("span");
      credit.setAttribute("data-pixabay-credit", "");
      credit.textContent = SITE.ui.image_credit || "Image: Pixabay";
      parent.appendChild(credit);
    };
    img.onerror = () => placeholder(img);
    img.src = img.dataset.size === "large" ? hit.largeImageURL : hit.webformatURL;
  } catch (err) {
    placeholder(img);
  }
}
function loadImages(root) {
  $$("img[data-pixabay]", root).forEach(resolve);
}
route();
loadImages($(".footer"));

document.addEventListener("contextmenu", (e) => {
  if (!e.target.closest("input, textarea, select, [contenteditable]")) e.preventDefault();
});
