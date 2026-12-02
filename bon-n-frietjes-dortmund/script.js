const SITE = {"lang": "de-DE", "money": {"symbol": "€", "decimal": ",", "thousands": ".", "after": true, "decimals": 2}, "ui": {"nav_home": "Start", "nav_menu": "Speisekarte", "nav_about": "Über uns", "nav_services": "Angebot", "nav_reserve": "Anfrage", "learn_more": "Mehr erfahren", "included_title": "Das ist enthalten", "other_services": "Weitere Angebote", "nav_contact": "Kontakt", "menu": "Menü öffnen", "close": "Schließen", "skip": "Zum Inhalt springen", "large": "Groß", "from": "Ab", "price_label": "Preis", "all": "Alle", "address": "Adresse", "hours_label": "Öffnungszeiten", "phone": "Telefon", "email": "E-Mail", "visit": "Besuchen Sie uns", "explore": "Entdecken", "contact": "Kontakt", "services_heading": "Was wir anbieten", "form_name": "Name", "form_email": "E-Mail", "form_phone": "Telefon", "form_date": "Datum", "form_guests": "Personen", "form_message": "Nachricht", "form_submit": "Anfrage Senden", "form_required": "Bitte füllen Sie dieses Feld aus.", "form_invalid_email": "Bitte geben Sie eine gültige E-Mail-Adresse ein.", "form_success": "Vielen Dank. Wir haben Ihre Anfrage erhalten und melden uns bald bei Ihnen.", "map_title": "Karte zu Bon'n Frietjes", "rights": "Alle Rechte vorbehalten", "image_credit": "Bild: Pixabay", "not_found_title": "Seite nicht gefunden.", "not_found_text": "Diese Seite gibt es leider nicht. Gehen Sie zurück zur Startseite und stöbern Sie weiter.", "not_found_button": "Zur Startseite"}, "business": "Bon'n Frietjes", "email": "bonnfrietjes@googlemail.com", "phone": "0231 99317604", "title": "Bon'n Frietjes – Pommes & Snacks in Dortmund"};
const MENU = [{"slug": "frietjes-klassik", "name": "Frietjes Klassik", "price": 3.5, "category": "Frietjes"}, {"slug": "frietjes-spezial", "name": "Frietjes Spezial", "price": 4.9, "category": "Frietjes"}, {"slug": "currywurst-mit-pommes", "name": "Currywurst mit Pommes", "price": 6.5, "category": "Snacks"}, {"slug": "frikandel", "name": "Frikandel", "price": 2.8, "category": "Snacks"}, {"slug": "bitterballen", "name": "Bitterballen", "price": 4.2, "category": "Snacks"}, {"slug": "cheeseburger", "name": "Cheeseburger", "price": 5.5, "category": "Burger & Co."}, {"slug": "burger-menu", "name": "Burger Menü", "price": 8.9, "category": "Burger & Co."}, {"slug": "cola", "name": "Cola", "price": 2.5, "category": "Getränke"}, {"slug": "mineralwasser", "name": "Mineralwasser", "price": 2.0, "category": "Getränke"}];
const PIXABAY_KEY = "navegaid-images";
document.documentElement.classList.add("js");
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const ui = SITE.ui;
const pages = $$(".page");
const baseTitle = document.title;
let pendingFilter = null;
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
  const top = page.dataset.page.split("/")[0];
  const current = anchor ? anchor.id : (top === "service" ? "services" : top);
  $$("[data-nav]").forEach((a) => a.classList.toggle("is-active", a.dataset.nav === current));
  const h1 = $("h1", page);
  document.title = page.dataset.page === "home" || !h1 ? baseTitle : `${h1.textContent.trim()} · ${SITE.business}`;
  closeMenu();
  reveal(page);
  loadImages(page);
  fitWordmark();
  if (page.dataset.page === "menu") filterMenu(pendingFilter || "all");
  pendingFilter = null;
  if (anchor && anchor !== page) {
    const top = anchor.getBoundingClientRect().top + window.scrollY - ($(".nav")?.offsetHeight || 0);
    window.scrollTo({ top, behavior: "auto" });
  } else {
    window.scrollTo({ top: 0, behavior: "auto" });
  }
}
window.addEventListener("hashchange", route);
const burger = $(".nav__burger");
const panel = $("#nav-panel");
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
window.addEventListener("resize", () => { if (window.innerWidth > 1199) closeMenu(); fitWordmark(); });
function filterMenu(slug) {
  $$("[data-filter]").forEach((b) => {
    const on = b.dataset.filter === slug;
    b.classList.toggle("is-active", on);
    b.setAttribute("aria-pressed", String(on));
  });
  $$("[data-group]").forEach((g) => { g.hidden = slug !== "all" && g.dataset.group !== slug; });
  loadImages($('[data-page="menu"]'));
}
document.addEventListener("click", (e) => {
  const chip = e.target.closest("[data-filter]");
  if (chip) { filterMenu(chip.dataset.filter); return; }
  const link = e.target.closest("[data-filter-link]");
  if (link) pendingFilter = link.dataset.filterLink;
});
function fitWordmark() {
  const el = $(".footer__wordmark");
  if (!el) return;
  el.style.fontSize = "";
  const max = parseFloat(getComputedStyle(el).fontSize);
  const width = el.clientWidth;
  el.style.fontSize = "100px";
  const at100 = el.scrollWidth;
  el.style.fontSize = `${Math.min(max, Math.floor((width / at100) * 100 * 0.98))}px`;
}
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
    const labels = { name: ui.form_name, email: ui.form_email, phone: ui.form_phone, date: ui.form_date, guests: ui.form_guests, message: ui.form_message };
    const body = Object.entries(Object.fromEntries(new FormData(form)))
      .filter(([, v]) => String(v).trim())
      .map(([k, v]) => `${labels[k] || k}: ${v}`).join("\n");
    location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`${ui.nav_reserve} · ${SITE.business}`)}&body=${encodeURIComponent(body)}`;
    msg.textContent = ui.form_success;
    form.reset();
  });
});
const io = "IntersectionObserver" in window && !reduced
  ? new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -6% 0px" })
  : null;
function reveal(root) {
  $$("[data-anim]", root).forEach((el, i) => {
    if (!io) { el.classList.add("is-in"); return; }
    if (!el.classList.contains("is-in")) {
      el.style.transitionDelay = `${(i % 4) * 0.06}s`;
      io.observe(el);
    }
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
  const url = `https://www.navegaid.com/api/outreach/images?key=${PIXABAY_KEY}&q=${encodeURIComponent(q)}&image_type=photo&orientation=${orientation}&safesearch=true&per_page=10`;
  try {
    if (!cache.has(url)) cache.set(url, fetch(url).then((r) => (r.ok ? r.json() : Promise.reject(r.status))));
    const data = await cache.get(url);
    const hits = data.hits || [];
    const hit = hits.find((h) => !used.has(h.id)) || hits[0];
    if (!hit) return placeholder(img);
    used.add(hit.id);
    img.onload = () => {
      const parent = img.parentElement;
      if (!parent || parent.querySelector(":scope > [data-pixabay-credit]")) return;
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
  if (root) $$("img[data-pixabay]", root).forEach(resolve);
}
route();
loadImages($(".footer"));
if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitWordmark);

document.addEventListener("contextmenu", (e) => {
  if (!e.target.closest("input, textarea, select, [contenteditable]")) e.preventDefault();
});
