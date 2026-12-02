const SITE = {"lang": "de-DE", "money": {"symbol": "€", "decimal": ",", "thousands": ".", "after": true, "decimals": 2}, "ui": {"nav_shop": "Shop", "nav_about": "Über uns", "nav_contact": "Kontakt", "nav_faq": "FAQs", "nav_home": "Startseite", "menu": "Menü öffnen", "close": "Schließen", "skip": "Zum Inhalt springen", "search": "Suche", "search_placeholder": "Produkte suchen", "search_empty": "Keine Produkte gefunden.", "cart": "Warenkorb", "sort_featured": "Empfohlen", "sort_low": "Preis aufsteigend", "sort_high": "Preis absteigend", "results": "{count} Ergebnisse", "load_more": "Mehr laden", "size": "Größe", "quantity": "Menge", "add_to_cart": "In den Warenkorb", "buy_now": "Jetzt kaufen", "added": "Zum Warenkorb hinzugefügt", "details": "Details", "shipping": "Versand", "cart_title": "Ihr Warenkorb", "cart_empty": "Ihr Warenkorb ist leer.", "subtotal": "Zwischensumme", "checkout": "Bestellung per E-Mail senden", "remove": "Entfernen", "order_subject": "Neue Bestellung über die Website", "order_note": "Ihre Bestellung wird per E-Mail gesendet und von uns persönlich bestätigt; eine Online-Zahlung findet nicht statt.", "form_name": "Name", "form_email": "E-Mail", "form_topic": "Bitte wählen …", "form_message": "Ihre Nachricht", "form_submit": "Absenden", "form_required": "Bitte füllen Sie dieses Feld aus.", "form_invalid_email": "Bitte geben Sie eine gültige E-Mail-Adresse ein.", "form_success": "Vielen Dank. Ihre Nachricht ist bei uns angekommen.", "newsletter_placeholder": "name@email.de", "newsletter_submit": "Anmelden", "newsletter_success": "Vielen Dank, Sie sind eingetragen.", "footer_shop": "Shop", "footer_shop_all": "Alles ansehen", "footer_support": "Service", "footer_club": "Club beitreten", "updated": "Zuletzt aktualisiert: {date}", "rights": "Alle Rechte vorbehalten", "image_credit": "Bild: Pixabay", "rating_line": "{rating}/5 aus {count} Google-Bewertungen", "services": "Im Geschäft", "not_found_title": "404", "not_found_text": "Diese Seite ist uns leider davongelaufen.", "not_found_home": "Startseite"}, "business": "Schuh- u. Sport Handels GmbH K. Stumper", "email": "an-sol@t-online.de", "phone": "089 166808", "title": "Schuh- u. Sport Stumper – Sportartikel München"};
const PRODUCTS = [{"slug": "allround-laufschuh", "name": "Allround-Laufschuh", "price": 89.9, "category": "Schuhe", "category_slug": "schuhe", "image": "running shoe white background", "badge": ""}, {"slug": "hallenschuh-court", "name": "Hallenschuh Court", "price": 64.9, "category": "Schuhe", "category_slug": "schuhe", "image": "indoor sports shoe", "badge": ""}, {"slug": "wanderschuh-trail", "name": "Wanderschuh Trail", "price": 119.0, "category": "Schuhe", "category_slug": "schuhe", "image": "hiking boot white background", "badge": ""}, {"slug": "trainingsjacke-wind", "name": "Trainingsjacke Wind", "price": 59.9, "category": "Bekleidung", "category_slug": "bekleidung", "image": "sports jacket plain background", "badge": ""}, {"slug": "funktionsshirt-dry", "name": "Funktionsshirt Dry", "price": 29.9, "category": "Bekleidung", "category_slug": "bekleidung", "image": "sports shirt plain background", "badge": ""}, {"slug": "jogginghose-basic", "name": "Jogginghose Basic", "price": 44.9, "category": "Bekleidung", "category_slug": "bekleidung", "image": "jogging pants plain background", "badge": ""}, {"slug": "sportsocken-3er-pack", "name": "Sportsocken 3er-Pack", "price": 14.9, "category": "Zubehör", "category_slug": "zubehor", "image": "sports socks white background", "badge": ""}, {"slug": "trinkflasche-750-ml", "name": "Trinkflasche 750 ml", "price": 12.9, "category": "Zubehör", "category_slug": "zubehor", "image": "sports water bottle", "badge": ""}, {"slug": "sporttasche-team", "name": "Sporttasche Team", "price": 34.9, "category": "Zubehör", "category_slug": "zubehor", "image": "sports bag plain background", "badge": ""}];
const PIXABAY_KEY = "navegaid-images";
document.documentElement.classList.add("js");
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const ui = SITE.ui;
const BY_SLUG = Object.fromEntries(PRODUCTS.map((p) => [p.slug, p]));
const KEY = `sportstore:${SITE.business}`;
const PAGE_SIZE = 9;
function money(value) {
  const m = SITE.money;
  const n = Number(value) || 0;
  const [whole, cents] = Math.abs(n).toFixed(m.decimals).split(".");
  const num = (n < 0 ? "-" : "") + whole.replace(/\B(?=(\d{3})+(?!\d))/g, m.thousands) + (cents ? m.decimal + cents : "");
  if (m.after) return `${num} ${m.symbol}`;
  return /^[A-Za-z]/.test(m.symbol) ? `${m.symbol} ${num}` : `${m.symbol}${num}`;
}
const fill = (text, vars) => String(text || "").replace(/\{(\w+)\}/g, (_, k) => (k in vars ? vars[k] : `{${k}}`));
function load(name, fallback) {
  try { return JSON.parse(localStorage.getItem(`${KEY}:${name}`)) ?? fallback; } catch (e) { return fallback; }
}
function save(name, value) {
  try { localStorage.setItem(`${KEY}:${name}`, JSON.stringify(value)); } catch (e) {  }
}
let toastTimer;
function toast(text) {
  const t = $("[data-toast]");
  t.textContent = text;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, 2600);
}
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
  const top = page.dataset.page.split("/")[0];
  const nav = top === "product" ? "shop" : top;
  $$("[data-nav]").forEach((a) => a.classList.toggle("is-active", a.dataset.nav === nav));
  document.body.toggleAttribute("data-over-hero", !!page.querySelector(".hero"));
  const h1 = $("h1", page);
  document.title = top === "home" || !h1 ? baseTitle : `${h1.textContent.trim()} · ${SITE.business}`;
  closeAll();
  reveal(page);
  loadImages(page);
  if (anchor && anchor !== page) {
    window.scrollTo({ top: anchor.getBoundingClientRect().top + window.scrollY - 108, behavior: "auto" });
  } else {
    window.scrollTo({ top: 0, behavior: "auto" });
  }
  onScroll();
}
window.addEventListener("hashchange", route);
const header = $(".header");
function onScroll() {
  header.classList.toggle("is-solid", window.scrollY > 40 || burger.getAttribute("aria-expanded") === "true");
}
window.addEventListener("scroll", onScroll, { passive: true });
const burger = $(".nav__burger");
const mobileMenu = $("#mobile-menu");
burger.addEventListener("click", () => {
  const open = burger.getAttribute("aria-expanded") !== "true";
  burger.setAttribute("aria-expanded", String(open));
  mobileMenu.hidden = !open;
  onScroll();
});
const overlay = $("[data-overlay]");
function closeAll() {
  burger.setAttribute("aria-expanded", "false");
  mobileMenu.hidden = true;
  $$("[data-drawer]").forEach((d) => { d.hidden = true; });
  overlay.hidden = true;
}
function openDrawer(name) {
  closeAll();
  const d = $(`[data-drawer="${name}"]`);
  d.hidden = false;
  overlay.hidden = false;
  if (name === "cart") renderCart();
  if (name === "search") $("[data-search-input]").focus();
  loadImages(d);
}
$$("[data-open]").forEach((b) => b.addEventListener("click", () => openDrawer(b.dataset.open)));
document.addEventListener("click", (e) => {
  if (e.target.closest("[data-close]") || e.target === overlay) closeAll();
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeAll(); closePopup(); } });
document.addEventListener("click", (e) => {
  const head = e.target.closest(".acc__head");
  if (!head) return;
  const open = head.getAttribute("aria-expanded") !== "true";
  head.setAttribute("aria-expanded", String(open));
  head.nextElementSibling.hidden = !open;
});
const shopInits = [];
$$("[data-shop]").forEach((shop) => {
  const grid = $("[data-grid]", shop);
  const cards = $$("[data-card]", grid);
  const more = $("[data-more]", shop);
  let shown = PAGE_SIZE;
  const show = () => {
    $$("[data-card]", grid).forEach((c, i) => { c.hidden = i >= shown; });
    more.parentElement.hidden = shown >= cards.length;
    loadImages(grid);
    reveal(grid);
  };
  $$("[data-sort]", shop).forEach((b) => b.addEventListener("click", () => {
    $$("[data-sort]", shop).forEach((x) => {
      const on = x === b;
      x.setAttribute("aria-pressed", String(on));
      x.classList.toggle("pill--dark", on);
      x.classList.toggle("pill--light", !on);
    });
    const order = [...cards];
    if (b.dataset.sort === "low") order.sort((a, c) => a.dataset.price - c.dataset.price);
    if (b.dataset.sort === "high") order.sort((a, c) => c.dataset.price - a.dataset.price);
    order.forEach((c) => grid.appendChild(c));
    show();
  }));
  more.addEventListener("click", () => { shown += PAGE_SIZE; show(); });
  shopInits.push(show);
});
let cart = load("cart", []);
function setCart(next) {
  cart = next.filter((l) => BY_SLUG[l.slug] && l.qty > 0);
  save("cart", cart);
  $$("[data-cart-count]").forEach((c) => { const n = cart.reduce((s, l) => s + l.qty, 0); c.textContent = n; c.hidden = !n; });
}
function addToCart(slug, qty, size) {
  const next = cart.map((l) => ({ ...l }));
  const line = next.find((l) => l.slug === slug && l.size === size);
  if (line) line.qty = Math.min(99, line.qty + qty); else next.push({ slug, qty, size });
  setCart(next);
}
function renderCart() {
  const list = $("[data-cart-items]");
  list.innerHTML = "";
  let subtotal = 0;
  cart.forEach((l, i) => {
    const p = BY_SLUG[l.slug];
    subtotal += (Number(p.price) || 0) * l.qty;
    const li = document.createElement("li");
    li.className = "line";
    li.innerHTML = `<img class="line__img" alt="" data-pixabay="" data-orientation="vertical" width="80" height="100">
      <div><p class="line__name"></p><p class="line__meta"></p><div class="qty"><button type="button" data-d="-1" aria-label="−">−</button><input type="number" min="1" max="99" aria-label=""><button type="button" data-d="1" aria-label="+">+</button></div></div>
      <div class="line__right"><span class="line__total"></span><button type="button" class="round" data-remove aria-label=""><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2"/></svg></button></div>`;
    const img = $("img", li);
    img.dataset.pixabay = p.image || p.name;
    img.alt = p.name;
    $(".line__name", li).textContent = p.name;
    $(".line__meta", li).textContent = [p.category, l.size].filter(Boolean).join(" · ");
    const input = $("input", li);
    input.value = l.qty;
    input.setAttribute("aria-label", ui.quantity);
    $("[data-remove]", li).setAttribute("aria-label", ui.remove);
    $(".line__total", li).textContent = money((Number(p.price) || 0) * l.qty);
    const set = (q) => { const next = cart.map((x) => ({ ...x })); next[i].qty = Math.max(1, Math.min(99, q || 1)); setCart(next); renderCart(); };
    $$("[data-d]", li).forEach((b) => b.addEventListener("click", () => set(l.qty + Number(b.dataset.d))));
    input.addEventListener("change", () => set(Number(input.value)));
    $("[data-remove]", li).addEventListener("click", () => { setCart(cart.filter((_, k) => k !== i)); renderCart(); });
    list.appendChild(li);
  });
  $("[data-cart-empty]").hidden = cart.length > 0;
  $("[data-cart-subtotal]").textContent = money(subtotal);
  $("[data-checkout]").disabled = !cart.length;
  loadImages(list);
}
function checkout() {
  if (!cart.length) return;
  let total = 0;
  const lines = cart.map((l) => {
    const p = BY_SLUG[l.slug];
    const sum = (Number(p.price) || 0) * l.qty;
    total += sum;
    return `${l.qty} × ${p.name}${l.size ? ` (${l.size})` : ""} — ${money(sum)}`;
  });
  const body = `${lines.join("\n")}\n\n${ui.subtotal}: ${money(total)}\n\n${ui.form_name}:\n`;
  location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`${ui.order_subject} · ${SITE.business}`)}&body=${encodeURIComponent(body)}`;
}
$("[data-checkout]").addEventListener("click", checkout);
$$("form[data-buy]").forEach((form) => {
  const input = $('input[name="qty"]', form);
  $$("[data-qty]", form).forEach((b) => b.addEventListener("click", () => {
    input.value = Math.max(1, Math.min(99, (Number(input.value) || 1) + Number(b.dataset.qty)));
  }));
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const size = $('input[name="size"]:checked', form)?.value || "";
    addToCart(form.dataset.buy, Math.max(1, Number(input.value) || 1), size);
    if (e.submitter && e.submitter.dataset.action === "buy") { checkout(); return; }
    openDrawer("cart");
  });
});
$("[data-search-input]").addEventListener("input", (e) => {
  const q = e.target.value.trim().toLowerCase();
  const list = $("[data-search-results]");
  list.innerHTML = "";
  const hits = q ? PRODUCTS.filter((p) => `${p.name} ${p.category}`.toLowerCase().includes(q)).slice(0, 8) : [];
  hits.forEach((p) => {
    const li = document.createElement("li");
    li.innerHTML = `<a><img alt="" data-pixabay="" data-orientation="vertical" width="56" height="70"><span><span class="search__name"></span><br><span class="tag"></span> <span></span></span></a>`;
    $("a", li).href = `#product/${p.slug}`;
    $("img", li).dataset.pixabay = p.image || p.name;
    $("img", li).alt = p.name;
    $(".search__name", li).textContent = p.name;
    $(".tag", li).textContent = p.category;
    $("span > span:last-child", li).textContent = money(p.price);
    list.appendChild(li);
  });
  $("[data-search-empty]").hidden = !q || hits.length > 0;
  loadImages(list);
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
    const newsletter = form.dataset.form === "newsletter";
    const subject = `${newsletter ? ui.footer_club : ui.nav_contact} · ${SITE.business}`;
    const body = Object.entries(data).filter(([, v]) => String(v).trim()).map(([k, v]) => `${k}: ${v}`).join("\n");
    location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    msg.textContent = newsletter ? ui.newsletter_success : ui.form_success;
    form.reset();
    if (newsletter) { save("joined", true); setTimeout(closePopup, 1600); }
  });
});
const popup = $("[data-popup]");
function closePopup() {
  if (popup && !popup.hidden) { popup.hidden = true; save("popup", true); }
}
$("[data-close-popup]").addEventListener("click", closePopup);
popup.addEventListener("click", (e) => { if (e.target === popup) closePopup(); });
if (!load("popup", false) && !load("joined", false)) {
  setTimeout(() => { if ($$("[data-drawer]").every((d) => d.hidden)) { popup.hidden = false; loadImages(popup); } }, 8000);
}
function fitWord() {
  const el = $(".footer__word");
  el.style.fontSize = "";
  const max = parseFloat(getComputedStyle(el).fontSize);
  el.style.fontSize = "100px";
  const at100 = el.scrollWidth;
  el.style.fontSize = `${Math.min(max, Math.floor((el.clientWidth / at100) * 100 * 0.98))}px`;
}
window.addEventListener("resize", fitWord);
const io = "IntersectionObserver" in window && !reduced
  ? new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -6% 0px" })
  : null;
function reveal(root) {
  $$("[data-anim]", root).forEach((el) => (io ? io.observe(el) : el.classList.add("is-in")));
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
  if (root) $$("img[data-pixabay]", root).forEach((img) => { if (img.dataset.pixabay) resolve(img); });
}
setCart(cart);
shopInits.forEach((show) => show());
route();
loadImages($(".footer"));
fitWord();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitWord);

document.addEventListener("contextmenu", (e) => {
  if (!e.target.closest("input, textarea, select, [contenteditable]")) e.preventDefault();
});
