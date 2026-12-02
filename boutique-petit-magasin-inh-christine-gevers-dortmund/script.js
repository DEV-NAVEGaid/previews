const SITE = {"lang": "de-DE", "money": {"symbol": "€", "decimal": ",", "thousands": ".", "after": true, "decimals": 2}, "ui": {"nav_home": "Start", "nav_shop": "Kollektion", "nav_journal": "Journal", "nav_about": "Über uns", "nav_contact": "Kontakt", "all": "Alle", "view_more": "Mehr ansehen", "shop_now": "Anfragen", "read_more": "Weiterlesen", "menu": "Menü öffnen", "close": "Schließen", "skip": "Zum Inhalt springen", "search": "Suche", "search_placeholder": "Suchen ...", "search_empty": "Nichts gefunden. Versuchen Sie einen anderen Begriff.", "cart": "Warenkorb", "previous": "Zurück", "next": "Weiter", "new": "Neu", "add_to_cart": "In den Warenkorb", "buy_now": "Jetzt kaufen", "size_guide": "Größentabelle", "in_stock": "{count} verfügbar", "select_color": "Farbe wählen", "select_size": "Größe wählen", "quantity": "Menge", "items_in_cart": "{count} Artikel im Warenkorb", "subtotal": "Zwischensumme", "checkout": "Bestellung senden", "clear_cart": "Warenkorb leeren", "cart_empty": "Ihr Warenkorb ist leer.", "remove": "Entfernen", "order_subject": "Anfrage an Petit Magasin", "order_note": "Ihre Bestellung wird per E-Mail gesendet und persönlich bestätigt; eine Online-Zahlung gibt es nicht.", "filter": "Filter", "type": "Art", "size": "Größe", "color": "Farbe", "price": "Preis", "price_under": "Unter {price}", "price_over": "{price} und mehr", "sort_relevance": "Relevanz", "sort_az": "A–Z", "sort_za": "Z–A", "sort_low": "Preis (aufsteigend)", "sort_high": "Preis (absteigend)", "home": "Start", "product": "Stück", "date": "Datum", "form_name": "Name", "form_email": "E-Mail", "form_phone": "Telefon", "form_message": "Nachricht", "form_name_placeholder": "Ihr vollständiger Name", "form_email_placeholder": "ihre@email.de", "form_phone_placeholder": "Ihre Telefonnummer", "form_message_placeholder": "Wie können wir Ihnen helfen?", "form_submit": "Absenden", "form_required": "Bitte füllen Sie dieses Feld aus.", "form_invalid_email": "Bitte geben Sie eine gültige E-Mail-Adresse ein.", "form_success": "Vielen Dank. Ihre Nachricht ist bei uns angekommen, wir melden uns bald bei Ihnen.", "contact_email": "E-Mail", "contact_phone": "Telefon", "contact_location": "Adresse", "contact_hours": "Öffnungszeiten", "newsletter_placeholder": "Ihre E-Mail-Adresse", "newsletter_submit": "Anmelden", "newsletter_success": "Vielen Dank, Sie sind angemeldet.", "footer_pages": "Seiten", "footer_collections": "Kollektionen", "footer_legal": "Rechtliches", "footer_socials": "Soziales", "footer_newsletter": "Newsletter abonnieren", "footer_newsletter_text": "Gelegentliche Post über neue Stücke und Neuigkeiten aus der Boutique.", "payments": "Zahlung gesichert durch", "rights": "Alle Rechte vorbehalten", "lookbook": "Zu diesem Stück beraten lassen", "image_credit": "Bild: Pixabay", "not_found_title": "Diese Seite ist nicht zu finden.", "not_found_text": "Der Link ist nicht mehr aktuell. Kehren Sie gern zur Startseite zurück.", "not_found_button": "Zur Startseite"}, "business": "Boutique Petit Magasin Inh. Christine Gevers", "email": "christine.gevers@web.de", "phone": "0173 7491628", "title": "Petit Magasin – Damenmode in Dortmund"};
const PRODUCTS = [{"slug": "bluse-seidenmix", "name": "Bluse Seidenmix", "price": 0, "category": "Blusen", "category_slug": "blusen", "image": "woman silk blouse", "badge": "New"}, {"slug": "strickjacke-merino", "name": "Strickjacke Merino", "price": 0, "category": "Strick", "category_slug": "strick", "image": "woman merino cardigan", "badge": "New"}, {"slug": "leinenhose-weit", "name": "Leinenhose Weit", "price": 0, "category": "Hosen", "category_slug": "hosen", "image": "woman linen trousers", "badge": ""}, {"slug": "midikleid-blumen", "name": "Midikleid Blumen", "price": 0, "category": "Kleider", "category_slug": "kleider", "image": "woman floral midi dress", "badge": "New"}, {"slug": "wollmantel-klassisch", "name": "Wollmantel Klassisch", "price": 0, "category": "Mäntel", "category_slug": "mantel", "image": "woman wool coat", "badge": ""}, {"slug": "jeans-gerades-bein", "name": "Jeans Gerades Bein", "price": 0, "category": "Hosen", "category_slug": "hosen", "image": "woman straight jeans", "badge": ""}, {"slug": "strickpullover-rollkragen", "name": "Strickpullover Rollkragen", "price": 0, "category": "Strick", "category_slug": "strick", "image": "woman turtleneck sweater", "badge": ""}, {"slug": "blazer-fein-gestreift", "name": "Blazer Fein Gestreift", "price": 0, "category": "Jacken", "category_slug": "jacken", "image": "woman striped blazer", "badge": ""}, {"slug": "rock-plissee", "name": "Rock Plissee", "price": 0, "category": "Röcke", "category_slug": "rocke", "image": "woman pleated skirt", "badge": ""}, {"slug": "seidenschal-gemustert", "name": "Seidenschal Gemustert", "price": 0, "category": "Accessoires", "category_slug": "accessoires", "image": "woman silk scarf", "badge": ""}, {"slug": "lederhandtasche-klein", "name": "Lederhandtasche Klein", "price": 0, "category": "Accessoires", "category_slug": "accessoires", "image": "woman leather handbag", "badge": "New"}, {"slug": "daunenjacke-leicht", "name": "Daunenjacke Leicht", "price": 0, "category": "Jacken", "category_slug": "jacken", "image": "woman light puffer jacket", "badge": ""}];
const PIXABAY_KEY = "navegaid-images";
document.documentElement.classList.add("js");
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const ui = SITE.ui;
const STORE = document.body.dataset.mode === "store";
const BY_SLUG = Object.fromEntries(PRODUCTS.map((p) => [p.slug, p]));
const KEY = `fashionstore:${SITE.business}`;
function money(value) {
  const m = SITE.money;
  const n = Number(value) || 0;
  const [whole, cents] = Math.abs(n).toFixed(m.decimals).split(".");
  const num = (n < 0 ? "-" : "") + whole.replace(/\B(?=(\d{3})+(?!\d))/g, m.thousands) + (cents ? m.decimal + cents : "");
  if (m.after) return `${num} ${m.symbol}`;
  return /^[A-Za-z]/.test(m.symbol) ? `${m.symbol} ${num}` : `${m.symbol}${num}`;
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
  const nav = { collection: "shop", product: "shop", policy: "" }[top] ?? top;
  $$("[data-nav]").forEach((a) => a.classList.toggle("is-active", a.dataset.nav === nav));
  const hasHero = !!page.querySelector(":scope > .hero, :scope > .phero");
  document.body.toggleAttribute("data-light-nav", !hasHero);
  const h1 = $("h1", page);
  document.title = top === "home" || !h1 ? baseTitle : `${h1.textContent.trim()} · ${SITE.business}`;
  closeAll();
  const shared = $("[data-shared]");
  shared.hidden = top === "policy" || top === "404";
  reveal(page);
  loadImages(page);
  if (!shared.hidden) { reveal(shared); loadImages(shared); }
  if (anchor && anchor !== page) {
    window.scrollTo({ top: anchor.getBoundingClientRect().top + window.scrollY - 90, behavior: "auto" });
  } else {
    window.scrollTo({ top: 0, behavior: "auto" });
  }
  onScroll();
}
window.addEventListener("hashchange", route);
const navEl = $(".nav");
function onScroll() {
  navEl.classList.toggle("is-solid", window.scrollY > 40);
  lightStatement();
}
window.addEventListener("scroll", onScroll, { passive: true });
const burger = $(".nav__burger");
const mobileMenu = $("#mobile-menu");
burger.addEventListener("click", () => {
  const open = burger.getAttribute("aria-expanded") !== "true";
  burger.setAttribute("aria-expanded", String(open));
  mobileMenu.hidden = !open;
  navEl.classList.toggle("is-solid", open || window.scrollY > 40);
});
const overlay = $("[data-overlay]");
function closeAll() {
  burger.setAttribute("aria-expanded", "false");
  mobileMenu.hidden = true;
  $$("[data-drawer]").forEach((d) => { d.hidden = true; });
  if (overlay) overlay.hidden = true;
}
function openDrawer(name) {
  closeAll();
  const d = $(`[data-drawer="${name}"]`);
  if (!d) return;
  d.hidden = false;
  if (overlay) overlay.hidden = false;
  if (name === "cart") renderCart();
  if (name === "search") $("[data-search-input]")?.focus();
  loadImages(d);
}
$$("[data-open]").forEach((b) => b.addEventListener("click", () => openDrawer(b.dataset.open)));
document.addEventListener("click", (e) => {
  if (e.target.closest("[data-close]") || e.target === overlay) closeAll();
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeAll(); closePopup(); } });
$$("[data-split]").forEach((el) => {
  const text = el.textContent;
  el.setAttribute("aria-label", text);
  el.textContent = "";
  Array.from(text).forEach((ch, i) => {
    const s = document.createElement("span");
    s.className = "split-char";
    s.setAttribute("aria-hidden", "true");
    s.textContent = ch === " " ? " " : ch;
    s.style.transitionDelay = `${0.2 + i * 0.03}s`;
    el.appendChild(s);
  });
});
$$("[data-slider]").forEach((slider) => {
  const slides = $$(".hero__slide", slider);
  const bars = $$(".hero__bars span", slider);
  let i = 0;
  const show = (n) => {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle("is-active", k === i));
    bars.forEach((b, k) => b.classList.toggle("is-active", k === i));
    loadImages(slides[i]);
  };
  bars.forEach((b, k) => b.addEventListener("click", () => show(k)));
  if (!reduced) setInterval(() => { if (!document.hidden) show(i + 1); }, 6000);
});
document.addEventListener("click", (e) => {
  const prev = e.target.closest("[data-rail-prev]");
  const next = e.target.closest("[data-rail-next]");
  const btn = prev || next;
  if (!btn) return;
  const track = $(`#${CSS.escape(btn.dataset.railPrev || btn.dataset.railNext)} [data-rail-track]`);
  if (track) track.scrollBy({ left: (next ? 1 : -1) * track.clientWidth * 0.75, behavior: reduced ? "auto" : "smooth" });
});
$$("[data-tabs]").forEach((tabs) => {
  const rail = $(`#${CSS.escape(tabs.dataset.tabs)}`);
  tabs.addEventListener("click", (e) => {
    const tab = e.target.closest("[role=tab]");
    if (!tab) return;
    $$("[role=tab]", tabs).forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
    $$("[data-card]", rail).forEach((c) => { c.hidden = tab.dataset.tab !== "all" && c.dataset.category !== tab.dataset.tab; });
    $("[data-rail-track]", rail).scrollTo({ left: 0 });
    loadImages(rail);
  });
});
$$("[data-journal-tabs]").forEach((tabs) => {
  const grid = tabs.parentElement;
  tabs.addEventListener("click", (e) => {
    const tab = e.target.closest("[role=tab]");
    if (!tab) return;
    $$("[role=tab]", tabs).forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
    $$(".jcard", grid).forEach((c) => { c.hidden = tab.dataset.tab !== "all" && c.dataset.category !== tab.dataset.tab; });
  });
});
document.addEventListener("click", (e) => {
  const head = e.target.closest(".acc__head");
  if (!head) return;
  const open = head.getAttribute("aria-expanded") !== "true";
  head.setAttribute("aria-expanded", String(open));
  head.nextElementSibling.hidden = !open;
});
$$("[data-shop]").forEach((shop) => {
  const grid = $("[data-grid]", shop);
  if (!grid) return;
  const cards = $$("[data-card]", grid);
  const apply = () => {
    const q = ($("[data-shop-search]", shop)?.value || "").trim().toLowerCase();
    const checked = (name) => $$(`input[name="${name}"]:checked`, shop).map((i) => i.value.toLowerCase());
    const cats = checked("category");
    const sizes = checked("size");
    const colors = checked("color");
    const range = ($('input[type="radio"]:checked', shop)?.value || "").split("-").map(Number);
    cards.forEach((c) => {
      const price = Number(c.dataset.price);
      const ok = (!q || c.dataset.name.includes(q))
        && (!cats.length || cats.includes(c.dataset.category))
        && (!sizes.length || c.dataset.sizes.toLowerCase().split("|").some((s) => sizes.includes(s)))
        && (!colors.length || c.dataset.colors.split("|").some((s) => colors.includes(s)))
        && (range.length < 2 || (price >= range[0] && price < range[1]));
      c.hidden = !ok;
    });
    const sort = $("[data-sort]", shop).value;
    const order = [...cards];
    if (sort === "az") order.sort((a, b) => a.dataset.name.localeCompare(b.dataset.name, SITE.lang));
    if (sort === "za") order.sort((a, b) => b.dataset.name.localeCompare(a.dataset.name, SITE.lang));
    if (sort === "low") order.sort((a, b) => a.dataset.price - b.dataset.price);
    if (sort === "high") order.sort((a, b) => b.dataset.price - a.dataset.price);
    order.forEach((c) => grid.appendChild(c));
    $$("[data-count-for]", shop).forEach((s) => {
      const name = s.dataset.countFor;
      s.textContent = `(${name === "price" ? $$('input[type="radio"]:checked', shop).length : checked(name).length})`;
    });
  };
  shop.addEventListener("input", apply);
  shop.addEventListener("change", apply);
});
let cart = load("cart", []);
function setCart(next) {
  cart = next.filter((l) => BY_SLUG[l.slug] && l.qty > 0);
  save("cart", cart);
  $$("[data-cart-count]").forEach((c) => { c.textContent = cart.reduce((s, l) => s + l.qty, 0); });
}
function addToCart(slug, qty, color, size) {
  const next = cart.map((l) => ({ ...l }));
  const line = next.find((l) => l.slug === slug && l.color === color && l.size === size);
  if (line) line.qty = Math.min(99, line.qty + qty); else next.push({ slug, qty, color, size });
  setCart(next);
}
function renderCart() {
  const list = $("[data-cart-items]");
  if (!list) return;
  list.innerHTML = "";
  let subtotal = 0;
  cart.forEach((l, i) => {
    const p = BY_SLUG[l.slug];
    subtotal += (Number(p.price) || 0) * l.qty;
    const li = document.createElement("li");
    li.className = "line";
    li.innerHTML = `<img class="line__img" alt="" data-pixabay="" data-orientation="vertical" width="96" height="120">
      <div><p class="line__name"></p><p class="line__meta"></p><div class="qty"><button type="button" data-d="-1" aria-label="−">−</button><input type="number" min="1" max="99" aria-label=""><button type="button" data-d="1" aria-label="+">+</button></div></div>
      <div class="line__right"><span class="line__total"></span><button type="button" class="drawer__close" data-remove aria-label=""><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="1.6"/></svg></button></div>`;
    const img = $("img", li);
    img.dataset.pixabay = p.image || p.name;
    img.alt = p.name;
    $(".line__name", li).textContent = p.name;
    $(".line__meta", li).textContent = [l.color, l.size].filter(Boolean).join(" · ");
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
  const count = cart.reduce((s, l) => s + l.qty, 0);
  const title = $("[data-cart-title]");
  title.textContent = fill(title.dataset.template, { count });
  $("[data-cart-empty]").hidden = cart.length > 0;
  $("[data-cart-subtotal]").textContent = money(subtotal);
  $("[data-checkout]").disabled = !cart.length;
  loadImages(list);
}
if (STORE) {
  $("[data-clear]")?.addEventListener("click", () => { setCart([]); renderCart(); });
  $("[data-checkout]")?.addEventListener("click", () => {
    if (!cart.length) return;
    let total = 0;
    const lines = cart.map((l) => {
      const p = BY_SLUG[l.slug];
      const sum = (Number(p.price) || 0) * l.qty;
      total += sum;
      return `${l.qty} × ${p.name}${l.color || l.size ? ` (${[l.color, l.size].filter(Boolean).join(", ")})` : ""} — ${money(sum)}`;
    });
    const body = `${lines.join("\n")}\n\n${ui.subtotal}: ${money(total)}\n\n${ui.form_name}:\n${ui.form_phone}:\n`;
    location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`${ui.order_subject} · ${SITE.business}`)}&body=${encodeURIComponent(body)}`;
  });
  $$("form[data-buy]").forEach((form) => {
    const input = $('input[name="qty"]', form);
    $$("[data-qty]", form).forEach((b) => b.addEventListener("click", () => {
      input.value = Math.max(1, Math.min(99, (Number(input.value) || 1) + Number(b.dataset.qty)));
    }));
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const color = $('input[name="color"]:checked', form)?.value || "";
      const size = $('input[name="size"]:checked', form)?.value || "";
      addToCart(form.dataset.buy, Math.max(1, Number(input.value) || 1), color, size);
      openDrawer("cart");
    });
  });
}
$$("[data-gallery]").forEach((g) => {
  const slides = $$(".pdp__slide", g);
  const thumbs = $$("[data-thumb]", g);
  let i = 0;
  const show = (n) => {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle("is-active", k === i));
    thumbs.forEach((t, k) => t.classList.toggle("is-active", k === i));
  };
  thumbs.forEach((t) => t.addEventListener("click", () => show(Number(t.dataset.thumb))));
  $("[data-gallery-prev]", g)?.addEventListener("click", () => show(i - 1));
  $("[data-gallery-next]", g)?.addEventListener("click", () => show(i + 1));
});
$("[data-search-input]")?.addEventListener("input", (e) => {
  const q = e.target.value.trim().toLowerCase();
  const list = $("[data-search-results]");
  list.innerHTML = "";
  const hits = q ? PRODUCTS.filter((p) => `${p.name} ${p.category}`.toLowerCase().includes(q)).slice(0, 8) : [];
  hits.forEach((p) => {
    const li = document.createElement("li");
    li.innerHTML = `<a><img alt="" data-pixabay="" data-orientation="vertical" width="56" height="64"><span><span class="search__name"></span><br><span class="muted"></span></span></a>`;
    $("a", li).href = `#product/${p.slug}`;
    $("img", li).dataset.pixabay = p.image || p.name;
    $(".search__name", li).textContent = p.name;
    $(".muted", li).textContent = money(p.price);
    list.appendChild(li);
  });
  $("[data-search-empty]").hidden = !q || hits.length > 0;
  loadImages(list);
});
const statement = $("[data-statement]");
if (statement) {
  const words = statement.textContent.trim().split(/\s+/);
  statement.setAttribute("aria-label", statement.textContent.trim());
  statement.innerHTML = words.map((w) => `<span class="word" aria-hidden="true">${w.replace(/[&<>"]/g, (ch) => `&#${ch.charCodeAt(0)};`)}</span>`).join(" ");
}
function lightStatement() {
  if (!statement || statement.closest(".page").hidden) return;
  const r = statement.getBoundingClientRect();
  const progress = reduced ? 1 : Math.min(1, Math.max(0, (window.innerHeight * 0.85 - r.top) / (r.height + window.innerHeight * 0.3)));
  const spans = $$(".word", statement);
  const lit = Math.round(progress * spans.length);
  spans.forEach((s, k) => s.classList.toggle("is-lit", k < lit));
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
    const data = Object.fromEntries(new FormData(form));
    const newsletter = form.dataset.form === "newsletter";
    const subject = `${newsletter ? ui.newsletter_submit : ui.nav_contact} · ${SITE.business}`;
    const body = Object.entries(data).filter(([, v]) => String(v).trim()).map(([k, v]) => `${k}: ${v}`).join("\n");
    location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    msg.textContent = newsletter ? ui.newsletter_success : ui.form_success;
    form.reset();
    if (newsletter) save("subscribed", true);
  });
});
const popup = $("[data-popup]");
function closePopup() {
  if (popup && !popup.hidden) { popup.hidden = true; save("popup", true); }
}
$("[data-close-popup]")?.addEventListener("click", closePopup);
popup?.addEventListener("click", (e) => { if (e.target === popup) closePopup(); });
if (popup && !load("popup", false) && !load("subscribed", false)) {
  setTimeout(() => { if ($$("[data-drawer]").every((d) => d.hidden)) { popup.hidden = false; loadImages(popup); } }, 8000);
}
function fitLogo() {
  const el = $(".footer__logo");
  if (!el) return;
  el.style.fontSize = "";
  const max = parseFloat(getComputedStyle(el).fontSize);
  el.style.fontSize = "100px";
  const at100 = el.scrollWidth;
  el.style.fontSize = `${Math.min(max, Math.floor((el.clientWidth / at100) * 100 * 0.98))}px`;
}
window.addEventListener("resize", fitLogo);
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
route();
loadImages($(".footer"));
fitLogo();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitLogo);

document.addEventListener("contextmenu", (e) => {
  if (!e.target.closest("input, textarea, select, [contenteditable]")) e.preventDefault();
});
