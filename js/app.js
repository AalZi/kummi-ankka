/* Kummiankka – ostoskori (kummikori), tila localStoragessa. */
(function () {
  "use strict";

  const STORE_KEY = "kummiankka.cart.v1";
  const EUR = n => n.toLocaleString("fi-FI", { style: "currency", currency: "EUR", minimumFractionDigits: 0 });

  /* ---------- tila ---------- */
  function load() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; }
    catch (e) { return {}; }
  }
  function save(cart) { localStorage.setItem(STORE_KEY, JSON.stringify(cart)); }

  let cart = load();

  const totalCount = () => Object.values(cart).reduce((a, q) => a + q, 0);
  const hasDuck = () => Object.keys(cart).some(k => k.startsWith("duck:"));
  const subtotal = () => Object.entries(cart)
    .reduce((sum, [k, q]) => sum + ((CATALOG[k] ? CATALOG[k].price : 0) * q), 0);

  /* ---------- ilmoitukset ---------- */
  let noticeEl, noticeTimer;
  function notify(msg) {
    if (!noticeEl) {
      noticeEl = document.createElement("div");
      noticeEl.className = "notice";
      document.body.appendChild(noticeEl);
    }
    noticeEl.textContent = msg;
    noticeEl.classList.add("show");
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => noticeEl.classList.remove("show"), 2600);
  }

  /* ---------- muokkaus ---------- */
  function add(key) {
    const item = CATALOG[key];
    if (!item) return;
    if (item.type === "service" && !hasDuck()) {
      notify("🦆 Adoptoi ensin ankka, sitten voit hemmotella sitä!");
      openDrawer();
      return;
    }
    cart[key] = (cart[key] || 0) + 1;
    save(cart);
    render();
    notify(item.type === "duck"
      ? `Onneksi olkoon, sinusta tuli ${item.name.replace(" (kummiankka)", "")}n kummi! 🎉`
      : `${item.name} lisätty kummikoriin ✨`);
  }
  function setQty(key, q) {
    if (q <= 0) { delete cart[key]; }
    else { cart[key] = q; }
    // jos kaikki ankat poistetaan, poista myös palvelut
    if (!hasDuck()) {
      Object.keys(cart).forEach(k => { if (k.startsWith("service:")) delete cart[k]; });
    }
    save(cart);
    render();
  }

  /* ---------- piirto ---------- */
  function render() {
    document.querySelectorAll("[data-cart-count]").forEach(el => {
      const c = totalCount();
      el.textContent = c;
      el.style.display = c ? "" : "none";
    });
    document.querySelectorAll("[data-add]").forEach(btn => {
      const key = btn.getAttribute("data-add");
      if (cart[key]) {
        btn.dataset.label = btn.dataset.label || btn.textContent;
        btn.textContent = key.startsWith("duck:")
          ? "✓ Olet kummi (" + cart[key] + ")"
          : "Korissa (" + cart[key] + ") ✓";
      } else if (btn.dataset.label) {
        btn.textContent = btn.dataset.label;
      }
    });
    renderDrawer();
    document.querySelectorAll("[data-kummi-view]").forEach(renderKummiView);
  }

  function renderDrawer() {
    const body = document.querySelector("[data-drawer-body]");
    if (!body) return;
    const entries = Object.entries(cart);
    if (!entries.length) {
      body.innerHTML = '<div class="empty-cart"><p style="font-size:3rem;margin:.2rem">🪹</p>'
        + "<p>Kummikorisi on tyhjä.<br>Adoptoi ankka ja aloita hemmottelu!</p></div>";
    } else {
      let html = "";
      if (!hasDuck()) {
        html += '<div class="needs-duck">Lisää ankka koriin, niin voit ostaa sille palveluita.</div>';
      }
      html += entries.map(([key, q]) => {
        const item = CATALOG[key];
        if (!item) return "";
        const media = item.img
          ? `<img src="${item.img}" alt="">`
          : `<div class="line" style="font-size:1.8rem;width:52px;height:52px;display:grid;place-items:center;background:var(--tint);border-radius:12px">${item.icon || "🦆"}</div>`;
        return `<div class="line">
          ${media}
          <div class="info"><strong>${item.name}</strong><small>${EUR(item.price)} / kpl</small></div>
          <div class="qty">
            <button data-dec="${key}" aria-label="Vähennä">–</button>
            <span>${q}</span>
            <button data-inc="${key}" aria-label="Lisää">+</button>
          </div>
        </div>`;
      }).join("");
      body.innerHTML = html;
    }
    const totalEl = document.querySelector("[data-drawer-total]");
    if (totalEl) totalEl.textContent = EUR(subtotal());
    const checkoutBtn = document.querySelector("[data-checkout]");
    if (checkoutBtn) checkoutBtn.toggleAttribute("disabled", entries.length === 0);
  }

  /* yhteenvetonäkymä (kummiksi.html) */
  function renderKummiView(host) {
    const entries = Object.entries(cart);
    if (!entries.length) {
      host.innerHTML = `<div class="adopt-state">
        <p style="font-size:3.4rem;margin:.2rem">🦆</p>
        <h2>Et ole vielä kummi</h2>
        <p class="muted">Adoptoi ankka ja palaa tänne viimeistelemään kummisopimuksesi.</p>
        <a class="btn btn-primary" href="ankat.html">Selaa ankkoja</a>
      </div>`;
      return;
    }
    const ducks = entries.filter(([k]) => k.startsWith("duck:"));
    const services = entries.filter(([k]) => k.startsWith("service:"));
    const li = ([k, q]) => {
      const it = CATALOG[k];
      return `<div class="line">
        ${it.img ? `<img src="${it.img}" alt="">` : `<div style="font-size:1.6rem;width:52px;height:52px;display:grid;place-items:center;background:var(--tint);border-radius:12px">${it.icon}</div>`}
        <div class="info"><strong>${it.name}</strong><small>${q} × ${EUR(it.price)}</small></div>
        <div class="price">${EUR(it.price * q)}</div>
      </div>`;
    };
    host.innerHTML = `
      <div class="badge-cert">
        <p class="tag kummitettu">Kummisopimus</p>
        <h2>Kiitos, että välität! 💛</h2>
        <p class="muted">Olet adoptoimassa ${ducks.reduce((a,[,q])=>a+q,0)} ankkaa ja ${services.length} hemmottelupalvelua.</p>
      </div>
      <h3 style="margin-top:1.6rem">Kummiankkasi</h3>
      ${ducks.map(li).join("") || '<p class="muted">Ei vielä ankkaa.</p>'}
      <h3 style="margin-top:1.4rem">Hemmottelut</h3>
      ${services.map(li).join("") || '<p class="muted">Ei lisäpalveluita – ankkasi on silti onnellinen!</p>'}
      <div class="drawer-foot" style="border:none;padding-left:0;padding-right:0">
        <div class="total"><span>Yhteensä</span><span>${EUR(subtotal())}</span></div>
        <button class="btn btn-primary" style="width:100%" data-confirm>Vahvista kummisopimus 🦆</button>
      </div>`;
  }

  /* ---------- vetolaatikko ---------- */
  function openDrawer() {
    document.querySelector("[data-drawer]")?.classList.add("open");
    document.querySelector("[data-drawer-overlay]")?.classList.add("open");
  }
  function closeDrawer() {
    document.querySelector("[data-drawer]")?.classList.remove("open");
    document.querySelector("[data-drawer-overlay]")?.classList.remove("open");
  }

  /* ---------- tapahtumat ---------- */
  document.addEventListener("click", function (e) {
    const t = e.target.closest("[data-add],[data-inc],[data-dec],[data-open-cart],[data-close-cart],[data-checkout],[data-confirm]");
    if (!t) return;
    if (t.hasAttribute("data-add")) { add(t.getAttribute("data-add")); }
    else if (t.hasAttribute("data-inc")) { const k = t.getAttribute("data-inc"); setQty(k, (cart[k]||0)+1); }
    else if (t.hasAttribute("data-dec")) { const k = t.getAttribute("data-dec"); setQty(k, (cart[k]||0)-1); }
    else if (t.hasAttribute("data-open-cart")) { openDrawer(); }
    else if (t.hasAttribute("data-close-cart")) { closeDrawer(); }
    else if (t.hasAttribute("data-checkout")) { window.location.href = "kummiksi.html"; }
    else if (t.hasAttribute("data-confirm")) {
      cart = {}; save(cart); render();
      t.closest("[data-kummi-view]").innerHTML =
        `<div class="adopt-state">
           <p style="font-size:3.6rem;margin:.2rem">🎉🦆🎉</p>
           <h2>Tervetuloa kummiperheeseen!</h2>
           <p class="muted">Lähetimme vahvistuksen sähköpostiisi. Ankkasi heiluttaa jo räpylää kiitokseksi.</p>
           <a class="btn btn-secondary" href="ankat.html">Adoptoi vielä yksi</a>
         </div>`;
    }
  });

  /* ---------- grid-renderöinti ---------- */
  function renderDuckGrid(host, limit) {
    const list = limit ? DUCKS.slice(0, limit) : DUCKS;
    host.innerHTML = list.map(d => `
      <article class="card">
        <div class="thumb"><img src="${d.img}" alt="${d.alt || "Ankka " + d.name}" loading="lazy" width="640" height="640"></div>
        <div class="card-body">
          <span class="tag">${d.tagline}</span>
          <h3>${d.name}</h3>
          <p class="desc">${d.desc}</p>
          <p class="muted" style="font-size:.85rem;margin:0">📍 ${d.home} · ${d.age}</p>
          <div class="meta">
            <span class="price">${EUR(d.price)}<small> / kk</small></span>
            <button class="btn btn-primary btn-sm" data-add="duck:${d.id}">Adoptoi 🦆</button>
          </div>
        </div>
      </article>`).join("");
  }

  function renderServiceGrid(host, limit) {
    const list = limit ? SERVICES.slice(0, limit) : SERVICES;
    host.innerHTML = list.map(s => `
      <article class="card service">
        <div class="service-icon">${s.icon}</div>
        <div class="card-body" style="padding:0">
          <h3>${s.name}</h3>
          <p class="desc">${s.desc}</p>
          <div class="meta">
            <span class="price">${EUR(s.price)}<small> ${s.unit}</small></span>
            <button class="btn btn-secondary btn-sm" data-add="service:${s.id}">Lisää koriin</button>
          </div>
        </div>
      </article>`).join("");
  }

  /* ---------- init ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    const dg = document.querySelector("[data-duck-grid]");
    if (dg) renderDuckGrid(dg, parseInt(dg.dataset.limit) || 0);
    const sg = document.querySelector("[data-service-grid]");
    if (sg) renderServiceGrid(sg, parseInt(sg.dataset.limit) || 0);
    document.querySelector("[data-drawer-overlay]")?.addEventListener("click", closeDrawer);
    render();
  });

  // päivitä jos toinen välilehti muokkaa koria
  window.addEventListener("storage", function (e) {
    if (e.key === STORE_KEY) { cart = load(); render(); }
  });
})();
