/* ==========================================================================
   MTB Pongo de Maenique · Carrito Bicicleta + Pasarela Demo Multi-Método 2027
   Soporta: Stripe · Visa/Mastercard · PayPal · PIX · Yape · Depósito BCP/BBVA
   ========================================================================== */
(function () {
  "use strict";

  if (window.location.pathname.startsWith("/admin-demo")) return;

  const CART_KEY = "mtb_cart_2027";
  const INS_KEY = "mtb_inscritos_2027";
  const CAT_KEY = "mtb_categorias_state_2027";
  const ANALYTICS_KEY = "mtb_analytics_2027";

  const CATALOG = {
    "353": {
      id: "353",
      name_es: "Preventa Todo Soporte 2027",
      name_en: "2027 Early-Bird Full Support",
      sub_es: "4 etapas · Hotel, comidas, carpa, bote bici y mecánica",
      sub_en: "4 stages · Hotel, meals, tent, bike boat & mechanic",
      usd: 490,
      pen: 1813,
      isRace: true,
      img: "/wp-content/uploads/2024/12/product-2026-300x300.png"
    },
    "354": {
      id: "354",
      name_es: "Tarifa Regular Todo Soporte",
      name_en: "Regular Full Support Package",
      sub_es: "Desde 01 ago 2027 · Logística completa Cusco–Megantoni",
      sub_en: "From Aug 1, 2027 · Full logistics Cusco–Megantoni",
      usd: 590,
      pen: 2183,
      isRace: true,
      img: "/wp-content/uploads/2024/12/product-2026-300x300.png"
    },
    "355": {
      id: "355",
      name_es: "Tarifa Grupal (Dos o más / Clubes)",
      name_en: "Group Rate (2+ Riders / Clubs)",
      sub_es: "Todo Soporte · Compatible con Promo 6×5",
      sub_en: "Full Support · Eligible for 6×5 Team Deal",
      usd: 530,
      pen: 1961,
      isRace: true,
      img: "/wp-content/uploads/2024/12/product-2026-300x300.png"
    },
    "356": {
      id: "356",
      name_es: "Paquete Acompañante",
      name_en: "Companion Experience Package",
      sub_es: "Hotel + movilidad turística y guía en las 3 etapas + bote",
      sub_en: "Hotel + tourist transport & guide all 3 stages + riverboat",
      usd: 490,
      pen: 1813,
      isRace: true,
      img: "/wp-content/uploads/2024/12/product-2026-300x300.png"
    },
    "357": {
      id: "357",
      name_es: "Solo Carrera (Tarifa Local)",
      name_en: "Race-Only Package (Local)",
      sub_es: "Kit oficial + dorsal + bote fluvial por Pongo de Maenique",
      sub_en: "Official kit + timing bib + Pongo riverboat transfer",
      usd: 255,
      pen: 850,
      isRace: true,
      img: "/wp-content/uploads/2024/12/product-2026-300x300.png"
    },
    "addon-bags": {
      id: "addon-bags",
      name_es: "Adicional: Transporte de Bolsos (3 días)",
      name_en: "Add-On: Bag Transfer (3 Days)",
      sub_es: "S/ 90 PEN total · Para tarifa Solo Carrera",
      sub_en: "PEN 90 total · Ideal for Race-Only riders",
      usd: 25,
      pen: 90,
      isRace: false,
      img: "/assets/marketing/canon_pongo.jpg"
    },
    "addon-meals": {
      id: "addon-meals",
      name_es: "Adicional: Alimentación + Brindis (3 días)",
      name_en: "Add-On: Camp Meals + Toast (3 Days)",
      sub_es: "S/ 135 PEN total · Desayuno, almuerzo y cena",
      sub_en: "PEN 135 total · Breakfast, lunch & dinner",
      usd: 38,
      pen: 135,
      isRace: false,
      img: "/assets/marketing/campamento_selva.jpg"
    },
    "addon-rack": {
      id: "addon-rack",
      name_es: "Adicional: Retorno Rack Bici Ivochote–Quillabamba",
      name_en: "Add-On: Bike Rack Return Ivochote–Quillabamba",
      sub_es: "S/ 60 PEN · Traslado seguro de bicicleta al cierre",
      sub_en: "PEN 60 · Safe padded return rack after finale",
      usd: 17,
      pen: 60,
      isRace: false,
      img: "/assets/marketing/bote_megantoni.jpg"
    }
  };

  const BANK_ACCOUNTS = [
    { bank: "BCP", curr: "SOLES (PEN)", acc: "50503207237022", cci: "00250510320723702266" },
    { bank: "BBVA", curr: "SOLES (PEN)", acc: "0011-0218-0200320633", cci: "" },
    { bank: "BCP", curr: "DÓLARES (USD)", acc: "50597455208192", cci: "00250519745520819264" },
    { bank: "BBVA", curr: "DÓLARES (USD)", acc: "0011-0218-0200467936", cci: "011-218-000200467936-57" }
  ];

  function getLang() {
    return localStorage.getItem("mtb_lang_2027") || "es";
  }

  function loadCart() {
    try {
      const parsed = JSON.parse(localStorage.getItem(CART_KEY) || "null");
      if (parsed && Array.isArray(parsed.items)) return parsed;
    } catch (e) {}
    return { items: [], coupon: "" };
  }

  function saveCart(cart) {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {}
    syncHeaderBadges(cart);
  }

  function loadJSON(key, fb) {
    try {
      const r = localStorage.getItem(key);
      return r ? JSON.parse(r) : fb;
    } catch (e) { return fb; }
  }

  function saveJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }

  function isValidClubCoupon(code) {
    const c = String(code || "").trim().toUpperCase();
    if (!c) return false;
    if (c === "CLUB-10" || c === "PONGO10" || c.startsWith("CLUB-")) return true;
    const clubs = (window.MTB_PONGO_DATA && window.MTB_PONGO_DATA.clubes25) || [];
    return clubs.some(cl => String(cl.cupon_asignado || "").toUpperCase() === c);
  }

  function computeTotals(cart) {
    let totalQty = 0;
    let raceQty = 0;
    let subUsd = 0;
    let subPen = 0;
    let minRaceUsd = Infinity;
    let minRacePen = Infinity;

    for (const row of cart.items) {
      const prod = CATALOG[row.id];
      if (!prod || row.qty <= 0) continue;
      totalQty += row.qty;
      subUsd += prod.usd * row.qty;
      subPen += prod.pen * row.qty;
      if (prod.isRace) {
        raceQty += row.qty;
        if (prod.usd < minRaceUsd) {
          minRaceUsd = prod.usd;
          minRacePen = prod.pen;
        }
      }
    }

    const freeSpots = raceQty >= 6 ? Math.floor(raceQty / 6) : 0;
    const promo6x5Usd = freeSpots > 0 && minRaceUsd < Infinity ? freeSpots * minRaceUsd : 0;
    const promo6x5Pen = freeSpots > 0 && minRacePen < Infinity ? freeSpots * minRacePen : 0;

    const after6x5Usd = Math.max(0, subUsd - promo6x5Usd);
    const after6x5Pen = Math.max(0, subPen - promo6x5Pen);

    const hasCoupon = isValidClubCoupon(cart.coupon);
    const couponUsd = hasCoupon ? Math.round(after6x5Usd * 0.10) : 0;
    const couponPen = hasCoupon ? Math.round(after6x5Pen * 0.10) : 0;

    const finalUsd = Math.max(0, after6x5Usd - couponUsd);
    const finalPen = Math.max(0, after6x5Pen - couponPen);
    const finalBrl = Math.round(finalUsd * 5.85 * 100) / 100;

    return {
      totalQty,
      raceQty,
      freeSpots,
      subUsd,
      subPen,
      promo6x5Usd,
      hasCoupon,
      couponUsd,
      finalUsd,
      finalPen,
      finalBrl
    };
  }

  function syncHeaderBadges(cart) {
    const c = cart || loadCart();
    const totals = computeTotals(c);

    document.querySelectorAll(".elementor-menu-cart__toggle_button").forEach(btn => {
      const qtyEl = btn.querySelector(".elementor-button-icon-qty");
      if (qtyEl) {
        qtyEl.textContent = String(totals.totalQty);
        qtyEl.setAttribute("data-counter", String(totals.totalQty));
      }
      const priceEl = btn.querySelector(".elementor-button-text");
      if (priceEl) {
        priceEl.innerHTML = `<span class="woocommerce-Price-amount amount"><bdi><span class="woocommerce-Price-currencySymbol" translate="no" dir="auto">$</span>&nbsp;${totals.finalUsd.toFixed(2)}</bdi></span>`;
      }
    });

    const customQty = document.getElementById("mtb-custom-cart-qty");
    if (customQty) {
      customQty.textContent = String(totals.totalQty);
    }

    const wpMobQty = document.getElementById("mtb-wp-mob-cart-qty");
    if (wpMobQty) {
      wpMobQty.textContent = String(totals.totalQty);
    }
  }

  function showToast(msg) {
    let t = document.getElementById("mtb-cart-toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "mtb-cart-toast";
      t.setAttribute("data-i18n-skip", "1");
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  function addItem(id, qty) {
    const prod = CATALOG[String(id)] || CATALOG["353"];
    const q = Math.max(1, parseInt(qty, 10) || 1);
    const cart = loadCart();
    const existing = cart.items.find(x => x.id === prod.id);
    if (existing) {
      existing.qty += q;
    } else {
      cart.items.push({ id: prod.id, qty: q });
    }
    saveCart(cart);
    const isEn = getLang() === "en";
    showToast(isEn
      ? `✅ Added "${prod.name_en}" to cart (${q})`
      : `✅ Agregado "${prod.name_es}" al carrito (${q})`
    );
    renderDrawer();
    openDrawer();
  }

  function setItemQty(id, delta) {
    const cart = loadCart();
    const idx = cart.items.findIndex(x => x.id === id);
    if (idx < 0) return;
    cart.items[idx].qty += delta;
    if (cart.items[idx].qty <= 0) {
      cart.items.splice(idx, 1);
    }
    saveCart(cart);
    renderDrawer();
  }

  function qrSvgHtml(seedLabel, colorHex) {
    // Crisp deterministic decorative QR SVG for PIX & Yape demo
    const cells = [
      1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1,
      1,0,0,0,0,0,1,0,0,1,1,0,0,0,0,0,1,
      1,0,1,1,1,0,1,0,1,1,1,0,1,1,1,0,1,
      1,0,1,1,1,0,1,0,1,0,1,0,1,1,1,0,1,
      1,0,1,1,1,0,1,0,0,1,1,0,1,1,1,0,1,
      1,0,0,0,0,0,1,0,1,0,1,0,0,0,0,0,1,
      1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1,
      0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,
      1,0,1,1,0,1,1,1,0,1,1,0,1,1,0,1,1,
      0,1,0,1,1,0,0,1,1,0,0,1,0,1,1,0,0,
      1,1,1,0,1,1,1,0,1,1,1,0,1,0,1,1,1,
      0,0,0,0,0,0,0,0,1,0,1,0,1,1,0,1,0,
      1,1,1,1,1,1,1,0,0,1,0,1,0,1,1,0,1,
      1,0,0,0,0,0,1,0,1,1,1,0,1,0,0,1,0,
      1,0,1,1,1,0,1,0,1,0,0,1,1,1,0,1,1,
      1,0,0,0,0,0,1,0,0,1,1,0,0,1,1,0,0,
      1,1,1,1,1,1,1,0,1,0,1,1,1,0,1,1,1
    ];
    let rects = "";
    for (let i = 0; i < cells.length; i++) {
      if (cells[i]) {
        const x = (i % 17) * 8 + 8;
        const y = Math.floor(i / 17) * 8 + 8;
        rects += `<rect x="${x}" y="${y}" width="7" height="7" rx="1" fill="${colorHex}"/>`;
      }
    }
    return `<svg aria-label="${seedLabel}" viewBox="0 0 152 152" width="138" height="138" style="background:#FFFFFF;border-radius:12px;border:2px solid #E5E7EB;padding:4px;box-shadow:0 6px 16px rgba(0,0,0,0.08);">${rects}</svg>`;
  }

  function ensureUI() {
    if (document.getElementById("mtb-cart-drawer")) return;

    const bd = document.createElement("div");
    bd.id = "mtb-cart-backdrop";
    bd.setAttribute("data-i18n-skip", "1");
    bd.addEventListener("click", closeDrawer);

    const dr = document.createElement("aside");
    dr.id = "mtb-cart-drawer";
    dr.setAttribute("data-i18n-skip", "1");
    dr.setAttribute("aria-label", "Shopping Cart");

    const co = document.createElement("div");
    co.id = "mtb-checkout-modal";
    co.setAttribute("data-i18n-skip", "1");

    document.body.appendChild(bd);
    document.body.appendChild(dr);
    document.body.appendChild(co);
  }

  function openDrawer() {
    ensureUI();
    renderDrawer();
    document.getElementById("mtb-cart-backdrop").classList.add("open");
    document.getElementById("mtb-cart-drawer").classList.add("open");
  }

  function closeDrawer() {
    const bd = document.getElementById("mtb-cart-backdrop");
    const dr = document.getElementById("mtb-cart-drawer");
    if (bd) bd.classList.remove("open");
    if (dr) dr.classList.remove("open");
  }

  function renderDrawer() {
    const dr = document.getElementById("mtb-cart-drawer");
    if (!dr) return;
    const isEn = getLang() === "en";
    const cart = loadCart();
    const totals = computeTotals(cart);

    const itemsHtml = cart.items.length
      ? cart.items.map(row => {
          const p = CATALOG[row.id];
          if (!p) return "";
          return `
            <div class="mtb-cd-item">
              <img src="${p.img}" alt="${isEn ? p.name_en : p.name_es}" />
              <div style="flex:1; min-width:0;">
                <div style="font-size:13px; font-weight:800; color:#111827;">${isEn ? p.name_en : p.name_es}</div>
                <div style="font-size:11px; color:#6B7280; margin:2px 0 6px 0;">${isEn ? p.sub_en : p.sub_es}</div>
                <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
                  <div class="mtb-qty-box">
                    <button type="button" class="mtb-q-dec" data-id="${p.id}">−</button>
                    <span>${row.qty}</span>
                    <button type="button" class="mtb-q-inc" data-id="${p.id}">+</button>
                  </div>
                  <div style="font-weight:900; font-size:13.5px; color:#166534;">$${(p.usd * row.qty).toLocaleString("en-US")} USD</div>
                </div>
              </div>
              <button type="button" class="mtb-q-del" data-id="${p.id}" title="${isEn ? "Remove" : "Quitar"}" style="background:none;border:none;color:#9CA3AF;font-size:16px;cursor:pointer;padding:2px 4px;">✕</button>
            </div>
          `;
        }).join("")
      : `
        <div style="text-align:center; padding:18px 10px; background:#F9FAFB; border:1px dashed #D1D5DB; border-radius:12px;">
          <div style="font-size:30px; margin-bottom:6px;">🚴</div>
          <div style="font-size:14px; font-weight:800; color:#111827;">${isEn ? "Your cart is currently empty" : "Tu carrito está vacío"}</div>
          <p style="font-size:12px; color:#6B7280; margin:4px 0 12px 0;">${isEn ? "Pick any official 2027 race package below to test the full checkout flow:" : "Elige un paquete oficial 2027 aquí abajo para probar el flujo completo de pago:"}</p>
          <div style="display:grid; gap:8px; text-align:left;">
            ${["353", "356", "357", "355"].map(pid => {
              const p = CATALOG[pid];
              return `
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; background:#fff; border:1px solid #E5E7EB; border-radius:10px; padding:9px 11px;">
                  <div>
                    <div style="font-size:12.5px; font-weight:800; color:#111827;">${isEn ? p.name_en : p.name_es}</div>
                    <div style="font-size:11px; color:#166534; font-weight:700;">$${p.usd} USD · S/ ${p.pen}</div>
                  </div>
                  <button type="button" class="mtb-quick-add" data-id="${pid}" style="background:#2D9236; color:#fff; border:none; border-radius:7px; padding:6px 10px; font-size:11.5px; font-weight:700; cursor:pointer; white-space:nowrap;">+ ${isEn ? "Add" : "Agregar"}</button>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      `;

    const addonsHtml = ["addon-bags", "addon-meals", "addon-rack"].map(aid => {
      const a = CATALOG[aid];
      return `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding:6px 8px; background:#F9FAFB; border:1px solid #E5E7EB; border-radius:8px; font-size:11.5px;">
          <div style="min-width:0;">
            <div style="font-weight:700; color:#111827;">${isEn ? a.name_en : a.name_es}</div>
            <div style="color:#6B7280; font-size:10.5px;">+$${a.usd} USD (S/ ${a.pen})</div>
          </div>
          <button type="button" class="mtb-quick-add" data-id="${aid}" style="background:#111827; color:#fff; border:none; border-radius:6px; padding:5px 9px; font-size:11px; font-weight:700; cursor:pointer; flex-shrink:0;">+ ${isEn ? "Add" : "Sumar"}</button>
        </div>
      `;
    }).join("");

    dr.innerHTML = `
      <div class="mtb-cd-head">
        <div>
          <div style="font-size:15px; font-weight:900;">🚴 ${isEn ? "Your Race Cart · 2027" : "Tu Carrito MTB · Edición 2027"} (${totals.totalQty})</div>
          <div style="font-size:11px; color:#BBF7D0;">${isEn ? "6×5 Team Deal & Club 10% auto-applied" : "Promo 6×5 y Cupón de Club automáticos"}</div>
        </div>
        <button type="button" id="mtb-cd-close" style="background:none;border:none;color:#fff;font-size:20px;cursor:pointer;">✕</button>
      </div>

      <div class="mtb-cd-body">
        ${itemsHtml}

        ${cart.items.length ? `
          <div style="margin-top:14px;">
            <div style="font-size:11px; font-weight:800; color:#374151; text-transform:uppercase; margin-bottom:6px;">
              🎒 ${isEn ? "Optional Event Services (Logs & Meals)" : "Servicios Adicionales del Evento"}
            </div>
            <div style="display:grid; gap:6px;">${addonsHtml}</div>
          </div>

          <div style="margin-top:14px; display:flex; gap:6px;">
            <input id="mtb-cart-coupon-in" type="text" value="${cart.coupon || ""}" placeholder="${isEn ? "Club coupon (e.g. CLUB-MTBCUSCO10)" : "Cupón club (ej. CLUB-MTBCUSCO10)"}" style="flex:1; padding:8px 10px; border:1px solid #D1D5DB; border-radius:8px; font-size:12px; font-family:inherit;" />
            <button type="button" id="mtb-cart-coupon-btn" style="background:#111827; color:#fff; border:none; border-radius:8px; padding:8px 12px; font-size:12px; font-weight:700; cursor:pointer;">${isEn ? "Apply" : "Aplicar"}</button>
          </div>
          <div id="mtb-cart-coupon-msg" style="font-size:11.5px; margin-top:4px; font-weight:700; color:${totals.hasCoupon ? "#166534" : "#6B7280"};">
            ${totals.hasCoupon ? (isEn ? "✅ 10% Club discount active!" : "✅ ¡Descuento de Club 10% aplicado!") : ""}
          </div>
        ` : ""}
      </div>

      <div class="mtb-cd-foot">
        ${totals.promo6x5Usd > 0 ? `<div style="font-size:12px; color:#166534; font-weight:700; margin-bottom:4px;">🎉 Promo 6×5: −$${totals.promo6x5Usd} USD (${totals.freeSpots} gratis)</div>` : ""}
        ${totals.couponUsd > 0 ? `<div style="font-size:12px; color:#166534; font-weight:700; margin-bottom:4px;">🏷️ Club −10%: −$${totals.couponUsd} USD</div>` : ""}
        <div style="display:flex; justify-content:space-between; align-items:baseline; margin-bottom:10px;">
          <span style="font-size:13px; font-weight:700; color:#374151;">${isEn ? "Total to Pay:" : "Total a Pagar:"}</span>
          <div style="text-align:right;">
            <div style="font-size:21px; font-weight:900; color:#111827;">$${totals.finalUsd.toLocaleString("en-US")} USD</div>
            <div style="font-size:11px; color:#6B7280; font-weight:600;">≈ S/ ${totals.finalPen.toLocaleString("en-US")} PEN · R$ ${totals.finalBrl.toFixed(0)} BRL</div>
          </div>
        </div>
        <button type="button" id="mtb-go-checkout" class="mtb-btn-primary" ${totals.totalQty === 0 ? "disabled style='opacity:0.5;cursor:not-allowed;'" : ""}>
          💳 ${isEn ? "Proceed to Secure Checkout (6 Methods) →" : "Ir al Pago Seguro (6 Métodos) →"}
        </button>
        <div style="display:flex; justify-content:center; flex-wrap:wrap; gap:5px; margin-top:8px; font-size:10px; color:#6B7280; font-weight:700;">
          <span>Stripe</span> · <span>Visa/MC</span> · <span>PayPal</span> · <span>PIX</span> · <span>Yape</span> · <span>BCP/BBVA</span>
        </div>
      </div>
    `;

    dr.querySelector("#mtb-cd-close").addEventListener("click", closeDrawer);
    dr.querySelectorAll(".mtb-q-inc").forEach(b => b.addEventListener("click", () => setItemQty(b.dataset.id, 1)));
    dr.querySelectorAll(".mtb-q-dec").forEach(b => b.addEventListener("click", () => setItemQty(b.dataset.id, -1)));
    dr.querySelectorAll(".mtb-q-del").forEach(b => b.addEventListener("click", () => {
      const c = loadCart();
      c.items = c.items.filter(x => x.id !== b.dataset.id);
      saveCart(c);
      renderDrawer();
    }));
    dr.querySelectorAll(".mtb-quick-add").forEach(b => b.addEventListener("click", () => addItem(b.dataset.id, 1)));

    const cpBtn = dr.querySelector("#mtb-cart-coupon-btn");
    if (cpBtn) {
      cpBtn.addEventListener("click", () => {
        const val = (dr.querySelector("#mtb-cart-coupon-in").value || "").trim().toUpperCase();
        const c = loadCart();
        if (isValidClubCoupon(val)) {
          c.coupon = val;
          saveCart(c);
          renderDrawer();
        } else {
          c.coupon = "";
          saveCart(c);
          renderDrawer();
          dr.querySelector("#mtb-cart-coupon-msg").textContent = isEn
            ? "❌ Invalid coupon (try CLUB-MTBCUSCO10 or CLUB-10)"
            : "❌ Cupón no válido (prueba con CLUB-MTBCUSCO10)";
          dr.querySelector("#mtb-cart-coupon-msg").style.color = "#B91C1C";
        }
      });
    }

    const goBtn = dr.querySelector("#mtb-go-checkout");
    if (goBtn) {
      goBtn.addEventListener("click", () => {
        if (totals.totalQty === 0) return;
        closeDrawer();
        openCheckoutModal("stripe");
      });
    }
  }

  function openCheckoutModal(initialMethod) {
    ensureUI();
    const modal = document.getElementById("mtb-checkout-modal");
    const isEn = getLang() === "en";
    const cart = loadCart();
    if (!cart.items.length) {
      addItem("353", 1);
      closeDrawer();
    }
    const freshCart = loadCart();
    const totals = computeTotals(freshCart);
    const cats = loadJSON(CAT_KEY, (window.MTB_PONGO_DATA && window.MTB_PONGO_DATA.categorias11) || []);
    let activePm = initialMethod || "stripe";

    const pmTabs = [
      { id: "stripe", label: "⚡ Stripe" },
      { id: "card", label: "💳 Visa / Mastercard" },
      { id: "paypal", label: "🅿️ PayPal" },
      { id: "pix", label: "🇧🇷 PIX" },
      { id: "yape", label: "💜 Yape" },
      { id: "bank", label: isEn ? "🏦 Bank Transfer" : "🏦 Banco BCP / BBVA" }
    ];

    const summaryLines = freshCart.items.map(row => {
      const p = CATALOG[row.id];
      return p ? `<div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px;"><span>${row.qty}× ${isEn ? p.name_en : p.name_es}</span><strong>$${(p.usd * row.qty).toLocaleString("en-US")}</strong></div>` : "";
    }).join("");

    modal.innerHTML = `
      <div class="mtb-co-card">
        <div class="mtb-co-head">
          <div>
            <div style="font-size:11px; color:#4ADE80; font-weight:800; letter-spacing:0.6px;">MTB PONGO DE MAENIQUE 2027 · CHECKOUT</div>
            <h3 style="margin:2px 0 0 0; font-size:18px; font-weight:900; color:#fff;">${isEn ? "Complete Registration & Payment" : "Finalizar Compra e Inscripción"}</h3>
          </div>
          <button type="button" id="mtb-co-close" style="background:none;border:none;color:#fff;font-size:22px;cursor:pointer;">✕</button>
        </div>

        <div id="mtb-co-body" class="mtb-co-grid">
          <!-- Columna 1: Resumen + Datos del Corredor -->
          <div style="display:grid; gap:12px; align-content:start;">
            <div style="background:#F0FDF4; border:1px solid #86EFAC; border-radius:12px; padding:12px 14px;">
              <div style="font-size:11px; font-weight:800; color:#166534; text-transform:uppercase; margin-bottom:6px;">
                ${isEn ? "Order Summary" : "Resumen del Pedido"}
              </div>
              ${summaryLines}
              ${totals.promo6x5Usd > 0 ? `<div style="display:flex;justify-content:space-between;font-size:11.5px;color:#166534;font-weight:700;"><span>Promo 6×5</span><span>−$${totals.promo6x5Usd} USD</span></div>` : ""}
              ${totals.couponUsd > 0 ? `<div style="display:flex;justify-content:space-between;font-size:11.5px;color:#166534;font-weight:700;"><span>${isEn ? "Club Coupon" : "Cupón Club"}</span><span>−$${totals.couponUsd} USD</span></div>` : ""}
              <div style="border-top:1px solid #BBF7D0; margin-top:8px; padding-top:8px; display:flex; justify-content:space-between; font-size:16px; font-weight:900; color:#111827;">
                <span>Total</span>
                <span>$${totals.finalUsd.toLocaleString("en-US")} USD <span style="font-size:11.5px;color:#4B5563;">(S/ ${totals.finalPen})</span></span>
              </div>
            </div>

            <div style="display:flex; justify-content:space-between; align-items:center;">
              <strong style="font-size:13px; color:#111827;">1. ${isEn ? "Rider Details" : "Datos del Corredor"}</strong>
              <button type="button" id="mtb-co-autofill" style="background:#FEF3C7; color:#92400E; border:1px solid #F59E0B; border-radius:6px; padding:4px 9px; font-size:11px; font-weight:700; cursor:pointer;">⚡ ${isEn ? "Auto-Fill Demo" : "Autocompletar Demo"}</button>
            </div>

            <div class="mtb-field"><label>${isEn ? "Full Name *" : "Nombre Completo *"}</label><input id="mtb-co-name" type="text" placeholder="${isEn ? "e.g. Alex Carter" : "Ej. Carlos Quispe"}" /></div>
            <div class="mtb-grid-2">
              <div class="mtb-field"><label>Email *</label><input id="mtb-co-email" type="email" placeholder="rider@email.com" /></div>
              <div class="mtb-field"><label>WhatsApp *</label><input id="mtb-co-wa" type="text" placeholder="+51 984 000 000" /></div>
            </div>
            <div class="mtb-grid-2">
              <div class="mtb-field"><label>${isEn ? "Country" : "País"}</label><input id="mtb-co-country" type="text" value="${isEn ? "United States" : "Perú"}" /></div>
              <div class="mtb-field"><label>${isEn ? "Jersey Size" : "Talla Jersey"}</label>
                <select id="mtb-co-size"><option>M</option><option>S</option><option>L</option><option>XL</option><option>XS</option></select>
              </div>
            </div>
            <div class="mtb-field"><label>${isEn ? "Race Division *" : "Categoría Oficial *"}</label>
              <select id="mtb-co-cat">${cats.map(c => `<option value="${c.nombre}">${c.nombre}</option>`).join("")}</select>
            </div>
          </div>

          <!-- Columna 2: Pasarelas de Pago Interactivas (6 Métodos) -->
          <div style="display:grid; gap:12px; align-content:start;">
            <strong style="font-size:13px; color:#111827;">2. ${isEn ? "Select Payment Method (6 Demo Gateways)" : "Elige tu Medio de Pago (Demo 6 Pasarelas)"}</strong>
            <div class="mtb-pm-tabs">
              ${pmTabs.map(pm => `<button type="button" class="mtb-pm-tab ${pm.id === activePm ? "active" : ""}" data-pm="${pm.id}">${pm.label}</button>`).join("")}
            </div>

            <div id="mtb-pm-panel" style="background:#F9FAFB; border:1px solid #D1D5DB; border-radius:12px; padding:14px;"></div>

            <div id="mtb-co-err" style="font-size:12px; font-weight:700; color:#B91C1C;"></div>

            <button type="button" id="mtb-co-pay-btn" class="mtb-btn-primary" style="padding:14px; font-size:14.5px;">
              🔒 ${isEn ? `Pay $${totals.finalUsd.toLocaleString("en-US")} USD Securely →` : `Confirmar y Pagar $${totals.finalUsd.toLocaleString("en-US")} USD →`}
            </button>
            <div style="font-size:11px; color:#6B7280; text-align:center;">
              🛡️ ${isEn ? "Interactive demo checkout · Assigns official Bib Number & syncs to Admin CRM" : "Checkout interactivo demo · Emite Dorsal Oficial y sincroniza con el Panel Admin"}
            </div>
          </div>
        </div>
      </div>
    `;

    modal.classList.add("open");

    const pmPanel = modal.querySelector("#mtb-pm-panel");
    const payBtn = modal.querySelector("#mtb-co-pay-btn");

    function renderPmPanel() {
      modal.querySelectorAll(".mtb-pm-tab").forEach(b => b.classList.toggle("active", b.dataset.pm === activePm));

      if (activePm === "stripe" || activePm === "card") {
        const isStripe = activePm === "stripe";
        pmPanel.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
            <span style="font-size:12px; font-weight:800; color:${isStripe ? "#4F46E5" : "#1E3A8A"};">
              ${isStripe ? "⚡ Stripe Checkout Express (3D-Secure)" : "💳 Visa & Mastercard Direct"}
            </span>
            <div style="display:flex; gap:5px; font-size:10px; font-weight:900;">
              <span id="mtb-badge-visa" style="background:#1A1F71;color:#fff;padding:2px 7px;border-radius:4px;">VISA</span>
              <span id="mtb-badge-mc" style="background:#EB001B;color:#fff;padding:2px 7px;border-radius:4px;">MASTERCARD</span>
            </div>
          </div>
          <div style="display:flex; gap:6px; margin-bottom:8px; flex-wrap:wrap;">
            <button type="button" id="mtb-fill-visa" class="mtb-mini-pill">Test Visa 4242</button>
            <button type="button" id="mtb-fill-mc" class="mtb-mini-pill">Test Mastercard 5555</button>
          </div>
          <div class="mtb-field" style="margin-bottom:8px;">
            <label>${isEn ? "Card Number" : "Número de Tarjeta"} <span id="mtb-card-brand" style="color:#166534;">(Visa)</span></label>
            <input id="mtb-card-num" type="text" value="4242 4242 4242 4242" />
          </div>
          <div class="mtb-grid-2">
            <div class="mtb-field"><label>${isEn ? "Expiry (MM/YY)" : "Vencimiento"}</label><input id="mtb-card-exp" type="text" value="12/29" /></div>
            <div class="mtb-field"><label>CVC / CVV</label><input id="mtb-card-cvc" type="text" value="424" /></div>
          </div>
        `;
        const numEl = pmPanel.querySelector("#mtb-card-num");
        const brandEl = pmPanel.querySelector("#mtb-card-brand");
        const detectBrand = () => {
          const digits = (numEl.value || "").replace(/\s+/g, "");
          brandEl.textContent = digits.startsWith("5") ? "(Mastercard)" : "(Visa)";
        };
        numEl.addEventListener("input", detectBrand);
        pmPanel.querySelector("#mtb-fill-visa").addEventListener("click", () => { numEl.value = "4242 4242 4242 4242"; detectBrand(); });
        pmPanel.querySelector("#mtb-fill-mc").addEventListener("click", () => { numEl.value = "5555 4444 3333 2222"; detectBrand(); });
        payBtn.textContent = isEn
          ? `🔒 Pay $${totals.finalUsd.toLocaleString("en-US")} USD via ${isStripe ? "Stripe" : "Visa / Mastercard"} →`
          : `🔒 Pagar $${totals.finalUsd.toLocaleString("en-US")} USD con ${isStripe ? "Stripe" : "Visa / Mastercard"} →`;
      } else if (activePm === "paypal") {
        pmPanel.innerHTML = `
          <div style="background:#EFF6FF; border:1px solid #93C5FD; border-radius:10px; padding:12px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
              <strong style="color:#003087; font-size:15px;">PayPal <span style="color:#0079C1;">Checkout</span></strong>
              <span style="background:#FFC439; color:#111827; padding:3px 9px; border-radius:999px; font-size:10.5px; font-weight:800;">Buyer Protection</span>
            </div>
            <p style="font-size:12px; color:#1E3A8A; margin:0 0 10px 0;">
              ${isEn ? `Instant international USD charge of $${totals.finalUsd.toLocaleString("en-US")} USD with PayPal balance or linked card.` : `Cobro internacional inmediato en dólares ($${totals.finalUsd.toLocaleString("en-US")} USD) con saldo PayPal o tarjeta vinculada.`}
            </p>
            <div class="mtb-field"><label>PayPal Email</label><input id="mtb-pp-email" type="email" value="cyclist.paypal@example.com" /></div>
          </div>
        `;
        payBtn.textContent = isEn
          ? `🅿️ Approve & Pay $${totals.finalUsd.toLocaleString("en-US")} USD with PayPal →`
          : `🅿️ Aprobar y Pagar $${totals.finalUsd.toLocaleString("en-US")} USD con PayPal →`;
      } else if (activePm === "pix") {
        const pixKey = `00020126580014BR.GOV.BCB.PIX0136mtbpongo2027-brl-${totals.finalBrl.toFixed(0)}5802BR`;
        pmPanel.innerHTML = `
          <div style="display:flex; gap:14px; align-items:center; flex-wrap:wrap;">
            <div>${qrSvgHtml("QR PIX", "#008080")}</div>
            <div style="flex:1; min-width:190px;">
              <div style="font-size:13px; font-weight:900; color:#0F766E;">🇧🇷 PIX Instantâneo (Brasil)</div>
              <div style="font-size:18px; font-weight:900; color:#111827; margin:4px 0;">R$ ${totals.finalBrl.toFixed(2)} BRL <span style="font-size:11px; color:#6B7280;">($${totals.finalUsd} USD)</span></div>
              <div style="font-size:11px; color:#374151; margin-bottom:8px;">${isEn ? "Scan with any Brazilian banking app (Nubank, Itaú, Bradesco) or copy PIX Copia e Cola:" : "Escanea con Nubank / Itaú / Bradesco o copia el código PIX Copia e Cola:"}</div>
              <div style="display:flex; gap:6px;">
                <input id="mtb-pix-code" readonly value="${pixKey}" style="flex:1; font-size:10.5px; padding:6px; border:1px solid #99F6E4; border-radius:6px; background:#fff;" />
                <button type="button" id="mtb-pix-copy" style="background:#0F766E; color:#fff; border:none; border-radius:6px; padding:6px 10px; font-size:11px; font-weight:700; cursor:pointer;">📋</button>
              </div>
              <div id="mtb-pix-msg" style="font-size:11px; color:#0F766E; font-weight:700; margin-top:4px;"></div>
            </div>
          </div>
        `;
        pmPanel.querySelector("#mtb-pix-copy").addEventListener("click", () => {
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(pixKey).catch(() => {});
          pmPanel.querySelector("#mtb-pix-msg").textContent = "✅ PIX Copia e Cola copiado!";
        });
        payBtn.textContent = isEn
          ? `✅ Confirm PIX Payment (R$ ${totals.finalBrl.toFixed(2)} BRL) →`
          : `✅ Confirmar Pago PIX (R$ ${totals.finalBrl.toFixed(2)} BRL) →`;
      } else if (activePm === "yape") {
        pmPanel.innerHTML = `
          <div style="display:flex; gap:14px; align-items:center; flex-wrap:wrap; background:#FAF5FF; border:1px solid #D8B4FE; padding:12px; border-radius:10px;">
            <div>${qrSvgHtml("QR Yape", "#742284")}</div>
            <div style="flex:1; min-width:190px;">
              <div style="font-size:13px; font-weight:900; color:#742284;">💜 Yape Oficial · Perú</div>
              <div style="font-size:19px; font-weight:900; color:#111827; margin:3px 0;">S/ ${totals.finalPen.toLocaleString("en-US")}.00 PEN <span style="font-size:11px;color:#6B7280;">($${totals.finalUsd} USD)</span></div>
              <div style="font-size:11.5px; color:#4C1D95; margin-bottom:8px;">
                ${isEn ? "Send Yape to" : "Yapea al número oficial"} <strong>+51 913 642 185</strong> ${isEn ? "and enter the 6-digit approval code:" : "e ingresa tu código de aprobación:"}
              </div>
              <div class="mtb-field"><label>${isEn ? "Yape Approval Code (6 digits)" : "Código de Aprobación Yape"}</label><input id="mtb-yape-code" type="text" value="482910" /></div>
            </div>
          </div>
        `;
        payBtn.textContent = isEn
          ? `💜 Verify Yape S/ ${totals.finalPen.toLocaleString("en-US")}.00 PEN →`
          : `💜 Verificar Yape S/ ${totals.finalPen.toLocaleString("en-US")}.00 PEN →`;
      } else {
        pmPanel.innerHTML = `
          <div style="font-size:12px; font-weight:800; color:#111827; margin-bottom:8px;">
            🏦 ${isEn ? "Official Bank Accounts (BCP & BBVA Peru)" : "Cuentas Bancarias Oficiales (BCP y BBVA Perú)"}
          </div>
          <div style="display:grid; gap:6px; margin-bottom:10px;">
            ${BANK_ACCOUNTS.map(b => `
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; background:#fff; border:1px solid #E5E7EB; border-radius:8px; padding:7px 9px; font-size:11px;">
                <div><strong>${b.bank} ${b.curr}:</strong> ${b.acc}${b.cci ? `<br><span style="color:#6B7280;">CCI: ${b.cci}</span>` : ""}</div>
                <button type="button" class="mtb-bank-cp" data-acc="${b.acc}" style="background:#111827; color:#fff; border:none; border-radius:5px; padding:4px 8px; font-size:10.5px; font-weight:700; cursor:pointer;">${isEn ? "Copy" : "Copiar"}</button>
              </div>
            `).join("")}
          </div>
          <div class="mtb-grid-2">
            <div class="mtb-field"><label>${isEn ? "Bank" : "Banco"}</label><select id="mtb-bank-sel"><option>BCP Soles</option><option>BCP Dólares</option><option>BBVA Soles</option><option>BBVA Dólares</option></select></div>
            <div class="mtb-field"><label>${isEn ? "Operation / Voucher #" : "N.º de Operación"}</label><input id="mtb-bank-op" type="text" value="OP-774920" /></div>
          </div>
        `;
        pmPanel.querySelectorAll(".mtb-bank-cp").forEach(btn => {
          btn.addEventListener("click", () => {
            if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(btn.dataset.acc).catch(() => {});
            btn.textContent = "✓";
          });
        });
        payBtn.textContent = isEn
          ? `🏦 Register Bank Transfer ($${totals.finalUsd} USD) →`
          : `🏦 Registrar Depósito Bancario ($${totals.finalUsd} USD) →`;
      }
    }

    renderPmPanel();

    modal.querySelector("#mtb-co-close").addEventListener("click", () => modal.classList.remove("open"));
    modal.querySelectorAll(".mtb-pm-tab").forEach(b => {
      b.addEventListener("click", () => { activePm = b.dataset.pm; renderPmPanel(); });
    });
    modal.querySelector("#mtb-co-autofill").addEventListener("click", () => {
      modal.querySelector("#mtb-co-name").value = isEn ? "Alex Carter (Demo)" : "Lucía Mendoza (Demo)";
      modal.querySelector("#mtb-co-email").value = isEn ? "alex.carter@mtbtrail.com" : "lucia.mendoza@cuscomtb.pe";
      modal.querySelector("#mtb-co-wa").value = "+51 984 551 209";
    });

    payBtn.addEventListener("click", () => {
      const name = (modal.querySelector("#mtb-co-name").value || "").trim();
      const email = (modal.querySelector("#mtb-co-email").value || "").trim();
      const wa = (modal.querySelector("#mtb-co-wa").value || "").trim();
      const country = (modal.querySelector("#mtb-co-country").value || "Perú").trim();
      const catName = modal.querySelector("#mtb-co-cat").value;
      const errBox = modal.querySelector("#mtb-co-err");

      if (!name || !email || !wa) {
        errBox.textContent = isEn
          ? "Please enter Full Name, Email, and WhatsApp (or click Auto-Fill Demo)."
          : "Completa Nombre, Correo y WhatsApp (o pulsa Autocompletar Demo).";
        return;
      }
      errBox.textContent = "";
      payBtn.disabled = true;
      payBtn.textContent = isEn ? "⏳ Verifying payment gateway..." : "⏳ Verificando pasarela de pago...";

      setTimeout(() => {
        const orderId = "ORD-2027-" + String(Math.floor(1000 + Math.random() * 9000));
        const catIdx = cats.findIndex(c => c.nombre === catName);
        const catObj = cats[catIdx >= 0 ? catIdx : 0] || { prefijo: "EL", ocupados: 20, aforo: 40, rango_dorsal: "101-140" };
        const baseStart = parseInt(String(catObj.rango_dorsal || "101").split("-")[0], 10) || 101;
        const dorsal = `${catObj.prefijo || "MTB"}-${baseStart + (catObj.ocupados || 1) + 1}`;
        catObj.ocupados = Math.min(catObj.aforo || 40, (catObj.ocupados || 0) + totals.raceQty);
        saveJSON(CAT_KEY, cats);

        const inscritos = loadJSON(INS_KEY, (window.MTB_PONGO_DATA && window.MTB_PONGO_DATA.inscritosSeed) || []);
        const pmLabel = pmTabs.find(x => x.id === activePm)?.label || activePm;
        inscritos.unshift({
          dorsal,
          nombre: name,
          email,
          whatsapp: wa,
          pais: country,
          ciudad: country,
          categoria: catObj.nombre || catName,
          tarifa: `${pmLabel} ($${totals.finalUsd} USD)`,
          monto: totals.finalUsd,
          club: freshCart.coupon || "Web Checkout",
          cupon: freshCart.coupon || "-",
          estado_pago: activePm === "bank" ? "VERIFICANDO DEPÓSITO" : "CONFIRMADO",
          fecha: new Date().toISOString().slice(0, 10)
        });
        saveJSON(INS_KEY, inscritos);

        const events = loadJSON(ANALYTICS_KEY, []);
        events.unshift({
          id: Date.now(),
          event: "purchase_demo",
          page: window.location.pathname,
          ts: new Date().toISOString(),
          utms: { utm_source: "cart_" + activePm, utm_campaign: "checkout_2027" },
          payload: { orderId, dorsal, amount_usd: totals.finalUsd }
        });
        saveJSON(ANALYTICS_KEY, events.slice(0, 200));

        // Clear cart cleanly
        saveCart({ items: [], coupon: "" });

        const coBody = modal.querySelector("#mtb-co-body");
        coBody.style.gridTemplateColumns = "1fr";
        coBody.innerHTML = `
          <div style="text-align:center; padding:12px 6px;">
            <div style="font-size:44px; margin-bottom:6px;">🏅</div>
            <span style="display:inline-block; background:#ECFDF5; color:#166534; padding:4px 12px; border-radius:999px; font-size:11px; font-weight:800; border:1px solid #86EFAC;">
              ${isEn ? "PAYMENT & REGISTRATION CONFIRMED" : "PAGO E INSCRIPCIÓN CONFIRMADOS"}
            </span>
            <h3 style="margin:10px 0 6px 0; font-size:22px; font-weight:900; color:#111827;">${isEn ? "Welcome to MTB Pongo de Maenique 2027!" : "¡Bienvenido al MTB Pongo de Maenique 2027!"}</h3>
            <p style="font-size:13px; color:#4B5563; max-width:540px; margin:0 auto 14px auto;">
              ${isEn ? `Order <strong>${orderId}</strong> processed via <strong>${pmLabel}</strong>. Synced automatically to Admin Panel.` : `Pedido <strong>${orderId}</strong> procesado mediante <strong>${pmLabel}</strong> y registrado automáticamente en el Panel Administrador.`}
            </p>
            <div style="max-width:440px; margin:0 auto 16px auto; background:#F9FAFB; border:2px dashed #2D9236; border-radius:14px; padding:16px;">
              <div style="font-size:11px; color:#6B7280; font-weight:700;">${isEn ? "OFFICIAL RACE BIB ASSIGNED" : "DORSAL OFICIAL ASIGNADO"}</div>
              <div style="font-size:36px; font-weight:900; color:#111827; background:#FDE047; display:inline-block; padding:4px 18px; border-radius:8px; border:2px solid #111827; margin:6px 0;">${dorsal}</div>
              <div style="font-size:13px; font-weight:700; color:#1F2937;">${name} · ${catObj.nombre || catName}</div>
              <div style="font-size:12px; color:#166534; font-weight:700; margin-top:4px;">Total: $${totals.finalUsd.toLocaleString("en-US")} USD (S/ ${totals.finalPen})</div>
            </div>
            <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
              <button type="button" onclick="window.print()" class="btn-xs dark" style="padding:10px 14px;">🖨️ ${isEn ? "Print Receipt" : "Imprimir Comprobante"}</button>
              <a target="_blank" href="https://wa.me/51913642185?text=${encodeURIComponent(`Hola, completé mi pedido ${orderId} (Dorsal ${dorsal}) vía ${pmLabel} por $${totals.finalUsd} USD.`)}" class="btn-xs" style="padding:10px 14px;">💬 WhatsApp Oficial</a>
              <a href="/admin-demo/?tab=inscritos" class="btn-xs gold" style="padding:10px 14px;">📊 ${isEn ? "View in Admin CRM →" : "Ver en Panel Admin →"}</a>
            </div>
          </div>
        `;
      }, 650);
    });
  }

  function injectCustomHeaderCartButton() {
    const bikeSvg = `<svg width="18" height="14" viewBox="0 0 640 512" fill="currentColor" aria-hidden="true"><path d="M400 96a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM352 160H256L208 256H128c-70.7 0-128 57.3-128 128s57.3 128 128 128 128-57.3 128-128c0-11.3-1.5-22.3-4.2-32.7l79.4 0c23.7 0 45.4-13.4 56-34.6L384 224h64c-35.3 0-64 28.7-64 64s28.7 64 64 64v32c-53 0-96-43-96-96h-16l-64 128H128c-35.3 0-64-28.7-64-64s28.7-64 64-64h51.8l51.9-103.8C241.5 130.4 261.2 120 282.5 120H352c17.7 0 32 14.3 32 32s-14.3 32-32 32zm160 224a64 64 0 1 1 0-128 64 64 0 1 1 0 128zm0-192c-70.7 0-128 57.3-128 128s57.3 128 128 128 128-57.3 128-128-57.3-128-128-128zM128 448a64 64 0 1 1 0-128 64 64 0 1 1 0 128z"/></svg>`;
    const aria = getLang() === "en" ? "Open Race Cart" : "Abrir Carrito";

    const ctrls = document.querySelector(".mtb-hdr-mob-controls");
    if (ctrls && !document.getElementById("mtb-custom-cart-btn")) {
      const btn = document.createElement("button");
      btn.id = "mtb-custom-cart-btn";
      btn.type = "button";
      btn.setAttribute("data-i18n-skip", "1");
      btn.setAttribute("aria-label", aria);
      btn.innerHTML = `${bikeSvg}<span id="mtb-custom-cart-qty">0</span>`;
      btn.addEventListener("click", openDrawer);
      ctrls.insertBefore(btn, ctrls.firstChild);
    }

    const wpMobRow = document.querySelector(".elementor-22 .elementor-element-a9f0697");
    if (wpMobRow && !document.getElementById("mtb-wp-mob-cart-btn")) {
      const mbtn = document.createElement("button");
      mbtn.id = "mtb-wp-mob-cart-btn";
      mbtn.type = "button";
      mbtn.setAttribute("data-i18n-skip", "1");
      mbtn.setAttribute("aria-label", aria);
      mbtn.innerHTML = `${bikeSvg}<span id="mtb-wp-mob-cart-qty">0</span>`;
      mbtn.addEventListener("click", openDrawer);
      const langSw = document.getElementById("mtb-header-lang-switch-mobile");
      wpMobRow.insertBefore(mbtn, langSw || wpMobRow.firstChild);
    }
  }

  function enhanceCartAndCheckoutPages() {
    const path = window.location.pathname;
    if (!path.startsWith("/carrito") && !path.startsWith("/finalizar-compra")) return;
    const host = document.querySelector(".woocommerce, .entry-content, main");
    if (!host || document.getElementById("mtb-page-cart-bridge")) return;
    const isEn = getLang() === "en";
    const card = document.createElement("div");
    card.id = "mtb-page-cart-bridge";
    card.setAttribute("data-i18n-skip", "1");
    card.innerHTML = `
      <div style="background:#ECFDF5; border:2px solid #2D9236; border-radius:14px; padding:18px 20px; margin:18px 0; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
        <div>
          <strong style="font-size:15px; color:#166534;">🛒 ${isEn ? "Interactive 2027 Checkout Ready (Stripe, Visa/MC, PayPal, PIX, Yape & BCP/BBVA)" : "Carrito & Pasarela Demo Activa (Stripe, Visa/MC, PayPal, PIX, Yape y Bancos)"}</strong>
          <div style="font-size:12.5px; color:#374151; margin-top:3px;">${isEn ? "Open your Race Cart drawer or proceed straight to multi-gateway checkout below." : "Abre tu carrito o pasa directo a elegir entre los 6 medios de pago habilitados."}</div>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" id="mtb-pb-open" class="btn-xs dark" style="padding:10px 14px;">🚴 ${isEn ? "Open Cart" : "Ver Carrito"}</button>
          <button type="button" id="mtb-pb-pay" class="btn-xs" style="padding:10px 16px;">💳 ${isEn ? "Pay Now (6 Methods) →" : "Ir al Pago (6 Métodos) →"}</button>
        </div>
      </div>
    `;
    host.insertBefore(card, host.firstChild);
    card.querySelector("#mtb-pb-open").addEventListener("click", openDrawer);
    card.querySelector("#mtb-pb-pay").addEventListener("click", () => openCheckoutModal("stripe"));
  }

  function wireGlobalEvents() {
    // Capture click on Elementor Bicycle Cart button + any product Buy / Add-to-cart link
    document.addEventListener("click", (e) => {
      const cartBtn = e.target.closest(".elementor-menu-cart__toggle_button");
      if (cartBtn) {
        e.preventDefault();
        e.stopImmediatePropagation();
        openDrawer();
        return;
      }

      const addLink = e.target.closest("a.add_to_cart_button, button.add_to_cart_button, a[href*='add-to-cart=']");
      if (addLink) {
        e.preventDefault();
        e.stopImmediatePropagation();
        let pid = addLink.getAttribute("data-product_id") || "";
        const href = addLink.getAttribute("href") || "";
        if (!pid && href.includes("add-to-cart=")) {
          const m = href.match(/add-to-cart=(\d+)/);
          if (m) pid = m[1];
        }
        if (pid === "158") pid = "353";
        addItem(pid || "353", 1);
      }
    }, true);

    // Intercept single-product form submit on /producto/* pages
    document.addEventListener("submit", (e) => {
      const form = e.target.closest("form.cart");
      if (!form) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      const btn = form.querySelector("button[name='add-to-cart']");
      const qtyIn = form.querySelector("input.qty");
      const pid = (btn && btn.value) || "353";
      const qty = (qtyIn && qtyIn.value) || "1";
      addItem(pid, qty);
    }, true);
  }

  document.addEventListener("DOMContentLoaded", () => {
    ensureUI();
    injectCustomHeaderCartButton();
    enhanceCartAndCheckoutPages();
    syncHeaderBadges();
  });

  wireGlobalEvents();
  window.MTBCart = { addItem, openDrawer, openCheckoutModal, loadCart };
})();
