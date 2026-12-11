/* ===== إعدادات المتجر (عدّلي الرقم والعملة من هنا) ===== */
const STORE = {
  name: "Bijoux Beddah",
  whatsapp: "212701272951",   // رقم واتساب بالصيغة الدولية بدون + أو أصفار
  currency: "درهم"
};

/* ===== المنتجات: عدّلي الأسعار (price) والأسماء والأوصاف من هنا =====
   الأسعار تقديرية وقابلة للتعديل. */
const PRODUCTS = [
  { id: "gold-set-caryino", name: "طقم هدية ذهبي اللون من CARYINO", price: 320,
    image: "gold-set-caryino.jpg",
    desc: "ساعة مرصعة بالأحجار مع سوار وعقد وأقراط بتصميم زهرة، داخل علبة هدية.",
    details: "يضم الطقم: ساعة بسوار معدني، سوار بأحجار لامعة، عقد وزوج أقراط. يُقدَّم في علبة سوداء أنيقة." },
  { id: "gold-set-vegas", name: "طقم هدية ذهبي اللون من VEGAS", price: 350,
    image: "gold-set-vegas.jpg",
    desc: "ساعة بيضاوية بميناء أزرق داكن مع سوار وعقد وخاتم بتصميم أوراق لامعة.",
    details: "يضم الطقم: ساعة بيضاوية محاطة بالأحجار، سوار، عقد وخاتم بنفس التصميم، داخل علبة هدية." },
  { id: "gold-set-pink-bracelet", name: "طقم هدية ذهبي بسوار أحجار وردية", price: 330,
    image: "gold-set-pink-bracelet.jpg",
    desc: "ساعة بسوار سلسلة مع سوار بأحجار وردية وعقد وأقراط بتصميم أوراق.",
    details: "يضم الطقم: ساعة مرصعة بسوار سلسلة، سوار بأحجار وردية، عقد وزوج أقراط." },
  { id: "silver-set-bow", name: "طقم هدية فضي اللون بتصميم الفيونكة", price: 300,
    image: "silver-set-bow.jpg",
    desc: "ساعة مستطيلة مع سوار وعقد وخاتم بتصميم فيونكة رقيقة.",
    details: "يضم الطقم: ساعة مستطيلة بسوار معدني، سوار، عقد وخاتم بتصميم فيونكة بأحجار لامعة." },
  { id: "silver-set-red-stones", name: "طقم هدية فضي اللون بأحجار حمراء", price: 310,
    image: "silver-set-red-stones.jpg",
    desc: "ساعة مستطيلة مع سوار بأحجار حمراء وعقد وأقراط بتصميم عقدة.",
    details: "يضم الطقم: ساعة بسوار معدني، سوار بأحجار حمراء، عقد وزوج أقراط." },
  { id: "silver-set-pink-stones", name: "طقم هدية فضي اللون بأحجار وردية", price: 310,
    image: "silver-set-pink-stones.jpg",
    desc: "ساعة أنيقة مع سوار بأحجار وردية وعقد وأقراط على شكل زهرة.",
    details: "يضم الطقم: ساعة بسوار معدني، سوار بأحجار وردية، عقد وزوج أقراط." },
  { id: "pink-watches", name: "ساعة نسائية بسوار وردي", price: 130,
    image: "pink-watches.jpg",
    desc: "موديلان ظاهران في الصورة، بميناء وردي وإطار ذهبي اللون وسوار وردي.",
    details: "الصورة تعرض موديلين (مربع مدور ومستطيل). اذكري الموديل المطلوب في ملاحظات الطلب." },
  { id: "blue-brown-watches", name: "ساعة نسائية بسوار جلدي", price: 140,
    image: "blue-brown-watches.jpg",
    desc: "موديلان ظاهران في الصورة: ميناء أزرق فاتح وميناء فضي بسوار بني، بأحجار على الميناء.",
    details: "الصورة تعرض موديلين بلونين مختلفين. اذكري اللون المطلوب في ملاحظات الطلب." },
  { id: "gold-bracelets", name: "أساور ناعمة ذهبية اللون", price: 90,
    image: "gold-bracelets.jpg",
    desc: "أساور رقيقة بتصاميم مختلفة تناسب الإطلالة اليومية، تظهر في الصورة مع خاتم.",
    details: "الصورة تعرض ثلاثة أساور وخاتماً. اذكري التصميم المطلوب في ملاحظات الطلب." }
];

/* ===== أدوات ===== */
const $ = (s, r = document) => r.querySelector(s);
const fmt = n => `${n.toLocaleString("en-US")} ${STORE.currency}`;
const byId = id => PRODUCTS.find(p => p.id === id);
const KEY = "bb_cart_v1";

let cart = [];
try {
  const saved = JSON.parse(localStorage.getItem(KEY) || "[]");
  cart = saved.filter(i => byId(i.id) && i.qty > 0).map(i => ({ id: i.id, qty: Math.min(99, Math.floor(i.qty)) }));
} catch (e) { cart = []; }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} };

function el(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  Object.entries(props).forEach(([k, v]) => {
    if (k === "class") e.className = v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v);
  });
  kids.forEach(k => e.append(k));
  return e;
}

let toastTimer;
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 1800);
}

/* ===== المنتجات ===== */
function renderProducts() {
  const grid = $("#productGrid");
  PRODUCTS.forEach(p => {
    const img = el("img", { class: "card-img", src: p.image, alt: p.name, loading: "lazy", width: "300", height: "400", onclick: () => openDetail(p.id) });
    grid.append(el("article", { class: "card" }, img,
      el("div", { class: "card-body" },
        el("h3", {}, p.name),
        el("p", {}, p.desc),
        el("div", { class: "price" }, fmt(p.price)),
        el("div", { class: "card-actions" },
          el("button", { class: "btn btn-gold", type: "button", onclick: () => addToCart(p.id) }, "إضافة إلى السلة"),
          el("button", { class: "btn btn-line", type: "button", onclick: () => openDetail(p.id) }, "عرض التفاصيل")))));
  });
}

function openDetail(id) {
  const p = byId(id), b = $("#detailBody");
  b.replaceChildren(el("div", { class: "detail" },
    el("img", { src: p.image, alt: p.name }),
    el("h3", {}, p.name),
    el("div", { class: "price" }, fmt(p.price)),
    el("p", {}, p.desc), el("p", {}, p.details),
    el("button", { class: "btn btn-gold block", type: "button", onclick: () => { addToCart(p.id); closeAll(); } }, "إضافة إلى السلة")));
  openModal("#detailModal");
}

/* ===== السلة ===== */
function addToCart(id) {
  const l = cart.find(i => i.id === id);
  if (l) l.qty = Math.min(99, l.qty + 1); else cart.push({ id, qty: 1 });
  save(); renderCart(); toast("تمت الإضافة إلى السلة");
  const c = $("#cartCount"); c.classList.add("bump"); setTimeout(() => c.classList.remove("bump"), 250);
}
function setQty(id, q) {
  if (q <= 0) cart = cart.filter(i => i.id !== id);
  else cart.find(i => i.id === id).qty = Math.min(99, q);
  save(); renderCart();
}
const total = () => cart.reduce((s, i) => s + byId(i.id).price * i.qty, 0);

function renderCart() {
  $("#cartCount").textContent = cart.reduce((s, i) => s + i.qty, 0);
  $("#cartTotal").textContent = fmt(total());
  const box = $("#cartItems");
  if (!cart.length) { box.replaceChildren(el("div", { class: "empty" }, "السلة فارغة. أضيفي منتجاً لتبدأي طلبك.")); $("#checkoutBtn").disabled = true; return; }
  $("#checkoutBtn").disabled = false;
  box.replaceChildren(...cart.map(i => {
    const p = byId(i.id);
    return el("div", { class: "line" },
      el("img", { src: p.image, alt: p.name }),
      el("div", {},
        el("div", { class: "nm" }, p.name),
        el("div", { class: "pr" }, `${fmt(p.price)} × ${i.qty} = ${fmt(p.price * i.qty)}`),
        el("div", { class: "qty" },
          el("button", { type: "button", "aria-label": "زيادة الكمية", onclick: () => setQty(i.id, i.qty + 1) }, "+"),
          el("span", {}, String(i.qty)),
          el("button", { type: "button", "aria-label": "إنقاص الكمية", onclick: () => setQty(i.id, i.qty - 1) }, "−"))),
      el("button", { class: "rm", type: "button", onclick: () => setQty(i.id, 0) }, "حذف"));
  }));
}

/* ===== نوافذ ===== */
let lastFocus = null;
function showOverlay(on) { $("#overlay").hidden = !on; document.body.style.overflow = on ? "hidden" : ""; }
function openModal(sel) { closeAll(true); lastFocus = document.activeElement; $(sel).hidden = false; showOverlay(false); document.body.style.overflow = "hidden"; $(sel).querySelector("button,input")?.focus(); }
function openCart() { closeAll(true); lastFocus = document.activeElement; $("#cartDrawer").hidden = false; showOverlay(true); $("#cartDrawer [data-close]").focus(); }
function closeAll(keep) {
  ["#cartDrawer", "#detailModal", "#checkoutModal"].forEach(s => $(s).hidden = true);
  showOverlay(false);
  if (!keep && lastFocus) lastFocus.focus();
}

/* ===== إتمام الطلب ===== */
function openCheckout() {
  if (!cart.length) return;
  const s = $("#orderSummary");
  s.replaceChildren(...cart.map(i => { const p = byId(i.id); return el("div", {}, el("span", {}, `${p.name} × ${i.qty}`), el("span", {}, fmt(p.price * i.qty))); }),
    el("div", { class: "t" }, el("span", {}, "المجموع"), el("span", {}, fmt(total()))));
  $("#waHint").hidden = true;
  ["eName", "ePhone", "eAddress"].forEach(id => $("#" + id).textContent = "");
  openModal("#checkoutModal");
}

function buildMessage(d) {
  const lines = [`*طلب جديد من متجر ${STORE.name}*`, "", `*الاسم:* ${d.name}`, `*الهاتف:* ${d.phone}`, `*العنوان:* ${d.address}`];
  if (d.notes) lines.push(`*ملاحظات:* ${d.notes}`);
  lines.push("", "*تفاصيل الطلب:*");
  cart.forEach((i, n) => { const p = byId(i.id); lines.push(`${n + 1}) ${p.name}`, `   الكمية: ${i.qty} × ${fmt(p.price)} = ${fmt(p.price * i.qty)}`); });
  lines.push("", `*المجموع: ${fmt(total())}*`);
  return lines.join("\n");
}

function submitOrder(e) {
  e.preventDefault();
  const d = { name: $("#fName").value.trim(), phone: $("#fPhone").value.trim(), address: $("#fAddress").value.trim(), notes: $("#fNotes").value.trim() };
  let ok = true;
  const bad = (id, m) => { $("#" + id).textContent = m; ok = false; };
  $("#eName").textContent = $("#ePhone").textContent = $("#eAddress").textContent = "";
  if (d.name.length < 3) bad("eName", "يرجى إدخال الاسم الكامل.");
  if (d.phone.replace(/[^\d]/g, "").length < 8) bad("ePhone", "يرجى إدخال رقم هاتف صحيح.");
  if (d.address.length < 6) bad("eAddress", "يرجى إدخال العنوان الكامل.");
  if (!ok) return;
  const url = `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(buildMessage(d))}`;
  $("#waFallback").href = url; $("#waHint").hidden = false;
  const w = window.open(url, "_blank", "noopener");
  if (!w) location.href = url;
}

/* ===== تشغيل ===== */
document.addEventListener("DOMContentLoaded", () => {
  renderProducts(); renderCart();
  $("#year").textContent = new Date().getFullYear();
  $("#contactWa").href = `https://wa.me/${STORE.whatsapp}`;
  $("#openCart").addEventListener("click", openCart);
  $("#checkoutBtn").addEventListener("click", openCheckout);
  $("#orderForm").addEventListener("submit", submitOrder);
  $("#overlay").addEventListener("click", () => closeAll());
  document.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", () => closeAll()));
  document.querySelectorAll(".modal").forEach(m => m.addEventListener("click", e => { if (e.target === m) closeAll(); }));
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeAll(); });
});
