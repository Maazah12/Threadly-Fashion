/* ========= PRODUCTS =========
   Real photos lagane ke liye: product mein  img:"images/vest.jpg"  add karein.
   Agar img nahi hai to neeche wali SVG illustration dikhti hai. */
const PRODUCTS = [
  { id: 0, name: "Maroon Utility Vest",     cat: "men",   type: "vest",  color: "#7A1F1F", price: 8900 },
  { id: 1, name: "Essential White Tee",     cat: "men",   type: "shirt", color: "#F4F4F4", price: 1800 },
  { id: 2, name: "Dark Blue Relaxed Denim", cat: "men",   type: "pants", color: "#1F2F5A", price: 4800 },
  { id: 3, name: "Crimson Ridge Overshirt", cat: "men",   type: "shirt", color: "#8B1E1E", price: 6500 },
  { id: 4, name: "Alpine Ridge Shell",      cat: "men",   type: "shirt", color: "#2F4A2A", price: 9800 },
  { id: 5, name: "Casual Retro Pants",      cat: "men",   type: "pants", color: "#C9B48A", price: 4200 },
  { id: 6, name: "Outdoor Agile Hat",       cat: "men",   type: "hat",   color: "#4A5A2A", price: 1500 },
  { id: 7, name: "Sunny Wrap Dress",        cat: "women", type: "dress", color: "#E9B949", price: 6800 },
  { id: 8, name: "Rose Midi Dress",         cat: "women", type: "dress", color: "#D9778F", price: 7400 },
  { id: 9, name: "Linen Shirt",             cat: "women", type: "shirt", color: "#E8DCC8", price: 3900 },
  { id: 10, name: "Mini Denim Jacket",      cat: "kids",  type: "shirt", color: "#3A5A8A", price: 3400 },
  { id: 11, name: "Play Shorts",            cat: "kids",  type: "pants", color: "#E5322D", price: 1600 },
  { id: 12, name: "Kids Cap",               cat: "kids",  type: "hat",   color: "#2F6FED", price: 1200 }
];

/* Photos: product id -> file in images/ (naye products ki photo yahan add karte jayein) */
const IMGS = { 0: "vest", 1: "white-tee", 2: "denim", 3: "overshirt", 4: "shell", 5: "retro-pants", 6: "hat",
               7: "sunny-dress", 8: "rose-dress", 9: "linen-shirt", 10: "kids-jacket", 11: "kids-shorts", 12: "kids-cap" };
PRODUCTS.forEach((p) => { if (IMGS[p.id]) p.img = "images/" + IMGS[p.id] + ".jpg"; });

const SLIDES = [
  { title: "A utility-inspired outfit for urban movement.", text: "Layered with structure, grounded with clean denim and minimal essentials.", main: 0, items: [0, 1, 2] },
  { title: "Light layers for warm city days.",              text: "Soft dresses and breathable shirts for everyday ease.",                     main: 7, items: [7, 9, 8] },
  { title: "Playtime sets made for small adventurers.",     text: "Tough, comfy pieces that keep up with kids all day.",                       main: 10, items: [10, 11, 12] }
];

const SHAPES = {
  shirt: "M30 14 L42 10 Q50 18 58 10 L70 14 L92 34 L82 46 L72 38 L72 90 L28 90 L28 38 L18 46 L8 34 Z",
  vest:  "M30 12 L42 8 L50 30 L58 8 L70 12 L76 90 L24 90 Z",
  pants: "M30 8 H70 L76 92 H54 L50 36 L46 92 H24 Z",
  dress: "M38 8 H62 L58 34 L80 92 H20 L42 34 Z",
  hat:   "M22 58 Q22 22 50 22 Q78 22 78 58 Z M66 58 H94 Q94 68 80 68 H22 Z"
};

/* ========= HELPERS ========= */
const $ = (id) => document.getElementById(id);
const money = (n) => "Rs " + n.toLocaleString("en-US");
const garment = (type, color) =>
  `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${SHAPES[type]}" fill="${color}" stroke="rgba(0,0,0,.25)" stroke-width="1.2" stroke-linejoin="round"/></svg>`;
const art = (p, color) => p.img ? `<img src="${p.img}" alt="${p.name}" class="pimg">` : garment(p.type, color || p.color);
const catName = { men: "Men", women: "Women", kids: "Kids" };

let store = { users: [], session: null };
function load(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return store[key] ?? fallback; }
}
function save(key, value) {
  store[key] = value;
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
}
function show(id) {
  ["auth", "welcome", "shop"].forEach((s) => $(s).classList.toggle("hide", s !== id));
  window.scrollTo(0, 0);
}
let toastTimer;
function toast(msg) {
  const t = $("toast"); t.textContent = msg; t.classList.remove("hide");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.add("hide"), 1600);
}

/* ========= AUTH ========= */
let mode = "in";
function setMode(m) {
  mode = m;
  $("tIn").classList.toggle("on", m === "in");
  $("tUp").classList.toggle("on", m === "up");
  $("nameRow").classList.toggle("hide", m === "in");
  $("go").textContent = m === "in" ? "Login" : "Create account";
  $("aTitle").textContent = m === "in" ? "Login" : "Sign up";
  $("aSub").textContent = m === "in" ? "Welcome back, please login to your account" : "Create your account to start shopping";
  $("err").textContent = "";
}
$("tIn").onclick = () => setMode("in");
$("tUp").onclick = () => setMode("up");

$("authForm").onsubmit = (e) => {
  e.preventDefault();
  const email = $("em").value.trim().toLowerCase(), pw = $("pw").value, name = $("nm").value.trim(), err = $("err");
  if (!/^\S+@\S+\.\S+$/.test(email)) return (err.textContent = "Enter a valid email address.");
  if (pw.length < 6) return (err.textContent = "Password must be at least 6 characters.");
  const users = load("users", []);
  if (mode === "up") {
    if (!name) return (err.textContent = "Enter your full name.");
    if (users.some((u) => u.email === email)) return (err.textContent = "This email is already registered. Sign in instead.");
    users.push({ name, email, pw }); save("users", users); save("session", email);
    goWelcome({ name });
  } else {
    const user = users.find((u) => u.email === email && u.pw === pw);
    if (!user) return (err.textContent = "Email or password is incorrect. New here? Choose Sign up.");
    save("session", email); goWelcome(user);
  }
};
function goWelcome(user) {
  if (!$("rm").checked) { try { localStorage.removeItem("session"); } catch (e) {} }
  const first = user.name.split(" ")[0];
  $("wTitle").textContent = "Welcome, " + first + "!";
  $("hi").textContent = "Hi, " + first;
  show("welcome");
}
$("enter").onclick = () => show("shop");
$("out").onclick = () => { save("session", null); closeLayers(); $("authForm").reset(); setMode("in"); show("auth"); };

/* ========= STORE ========= */
let bag = load("bag", []), wish = load("wish", []), filter = "all", query = "", slide = 0, dSize = "L", dColor = 2;
const CHIPS = [["all", "All"], ["men", "Men"], ["women", "Women"], ["kids", "Kids"], ["shirt", "Shirts"], ["pants", "Pants"], ["hat", "Hats"], ["dress", "Dresses"], ["wish", "♥ Saved"]];

const DESC = {
  shirt: "Soft, breathable fabric with a clean cut. Easy to layer or wear on its own.",
  vest:  "Multi-pocket utility vest with a structured fit for everyday city use.",
  pants: "Comfortable straight fit with a durable fabric that holds its shape.",
  dress: "Light, flowing dress that stays comfortable from morning to evening.",
  hat:   "Adjustable cap with a curved brim. Lightweight and easy to style."
};
function card(p) {
  const sizes = p.cat === "kids" ? ["4Y", "6Y", "8Y", "10Y"] : ["S", "M", "L", "XL"];
  return `<article class="card" tabindex="0" aria-label="${p.name}, ${money(p.price)}">
    <button class="heart ${wish.includes(p.id) ? "on" : ""}" data-wish="${p.id}" type="button" aria-label="Save ${p.name}">♥</button>
    <div class="ph">${art(p)}</div>
    <div class="rate">${money(p.price)}</div>
    <div class="more"><div class="more-in">
      <div class="mh"><h3>${p.name}</h3><b>${money(p.price)}</b></div>
      <span class="cat">${catName[p.cat]} · ${p.type}</span>
      <div class="msizes">${sizes.map((z, i) => `<button class="msize ${i === 1 ? "on" : ""}" type="button">${z}</button>`).join("")}</div>
      <div class="mact"><button class="btn dark" data-add="${p.id}" type="button">Add to cart +</button><button class="btn" data-view="${p.id}" type="button">Details</button></div>
    </div></div></article>`;
}

function renderChips() {
  $("chips").innerHTML = CHIPS.map(([k, l]) => `<button class="chip ${filter === k ? "on" : ""}" data-f="${k}" type="button">${l}</button>`).join("");
}
function renderGrid() {
  const list = PRODUCTS.filter((p) =>
    (filter === "all" || p.cat === filter || p.type === filter || (filter === "wish" && wish.includes(p.id))) &&
    p.name.toLowerCase().includes(query.toLowerCase()));
  const label = CHIPS.find((c) => c[0] === filter)[1];
  $("gridTitle").textContent = filter === "all" ? "All products" : label;
  $("grid").innerHTML = list.length ? list.map(card).join("") : `<p class="empty">No products found. Try another search or category.</p>`;
}
function renderHero() {
  const picks = [["men", 3, "Explore Men"], ["women", 8, "Explore Women"], ["kids", 10, "Explore Kids"]];
  $("heroCards").innerHTML = picks.map(([cat, id, label]) => {
    const p = PRODUCTS[id];
    return `<button class="hcard" data-cat="${cat}" type="button"><img class="himg" src="images/hero-${cat}.jpg" alt="${label}">
      <div class="lbl"><span>NEW COLLECTION</span><b>${label} +</b></div></button>`;
  }).join("");
}
function renderSlide() {
  const s = SLIDES[slide], main = PRODUCTS[s.main];
  $("scTitle").textContent = s.title.toUpperCase();
  $("scText").textContent = s.text;
  $("scArt").innerHTML = art(main);
  $("scPrice").textContent = money(main.price);
  $("scBuy").dataset.add = main.id;
  $("scSizes").innerHTML = ["S", "M", "L", "XL"].map((z) => `<button class="size ${z === "M" ? "on" : ""}" type="button">${z}</button>`).join("");
  $("scItems").innerHTML = s.items.map((i) => card(PRODUCTS[i])).join("");
}
function renderDetail() {
  const p = PRODUCTS[3], colors = ["#E8602C", "#4C9A52", "#7A1F1F", "#2F5FE0"];
  const hues = [30, 135, 0, 235]; // photo maroon hai, baaki rang hue-rotate se
  $("dArt").innerHTML = p.img
    ? `<img src="${p.img}" alt="${p.name}" class="pimg" style="filter:hue-rotate(${hues[dColor]}deg)">`
    : art(p, colors[dColor]);
  $("dSizes").innerHTML = ["S", "M", "L", "XL"].map((z) => `<button class="size ${z === dSize ? "on" : ""}" data-size="${z}" type="button">${z}</button>`).join("");
  $("dColors").innerHTML = colors.map((c, i) => `<button class="col ${i === dColor ? "on" : ""}" data-color="${i}" style="background:${c}" aria-label="Color ${i + 1}" type="button"></button>`).join("");
  $("dBuy").dataset.add = p.id;
}

/* ========= EVENTS ========= */
document.addEventListener("click", (e) => {
  const t = e.target;
  const f = t.closest("[data-f]");
  if (f) { filter = f.dataset.f; renderChips(); renderGrid(); $("gridTitle").scrollIntoView({ behavior: "smooth" }); return; }
  const c = t.closest("[data-cat]");
  if (c) { filter = c.dataset.cat; renderChips(); renderGrid(); $("gridTitle").scrollIntoView({ behavior: "smooth" }); return; }
  const a = t.closest("[data-add]");
  if (a) {
    const box = a.closest(".card, #pm"), sel = box && box.querySelector(".msize.on");
    addToCart(+a.dataset.add, sel ? sel.textContent : (a.id === "dBuy" ? dSize : "M"));
    return;
  }
  const ms = t.closest(".msize");
  if (ms) { ms.parentNode.querySelectorAll(".msize").forEach((b) => b.classList.remove("on")); ms.classList.add("on"); return; }
  const z = t.closest("[data-size]");
  if (z) { dSize = z.dataset.size; renderDetail(); return; }
  const k = t.closest("[data-color]");
  if (k) { dColor = +k.dataset.color; renderDetail(); return; }
  if (t.closest("#scSizes .size")) {
    document.querySelectorAll("#scSizes .size").forEach((b) => b.classList.remove("on")); t.classList.add("on");
  }
  // click / tap on a product card: open or close its details
  const cd = t.closest(".card");
  document.querySelectorAll(".card.open").forEach((x) => { if (x !== cd) x.classList.remove("open"); });
  if (cd && !t.closest(".more, .heart")) cd.classList.toggle("open");
});
$("prev").onclick = () => { slide = (slide + SLIDES.length - 1) % SLIDES.length; renderSlide(); };
$("next").onclick = () => { slide = (slide + 1) % SLIDES.length; renderSlide(); };
$("search").oninput = (e) => { query = e.target.value; renderGrid(); };

/* ========= START ========= */
renderChips(); renderHero(); renderSlide(); renderGrid(); renderDetail();
$("like").innerHTML = [1, 2, 9, 4, 5, 12].map((i) => card(PRODUCTS[i])).join("");

const email = load("session", null);
if (email) {
  const user = load("users", []).find((u) => u.email === email);
  if (user) goWelcome(user);
}

/* ===== cart, wishlist, product details, checkout ===== */
const SHIP_FREE = 5000, SHIP_FEE = 250;
const sizesOf = (p) => (p.cat === "kids" ? ["4Y", "6Y", "8Y", "10Y"] : ["S", "M", "L", "XL"]);
const totals = () => {
  const sub = bag.reduce((s, x) => s + PRODUCTS[x.id].price * x.qty, 0);
  const ship = !sub || sub >= SHIP_FREE ? 0 : SHIP_FEE;
  return { sub, ship, total: sub + ship };
};
function saveBag() { save("bag", bag); updateCartUI(); }
function addToCart(id, size) {
  const it = bag.find((x) => x.id === id && x.size === size);
  if (it) it.qty++; else bag.push({ id, size, qty: 1 });
  saveBag(); toast(PRODUCTS[id].name + " (" + size + ") added to cart");
}
function updateCartUI() {
  const t = totals();
  $("cart").textContent = "Cart " + bag.reduce((n, x) => n + x.qty, 0);
  $("dItems").innerHTML = bag.length ? bag.map((x, i) => {
    const p = PRODUCTS[x.id];
    return `<div class="ci"><div class="cth">${art(p)}</div><div class="cinfo"><b>${p.name}</b><span class="muted">Size ${x.size} · ${money(p.price)}</span>
      <div class="qty"><button data-dec="${i}" type="button" aria-label="Less">−</button><span>${x.qty}</span><button data-inc="${i}" type="button" aria-label="More">+</button></div></div>
      <button class="x" data-rm="${i}" type="button" aria-label="Remove ${p.name}">✕</button></div>`;
  }).join("") : `<p class="empty">Your cart is empty. Add something you like.</p>`;
  $("sub").textContent = money(t.sub);
  $("ship").textContent = t.ship ? money(t.ship) : "Free";
  $("total").textContent = money(t.total);
  $("goCheckout").disabled = !bag.length;
}
function closeLayers() {
  $("drawer").classList.remove("open"); $("menu").classList.remove("open");
  ["pm", "co"].forEach((i) => $(i).classList.add("hide"));
  $("ov").classList.add("hide");
}
function openLayer(id) {
  closeLayers(); $("ov").classList.remove("hide");
  if (id === "drawer" || id === "menu") $(id).classList.add("open"); else $(id).classList.remove("hide");
}
function openProduct(id) {
  const p = PRODUCTS[id];
  $("pmBody").innerHTML = `<div class="pm-img">${art(p)}</div><div class="pm-info">
    <span class="muted">${catName[p.cat]} · ${p.type}</span><h2>${p.name}</h2><div class="price">${money(p.price)}</div>
    <p>${DESC[p.type]}</p><ul class="feat"><li>Free delivery over Rs 5,000</li><li>Cash on delivery available</li></ul>
    <b>Size</b><div class="msizes">${sizesOf(p).map((z, i) => `<button class="msize ${i === 1 ? "on" : ""}" type="button">${z}</button>`).join("")}</div>
    <div class="pm-act"><button class="btn dark" data-add="${id}" type="button">Add to cart +</button>
    <button class="heart in ${wish.includes(id) ? "on" : ""}" data-wish="${id}" type="button" aria-label="Save">♥</button></div></div>`;
  openLayer("pm");
}
function openCheckout() {
  const t = totals(), u = load("users", []).find((u) => u.email === load("session", null));
  $("coBody").innerHTML = `<h2>Checkout</h2><form id="coForm" novalidate>
    <label for="cn">Full name</label><input id="cn" autocomplete="name">
    <label for="cp">Phone</label><input id="cp" type="tel" placeholder="03xx xxxxxxx" autocomplete="tel">
    <label for="cc">City</label><input id="cc" value="Karachi">
    <label for="ca">Delivery address</label><input id="ca" autocomplete="street-address">
    <label>Payment</label><div class="pay"><label><input type="radio" name="pay" value="Cash on delivery" checked> Cash on delivery</label><label><input type="radio" name="pay" value="Bank transfer"> Bank transfer</label></div>
    <p class="err" id="coErr" role="alert"></p>
    <div class="tot big2"><span>Total</span><b>${money(t.total)}</b></div>
    <button class="btn dark" type="submit" style="width:100%;margin-top:8px">Place order</button></form>`;
  $("cn").value = u ? u.name : "";
  openLayer("co");
}
document.addEventListener("submit", (e) => {
  if (e.target.id !== "coForm") return;
  e.preventDefault();
  const v = (id) => $(id).value.trim(), err = $("coErr");
  if (!v("cn") || !v("ca") || !v("cc")) return (err.textContent = "Enter your name, city and delivery address.");
  if (!/^[0-9+\s-]{10,15}$/.test(v("cp"))) return (err.textContent = "Enter a valid phone number.");
  const pay = document.querySelector('input[name="pay"]:checked').value, no = "TH" + String(Date.now()).slice(-6);
  const orders = load("orders", []);
  orders.push({ no, items: bag, total: totals().total, name: v("cn"), phone: v("cp"), city: v("cc"), address: v("ca"), pay });
  save("orders", orders);
  bag = []; saveBag();
  $("coBody").innerHTML = `<div class="done"><div class="dot"></div><h2>Order placed!</h2>
    <p>Your order number is <b>${no}</b>. We will call you on ${v("cp").replace(/[<>&"]/g, "")} to confirm delivery.</p>
    ${pay === "Bank transfer" ? "<p class='muted'>Bank details will be shared on the call.</p>" : ""}
    <button class="btn dark" data-close type="button">Continue shopping</button></div>`;
});
document.addEventListener("click", (e) => {
  const g = (s) => e.target.closest(s);
  if (g("[data-close]")) return closeLayers();
  if (g("#cart")) return openLayer("drawer");
  if (g("#goCheckout")) { if (bag.length) openCheckout(); return; }
  const view = g("[data-view]"); if (view) return openProduct(+view.dataset.view);
  const w = g("[data-wish]");
  if (w) {
    const id = +w.dataset.wish, i = wish.indexOf(id);
    if (i < 0) wish.push(id); else wish.splice(i, 1);
    save("wish", wish);
    document.querySelectorAll(`[data-wish="${id}"]`).forEach((b) => b.classList.toggle("on", wish.includes(id)));
    toast(i < 0 ? "Saved to wishlist" : "Removed from wishlist");
    if (filter === "wish") renderGrid();
    return;
  }
  const inc = g("[data-inc]"), dec = g("[data-dec]"), rm = g("[data-rm]");
  if (inc) { bag[+inc.dataset.inc].qty++; return saveBag(); }
  if (dec) { const i = +dec.dataset.dec; if (--bag[i].qty < 1) bag.splice(i, 1); return saveBag(); }
  if (rm) { bag.splice(+rm.dataset.rm, 1); return saveBag(); }
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLayers(); });
updateCartUI();

/* show / hide password */
$("eye").onclick = () => {
  const p = $("pw"), hidden = p.type === "password";
  p.type = hidden ? "text" : "password";
  $("eye").setAttribute("aria-label", hidden ? "Hide password" : "Show password");
};

/* ===== menu + dark mode ===== */
function applyTheme(t) {
  document.documentElement.dataset.theme = t; save("theme", t);
  const dark = t === "dark";
  $("themeBtn").textContent = dark ? "☀" : "☾";
  $("menuTheme").textContent = dark ? "☀ Light mode" : "☾ Dark mode";
}
document.addEventListener("click", (e) => {
  const g = (s) => e.target.closest(s);
  if (g("#menuBtn")) return openLayer("menu");
  if (g("[data-theme-toggle]")) return applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  const go = g("[data-goto]");
  if (go) { closeLayers(); const el = document.querySelector(go.dataset.goto); if (el) el.scrollIntoView({ behavior: "smooth" }); return; }
  if (g("[data-open=cart]")) return openLayer("drawer");
  if (g("[data-signout]")) { closeLayers(); $("out").click(); return; }
  if (g("#menu [data-nav]")) closeLayers();
});
applyTheme(load("theme", "light"));
