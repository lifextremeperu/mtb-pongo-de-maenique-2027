/* ==========================================================================
   MTB Pongo de Maenique · Motor Frontend, Idioma ES/EN y Asistente Especialista (2027)
   100 % Cliente / localStorage Demo (sin backend real hasta Fase 2)
   ========================================================================== */
(function () {
  "use strict";

  const DATA = window.MTB_PONGO_DATA || {};
  const KEYS = {
    LEADS: "mtb_leads_2027",
    INSCRITOS: "mtb_inscritos_2027",
    CATEGORIAS: "mtb_categorias_state_2027",
    ANALYTICS: "mtb_analytics_2027",
    AGENCIAS: "mtb_agencias_state_2027",
    CLUBES: "mtb_clubes_state_2027",
    B2B_LEADS: "mtb_b2b_auspiciadores_2027",
    LANG: "mtb_lang_2027",
    COOKIES: "mtb_cookies_ok_2027",
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {}
  }

  function getLang() {
    return localStorage.getItem(KEYS.LANG) || "es";
  }

  function isAdminPage() {
    return window.location.pathname.startsWith("/admin-demo");
  }

  function getUTMs() {
    const p = new URLSearchParams(window.location.search);
    return {
      utm_source: p.get("utm_source") || "directo",
      utm_medium: p.get("utm_medium") || "web",
      utm_campaign: p.get("utm_campaign") || "pongo_2027",
      landing_page: window.location.pathname,
    };
  }

  function trackEvent(eventName, payload) {
    const list = loadJSON(KEYS.ANALYTICS, []);
    const item = {
      id: Date.now(),
      event: eventName,
      page: window.location.pathname,
      ts: new Date().toISOString(),
      utms: getUTMs(),
      payload: payload || {},
    };
    list.unshift(item);
    saveJSON(KEYS.ANALYTICS, list.slice(0, 200));
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: eventName, ...item });
  }

  function initSeeds() {
    if (!localStorage.getItem(KEYS.INSCRITOS) && DATA.inscritosSeed) {
      saveJSON(KEYS.INSCRITOS, DATA.inscritosSeed);
    }
    if (!localStorage.getItem(KEYS.CATEGORIAS) && DATA.categorias11) {
      saveJSON(KEYS.CATEGORIAS, DATA.categorias11);
    }
    if (!localStorage.getItem(KEYS.LEADS)) {
      saveJSON(KEYS.LEADS, [
        {
          id: 1,
          nombre: "Sebastián Paredes",
          email: "sparedes@mtblima.pe",
          whatsapp: "+51 987 654 321",
          pais: "Perú",
          categoria: "Varones 30–39 (Master A)",
          origen: "Lista Prioritaria Portada",
          utm_source: "instagram_ads",
          utm_campaign: "preventa_2027",
          ts: "2026-11-27T16:10:00",
        },
        {
          id: 2,
          nombre: "Hannah Becker",
          email: "hannah.becker@alpineride.de",
          whatsapp: "+49 170 4419201",
          pais: "Alemania",
          categoria: "Damas Abierto (+18)",
          origen: "Asistente Virtual MTB (EN)",
          utm_source: "google_organic",
          utm_campaign: "megantoni_guide",
          ts: "2026-11-28T09:15:00",
        },
      ]);
    }
    if (!localStorage.getItem(KEYS.AGENCIAS) && DATA.agencias100) {
      saveJSON(KEYS.AGENCIAS, DATA.agencias100);
    }
    if (!localStorage.getItem(KEYS.CLUBES) && DATA.clubes25) {
      saveJSON(KEYS.CLUBES, DATA.clubes25);
    }
  }

  /* ---------- 1. SELECTOR ES/EN INTEGRADO EN HEADER VERDE NATIVO Y ADMIN ---------- */
  function createLangSwitch(id) {
    const lang = getLang();
    const wrap = document.createElement("div");
    wrap.id = id;
    wrap.className = "mtb-lang-switch";
    wrap.setAttribute("data-i18n-skip", "1");
    wrap.innerHTML = `
      <button type="button" data-mtb-lang="es" class="${lang === "es" ? "active" : ""}">ES</button>
      <button type="button" data-mtb-lang="en" class="${lang === "en" ? "active" : ""}">EN</button>
    `;
    wrap.querySelectorAll("[data-mtb-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        localStorage.setItem(KEYS.LANG, btn.getAttribute("data-mtb-lang"));
        window.location.reload();
      });
    });
    return wrap;
  }

  function enhanceHeaderNav() {
    // Panel de administración (/admin-demo/)
    const admActions = document.querySelector(".adm-header > div:last-child");
    if (admActions && !document.getElementById("mtb-header-lang-switch")) {
      admActions.insertBefore(createLangSwitch("mtb-header-lang-switch"), admActions.firstChild);
    }
    if (isAdminPage()) return;

    // Desktop WordPress header (.elementor-element-2cc4819)
    const desktopRow = document.querySelector(".elementor-22 .elementor-element-2cc4819");
    if (desktopRow && !document.getElementById("mtb-header-lang-switch")) {
      desktopRow.appendChild(createLangSwitch("mtb-header-lang-switch"));
    }

    // Mobile WordPress header (.elementor-element-a9f0697)
    const mobileRow = document.querySelector(".elementor-22 .elementor-element-a9f0697");
    if (mobileRow && !document.getElementById("mtb-header-lang-switch-mobile")) {
      mobileRow.insertBefore(createLangSwitch("mtb-header-lang-switch-mobile"), mobileRow.firstChild);
    }

    // Headers personalizados (/blog/, /clubes/, /auspiciadores/, legales) con botón móvil ☰
    const customHdr = document.querySelector(".mtb-hdr");
    const customNav = document.querySelector(".mtb-hdr nav");
    if (customHdr && customNav && !document.getElementById("mtb-header-lang-switch")) {
      const ctrls = document.createElement("div");
      ctrls.className = "mtb-hdr-mob-controls";
      ctrls.setAttribute("data-i18n-skip", "1");
      ctrls.appendChild(createLangSwitch("mtb-header-lang-switch"));
      const mobBtn = document.createElement("button");
      mobBtn.type = "button";
      mobBtn.className = "mtb-hdr-mob-btn";
      mobBtn.setAttribute("aria-label", getLang() === "en" ? "Menu" : "Menú");
      mobBtn.textContent = "☰";
      mobBtn.addEventListener("click", () => {
        customNav.classList.toggle("open");
        mobBtn.textContent = customNav.classList.contains("open") ? "✕" : "☰";
      });
      ctrls.appendChild(mobBtn);
      customHdr.insertBefore(ctrls, customNav);
    }
  }

  /* ---------- 2. COUNTDOWN, CONTADORES Y MOTOR DE TRADUCCIÓN INTEGRAL ES/EN ---------- */
  function setupFullI18nEngine() {
    const lang = getLang();
    document.documentElement.lang = lang;
    if (lang !== "en" || !window.MTB_I18N_EN) return;

    const dict = window.MTB_I18N_EN;
    const exact = dict.exact || {};
    const exactLower = Object.create(null);
    for (const [k, v] of Object.entries(exact)) {
      exactLower[k.toLowerCase()] = v;
    }
    const compiledPatterns = (dict.patterns || []).map(([pat, rep]) => [
      new RegExp(pat, pat.startsWith("^") ? "" : "g"),
      rep,
    ]);
    const imageRules = dict.images || [];
    const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "CODE", "PRE", "TEXTAREA"]);

    function translateStr(raw) {
      const m = String(raw || "").match(/^(\s*)([\s\S]*?)(\s*)$/);
      if (!m || !m[2]) return raw;
      const lead = m[1];
      const coreRaw = m[2];
      const trail = m[3];
      const core = coreRaw.replace(/\s+/g, " ").trim();
      if (core.length <= 1) return raw;

      if (Object.prototype.hasOwnProperty.call(exact, core)) {
        return lead + exact[core] + trail;
      }
      const low = core.toLowerCase();
      if (Object.prototype.hasOwnProperty.call(exactLower, low)) {
        let out = exactLower[low];
        if (core === core.toUpperCase() && /[A-ZÁÉÍÓÚÑ]/.test(core)) {
          out = out.toUpperCase();
        }
        return lead + out + trail;
      }
      let cur = core;
      let changed = false;
      for (let i = 0; i < compiledPatterns.length; i++) {
        const [re, rep] = compiledPatterns[i];
        if (re.test(cur)) {
          cur = cur.replace(re, rep);
          changed = true;
        }
      }
      if (changed && cur !== core) {
        return lead + cur + trail;
      }
      return raw;
    }

    function translateDomTree(root) {
      if (!root) return;
      if (root.nodeType === 1 && (root.hasAttribute("data-i18n-skip") || root.closest("[data-i18n-skip='1']"))) {
        return;
      }

      if (document.title) {
        const nextTitle = translateStr(document.title);
        if (nextTitle !== document.title) document.title = nextTitle;
      }

      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          const p = node.parentElement;
          if (!p) return NodeFilter.FILTER_REJECT;
          if (SKIP_TAGS.has(p.tagName)) return NodeFilter.FILTER_REJECT;
          if (p.closest("[data-i18n-skip='1']")) return NodeFilter.FILTER_REJECT;
          if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        },
      });

      const nodes = [];
      let n;
      while ((n = walker.nextNode())) nodes.push(n);
      for (let i = 0; i < nodes.length; i++) {
        const tn = nodes[i];
        const nextVal = translateStr(tn.nodeValue);
        if (nextVal !== tn.nodeValue) {
          tn.nodeValue = nextVal;
        }
      }

      const els = root.querySelectorAll ? root.querySelectorAll("*") : [];
      for (let i = 0; i < els.length; i++) {
        const el = els[i];
        if (el.hasAttribute("data-i18n-skip") || el.closest("[data-i18n-skip='1']")) continue;

        for (const attr of ["placeholder", "title", "alt", "aria-label"]) {
          const v = el.getAttribute(attr);
          if (v) {
            const tv = translateStr(v);
            if (tv !== v) el.setAttribute(attr, tv);
          }
        }
        if (el.tagName === "INPUT" && ["submit", "button", "reset"].includes((el.type || "").toLowerCase())) {
          const v = el.value;
          if (v) {
            const tv = translateStr(v);
            if (tv !== v) el.value = tv;
          }
        }
        if (el.tagName === "IMG") {
          const src = el.getAttribute("src") || "";
          const dataSrc = el.getAttribute("data-src") || "";
          for (let j = 0; j < imageRules.length; j++) {
            const rule = imageRules[j];
            if ((src && src.includes(rule.match) && !src.includes(rule.enSrc)) || (dataSrc && dataSrc.includes(rule.match) && !dataSrc.includes(rule.enSrc))) {
              el.removeAttribute("loading");
              el.setAttribute("src", rule.enSrc);
              el.removeAttribute("data-src");
              el.removeAttribute("srcset");
              el.removeAttribute("sizes");
            }
          }
        }
      }
    }

    let isTranslating = false;
    let rafPending = false;
    const runPass = () => {
      if (isTranslating) return;
      isTranslating = true;
      try {
        translateDomTree(document.body);
      } finally {
        isTranslating = false;
      }
    };

    runPass();
    setTimeout(runPass, 300);

    const observer = new MutationObserver(() => {
      if (isTranslating || rafPending) return;
      rafPending = true;
      requestAnimationFrame(() => {
        rafPending = false;
        runPass();
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  function runBlockACleanup() {
    const cd = document.querySelector(".elementor-countdown-wrapper");
    if (cd) {
      cd.setAttribute("data-date", "1822824000");
      const targetMs = new Date("2027-10-06T07:00:00-05:00").getTime();
      const updateCd = () => {
        const diff = Math.max(0, targetMs - Date.now());
        const d = Math.floor(diff / 86400000);
        const h = Math.floor((diff % 86400000) / 3600000);
        const m = Math.floor((diff % 3600000) / 60000);
        const s = Math.floor((diff % 60000) / 1000);
        const setTxt = (sel, val) => {
          const el = cd.querySelector(sel);
          if (el) el.textContent = String(val).padStart(2, "0");
        };
        setTxt(".elementor-countdown-days", d);
        setTxt(".elementor-countdown-hours", h);
        setTxt(".elementor-countdown-minutes", m);
        setTxt(".elementor-countdown-seconds", s);
      };
      updateCd();
      setInterval(updateCd, 1000);
    }

    document.querySelectorAll(".elementor-counter-number").forEach((el) => {
      const target = el.getAttribute("data-to-value");
      if (target && (el.textContent.trim() === "0" || el.textContent.trim() === "")) {
        el.textContent = target;
      }
    });
  }

  /* ---------- 3. LISTA PRIORITARIA PORTADA + EXIT INTENT + COOKIES ---------- */
  function injectWaitlistSection() {
    if (isAdminPage()) return;
    if (window.location.pathname !== "/" && window.location.pathname !== "/index.html") return;
    if (document.getElementById("mtb-waitlist-section")) return;
    const hero = document.querySelector(".elementor-element-6dde539");
    if (!hero || !hero.parentNode) return;

    const lang = getLang();
    const enMap = (window.MTB_I18N_EN && window.MTB_I18N_EN.exact) || {};
    const cats = loadJSON(KEYS.CATEGORIAS, DATA.categorias11 || []);
    const opts = cats.map((c) => {
      const lbl = lang === "en" && enMap[c.nombre] ? enMap[c.nombre] : c.nombre;
      return `<option value="${c.nombre}">${lbl}</option>`;
    }).join("");
    const utm = getUTMs();

    const sec = document.createElement("section");
    sec.id = "mtb-waitlist-section";
    sec.setAttribute("data-i18n-skip", "1");
    sec.innerHTML = `
      <div class="mtb-wl-box">
        <div>
          <span class="mtb-wl-tag">${lang === "en" ? "2027 EARLY-BIRD · PRIORITY LIST" : "PREVENTA 2027 · LISTA PRIORITARIA"}</span>
          <h2 class="mtb-wl-title">${lang === "en" ? "Lock in 2027 Early-Bird Access ($490) & Official Route Guide" : "Asegura tu acceso a Preventa 2027 (\$490) y recibe la Guía Oficial de Ruta"}</h2>
          <p class="mtb-wl-sub">${lang === "en"
            ? "Limited spots to preserve the Matsigenka communities and Megantoni sanctuary. Leave your details to receive stage briefings, Early-Bird alerts, and 6x5 team pricing."
            : "Cupos limitados por respeto a las comunidades Matsigenka y al Santuario Nacional de Megantoni. Regístrate en 20 segundos para recibir altimetrías, aviso de cierre de tarifa y beneficio 6x5 para equipos."}</p>
          <ul class="mtb-wl-perks">
            <li>✅ ${lang === "en" ? "Instant Official Route Guide & 2027 Race Rates" : "Envío inmediato con la Guía Oficial de Ruta y Tarifas"}</li>
            <li>✅ ${lang === "en" ? "Priority alert before Early-Bird spots sell out" : "Aviso prioritario antes de que se agoten los cupos de preventa"}</li>
            <li>✅ ${lang === "en" ? "Personal Data Protection compliance (Law N.º 29733)" : "Protección de tus datos personales conforme a la Ley N.º 29733"}</li>
          </ul>
        </div>
        <div class="mtb-wl-form-card">
          <h3 style="margin:0 0 14px 0; font-size:18px; font-weight:800; color:#111827;">${lang === "en" ? "Join the 2027 Priority List" : "Pre-registro Prioritario Edición 2027"}</h3>
          <form id="mtb-wl-form">
            <input type="hidden" name="utm_source" value="${utm.utm_source}" />
            <input type="hidden" name="utm_medium" value="${utm.utm_medium}" />
            <input type="hidden" name="utm_campaign" value="${utm.utm_campaign}" />
            <div class="mtb-grid-2" style="margin-bottom:10px;">
              <div class="mtb-field">
                <label>${lang === "en" ? "Full Name" : "Nombre completo"}</label>
                <input type="text" required name="nombre" placeholder="${lang === "en" ? "e.g. Alex Carter" : "Ej. Diego Quispe"}" />
              </div>
              <div class="mtb-field">
                <label>Email</label>
                <input type="email" required name="email" placeholder="${lang === "en" ? "rider@example.com" : "corredor@ejemplo.com"}" />
              </div>
            </div>
            <div class="mtb-grid-2" style="margin-bottom:10px;">
              <div class="mtb-field">
                <label>WhatsApp</label>
                <input type="text" required name="whatsapp" placeholder="+51 984 000 000" />
              </div>
              <div class="mtb-field">
                <label>${lang === "en" ? "Country" : "País"}</label>
                <input type="text" required name="pais" value="${lang === "en" ? "United States / Peru" : "Perú"}" />
              </div>
            </div>
            <div class="mtb-field" style="margin-bottom:12px;">
              <label>${lang === "en" ? "Target Category" : "Categoría de interés"}</label>
              <select name="categoria">${opts}</select>
            </div>
            <label style="display:flex; align-items:flex-start; gap:8px; font-size:11.5px; color:#4B5563; margin-bottom:14px; cursor:pointer;">
              <input type="checkbox" required style="margin-top:2px;" />
              <span>${lang === "en"
                ? "I authorize MTB Pongo de Maenique to send me race updates by Email and WhatsApp (Law 29733)."
                : "Acepto recibir información de tarifas, rutas y cupos por correo y WhatsApp conforme a la Política de Privacidad (Ley N.º 29733)."}</span>
            </label>
            <button type="submit" class="mtb-btn-primary">${lang === "en" ? "GET PRIORITY ACCESS & ROUTE GUIDE →" : "QUIERO MI ACCESO PRIORITARIO 2027 →"}</button>
          </form>
          <div id="mtb-wl-thanks" style="display:none; padding:14px; background:#ECFDF5; border:1px solid #2D9236; border-radius:10px; margin-top:12px;">
            <strong style="color:#166534;">✅ ${lang === "en" ? "You're on our 2027 Priority List!" : "¡Listo! Quedaste registrado en nuestra Lista Prioritaria 2027."}</strong>
            <p style="font-size:12.5px; margin:6px 0 10px 0; color:#1F2937;">${lang === "en"
              ? "You will soon receive the Official Route Guide and early-bird dates. Need help right away? Message us on WhatsApp:"
              : "Pronto recibirás la Guía Oficial de Ruta y aviso de tarifas preferenciales. También puedes escribirnos por WhatsApp:"}</p>
            <a target="_blank" href="https://wa.me/51913642185?text=Hola,%20acabo%20de%20registrarme%20en%20la%20Lista%20Prioritaria%20MTB%20Pongo%20de%20Maenique%202027" class="mtb-btn-primary" style="display:block; text-align:center; text-decoration:none;">💬 ${lang === "en" ? "Continue on Official WhatsApp" : "Escribir por WhatsApp Oficial"}</a>
          </div>
        </div>
      </div>
    `;
    hero.parentNode.insertBefore(sec, hero.nextSibling);

    sec.querySelector("#mtb-wl-form").addEventListener("submit", (ev) => {
      ev.preventDefault();
      const fd = new FormData(ev.target);
      const lead = {
        id: Date.now(),
        nombre: fd.get("nombre"),
        email: fd.get("email"),
        whatsapp: fd.get("whatsapp"),
        pais: fd.get("pais"),
        categoria: fd.get("categoria"),
        origen: "Lista Prioritaria Portada",
        utm_source: fd.get("utm_source"),
        utm_medium: fd.get("utm_medium"),
        utm_campaign: fd.get("utm_campaign"),
        ts: new Date().toISOString(),
      };
      const leads = loadJSON(KEYS.LEADS, []);
      leads.unshift(lead);
      saveJSON(KEYS.LEADS, leads);
      trackEvent("generate_lead", lead);
      ev.target.style.display = "none";
      sec.querySelector("#mtb-wl-thanks").style.display = "block";
    });
  }

  function injectExitIntentAndCookies() {
    if (isAdminPage()) return;
    const lang = getLang();

    if (!localStorage.getItem(KEYS.COOKIES)) {
      const cb = document.createElement("div");
      cb.id = "mtb-cookie-banner";
      cb.setAttribute("data-i18n-skip", "1");
      cb.innerHTML = `
        <div class="mtb-ck-txt" style="margin-bottom:8px;">
          ${lang === "en"
            ? "🍪 We use cookies to enhance your browsing experience (Law N.º 29733)."
            : "🍪 Usamos cookies para mejorar tu experiencia en el sitio (Ley N.º 29733)."}
        </div>
        <div class="mtb-ck-act" style="display:flex; gap:8px; flex-shrink:0;">
          <button id="mtb-cookie-accept" style="background:#2D9236; color:#fff; border:none; padding:6px 14px; border-radius:6px; font-weight:700; cursor:pointer; font-size:11.5px;">${lang === "en" ? "Accept" : "Aceptar"}</button>
        </div>
      `;
      document.body.appendChild(cb);
      cb.querySelector("#mtb-cookie-accept").addEventListener("click", () => {
        localStorage.setItem(KEYS.COOKIES, "1");
        cb.remove();
      });
    }

    if (window.innerWidth >= 768 && !sessionStorage.getItem("mtb_exit_shown")) {
      const modal = document.createElement("div");
      modal.id = "mtb-exit-modal";
      modal.setAttribute("data-i18n-skip", "1");
      modal.innerHTML = `
        <div class="mtb-modal-card">
          <button type="button" id="mtb-exit-close" style="position:absolute; top:12px; right:14px; border:none; background:none; font-size:20px; cursor:pointer;">✕</button>
          <span class="mtb-wl-tag" style="background:#ECFDF5; color:#166534; border-color:#2D9236;">${lang === "en" ? "BEFORE YOU GO · 2027 OFFICIAL GUIDE" : "ANTES DE IRTE · GUÍA OFICIAL 2027"}</span>
          <h3 style="margin:6px 0 8px 0; font-size:22px; font-weight:800;">${lang === "en" ? "Want the Stage Profiles & Early-Bird Rate ($490)?" : "¿Te llevas las altimetrías y la tarifa Preventa (\$490)?"}</h3>
          <p style="font-size:13px; color:#4B5563; line-height:1.5; margin-bottom:14px;">${lang === "en"
            ? "Leave your email and WhatsApp to receive the complete dossier for all stages and availability alerts for your category."
            : "Déjanos tu correo y WhatsApp para enviarte el dossier técnico de la ruta y avisarte cuando queden los últimos cupos de tu categoría."}</p>
          <form id="mtb-exit-form">
            <div class="mtb-field" style="margin-bottom:8px;"><input type="text" required name="nombre" placeholder="${lang === "en" ? "Your name" : "Tu nombre"}" /></div>
            <div class="mtb-field" style="margin-bottom:8px;"><input type="email" required name="email" placeholder="${lang === "en" ? "you@email.com" : "tu@correo.com"}" /></div>
            <div class="mtb-field" style="margin-bottom:12px;"><input type="text" required name="whatsapp" placeholder="WhatsApp (+51 ...)" /></div>
            <button type="submit" class="mtb-btn-primary">${lang === "en" ? "Send 2027 Guide to My Email →" : "Enviar Guía 2027 a mi Correo →"}</button>
          </form>
        </div>
      `;
      document.body.appendChild(modal);
      document.addEventListener("mouseleave", (e) => {
        if (e.clientY <= 4 && !sessionStorage.getItem("mtb_exit_shown")) {
          sessionStorage.setItem("mtb_exit_shown", "1");
          modal.classList.add("open");
        }
      });
      modal.querySelector("#mtb-exit-close").addEventListener("click", () => modal.classList.remove("open"));
      modal.querySelector("#mtb-exit-form").addEventListener("submit", (ev) => {
        ev.preventDefault();
        const fd = new FormData(ev.target);
        const leads = loadJSON(KEYS.LEADS, []);
        const item = {
          id: Date.now(),
          nombre: fd.get("nombre"),
          email: fd.get("email"),
          whatsapp: fd.get("whatsapp"),
          pais: lang === "en" ? "International" : "Perú",
          categoria: "Solicitó Guía Oficial 2027",
          origen: "Ventana Guía Oficial",
          ...getUTMs(),
          ts: new Date().toISOString(),
        };
        leads.unshift(item);
        saveJSON(KEYS.LEADS, leads);
        trackEvent("generate_lead", item);
        modal.querySelector(".mtb-modal-card").innerHTML = lang === "en"
          ? `<h3 style="color:#166534;">✅ 2027 Guide Sent!</h3><p style="font-size:13px;">Thanks for signing up! Check your email shortly for stage profiles and early-bird alerts.</p><button onclick="document.getElementById('mtb-exit-modal').classList.remove('open')" class="mtb-btn-primary" style="margin-top:10px;">Close</button>`
          : `<h3 style="color:#166534;">✅ ¡Guía 2027 enviada!</h3><p style="font-size:13px;">Gracias por registrarte, pronto recibirás toda la información de la carrera.</p><button onclick="document.getElementById('mtb-exit-modal').classList.remove('open')" class="mtb-btn-primary" style="margin-top:10px;">Cerrar</button>`;
      });
    }
  }

  /* ---------- 4. ASISTENTE IA ESPECIALISTA EN MTB PONGO DE MAENIQUE ---------- */
  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/×/g, "x")
      .replace(/[¿?¡!,.;:()]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function detectQueryLang(rawNorm, siteLang) {
    const enHits = (rawNorm.match(/\b(hello|hi|price|prices|cost|how much|what|when|where|bring|pack|packing|stage|stages|camp|camping|rules|boat|companion|include|included|includes|route|categories|bike|ebike|refund|cancel|schedule|megantoni)\b/g) || []).length;
    const esHits = (rawNorm.match(/\b(hola|precio|precios|cuanto|cuesta|tarifa|que|como|cuando|donde|llevar|etapa|etapas|itinerario|campamento|reglamento|bote|acompanante|incluye|ruta|categorias|bici|abandono|agua|atractivo|atractivos|turistico|turisticos)\b/g) || []).length;
    if (enHits > esHits && enHits >= 1) return "en";
    if (esHits > enHits && esHits >= 1) return "es";
    return siteLang;
  }

  const KB_TOPICS = [
    {
      id: "precios_comparativa",
      terms: ["precio", "precios", "tarifa", "tarifas", "costo", "costos", "cuesta", "vale", "cuanto", "dolar", "usd", "pen", "soles", "preventa", "regular", "6x5", "5x6", "descuento", "promo", "equipo", "grupos", "diferencia", "todo soporte", "solo carrera", "acompanante", "paquete", "paquetes", "price", "prices", "cost", "fee", "rate", "rates", "early bird", "companion", "race only", "full support", "difference", "package"],
      es: `<strong>💲 Tarifas Oficiales 2027 y Diferencias Clave:</strong>
        <ul>
          <li><strong>Preventa Todo Soporte ($490 USD, hasta 31 jul 2027):</strong> La opción más completa y recomendada para viajar sin preocuparte por traslados, hospedaje inicial, comidas ni campamentos.</li>
          <li><strong>Tarifa Regular Todo Soporte ($590 USD):</strong> Aplica tras el cierre de preventa.</li>
          <li><strong>Dos o más / Grupos ($530 USD c/u):</strong> Precio especial grupal + <strong>Promo Equipos 6×5</strong> (inscriben 6 corredores y pagan solo 5 cupos).</li>
          <li><strong>Acompañante ($490 USD):</strong> Ideal para pareja o amigos que no compiten: incluye 1 noche de hospedaje, <strong>asiento en movilidad de turismo y guía oficial en las 3 etapas</strong>, comidas, campamento, transporte fluvial y asistencia médica.</li>
          <li><strong>Solo Carrera / Tarifa Local ($255 USD o S/ 850 PEN):</strong> Pensado para ciclistas locales con logística propia; cubre únicamente el kit oficial y el transporte fluvial.</li>
        </ul>`,
      en: `<strong>💲 Official 2027 Rates & Key Differences:</strong>
        <ul>
          <li><strong>Early-Bird Full Support ($490 USD until July 31, 2027):</strong> Best value—zero stress with lodging night, meals, transfers, camps, and boat logistics included.</li>
          <li><strong>Regular Full Support ($590 USD)</strong> & <strong>2+ Riders ($530 USD each)</strong> + <strong>6×5 Team Deal</strong> (register 6, pay 5).</li>
          <li><strong>Companion ($490 USD):</strong> Ideal for non-racing partners/friends: includes 1st-night hotel, <strong>tour transport seat + official guide across all 3 stages</strong>, camp meals, boat transfer, tent/mattress & medical support.</li>
          <li><strong>Race-Only / Local ($255 USD / PEN 850):</strong> Covers race kit and boat transfer only (ideal if managing your own meals, hotel & road transport).</li>
        </ul>`
    },
    {
      id: "incluye_no_incluye",
      terms: ["incluye", "incluido", "incluyen", "no incluye", "servicios", "adicional", "adicionales", "extras", "bolsos", "alimentacion", "rack", "hospedaje", "jersey", "pulsera", "include", "included", "includes", "not included", "extra", "luggage", "food", "meals"],
      es: `<strong>🎒 Qué Incluye (y Qué No Incluye) Cada Modalidad:</strong>
        <ul>
          <li><strong>Todo Soporte ($490/$590/$530) incluye:</strong> derecho de inscripción, jersey oficial de carrera, 1 noche de hospedaje en Quillabamba antes de la Etapa 1, alimentación completa en campamentos (con pulsera en mano derecha), transporte terrestre Cusco–Quillabamba y entre etapas, traslado de equipaje y caja de bici del terminal al hotel, transporte fluvial (con bote exclusivo para bicis), carpa + colchón, mecánica básica y asistencia médica.</li>
          <li><strong>Solo Carrera ($255 / S/ 850) NO incluye:</strong> jersey, hospedaje, alimentación, transporte terrestre, traslado de equipaje, carpa/colchón, mecánica básica ni asistencia médica (solo kit + transporte fluvial).</li>
          <li><strong>Servicios adicionales opcionales:</strong> transporte de bolsos <strong>S/ 30/día</strong> (S/ 90 los 3 días); alimentación completa + brindis <strong>S/ 45/día</strong> (S/ 135 los 3 días); retorno con rack para bici Ivochote–Quillabamba <strong>S/ 60</strong>; bote fluvial para no inscritos <strong>S/ 500</strong>.</li>
        </ul>`,
      en: `<strong>🎒 What Each Package Includes (and Excludes):</strong>
        <ul>
          <li><strong>Full Support includes:</strong> race entry, official jersey, 1 hotel night in Quillabamba before Stage 1, full camp meals (wristband), Cusco–Quillabamba & inter-stage road transfers, terminal-to-hotel luggage/bike-box transfer, river boat (dedicated bike boat), tent + mattress, basic bike mechanics & medical support.</li>
          <li><strong>Race-Only ($255) covers only</strong> rider kit + boat crossing (no jersey, hotel, meals, road transfers, camp tent, mechanic, or medical pack).</li>
          <li><strong>Optional add-ons:</strong> bag transfer S/ 30/day (S/ 90 for 3 days); 3-meal camp catering S/ 45/day (S/ 135 for 3 days); bike rack return Ivochote–Quillabamba S/ 60.</li>
        </ul>`
    },
    {
      id: "itinerario_etapas",
      terms: ["itinerario", "cronograma", "programa", "dia 0", "dia 1", "dia 2", "dia 3", "dia 4", "etapa", "etapas", "horario", "horarios", "quillabamba", "koribeni", "ivochote", "saniriato", "yoyato", "retorno", "charla", "kits", "contra reloj", "peloton", "schedule", "itinerary", "day 0", "day 1", "day 2", "day 3", "day 4", "stage", "stages", "return"],
      es: `<strong>🗺️ Itinerario Oficial Día por Día (Edición 2027 · Cusco – La Convención):</strong>
        <ul>
          <li><strong>Día 0 · Registro en Quillabamba:</strong> Entrega de kits (10:00–17:00) y charla técnica (17:00–19:00) en <strong>Grand Hotel Megantoni (Jr. San Julián T 9-C)</strong>.</li>
          <li><strong>Día 1 · Etapa 1 (Quillabamba – Koribeni):</strong> Maletines 6:00–6:30 · Carrera 7:00–15:00 (<em>largada en pelotón</em>) · Almuerzo en la Comunidad Nativa de Koribeni · Premiación 14:00–17:00 · Charla 18:00 · Cena 19:00.</li>
          <li><strong>Día 2 · Etapa 2 (Koribeni – Ivochote):</strong> Maletines 6:30–7:00 · Carrera 7:30–15:00 (<em>pelotón</em>) · Almuerzo en Ivochote · Premiación 16:00–17:00 · Charla 18:00 · Cena 19:00.</li>
          <li><strong>Día 3 · Etapa 3 y Clausura (Ivochote – Saniriato – Lodge Yoyato – Megantoni):</strong> Maletines 6:30–7:00 · Carrera 8:00–11:00 (<em>largada individual contra reloj</em> con navegación) · Almuerzo en Lodge Yoyato · Bote al Santuario Nacional de Megantoni 13:00–14:00 · Ceremonia de Clausura y Medallas Finisher 14:30.</li>
          <li><strong>Día 4 · Retorno:</strong> Salida en bote fluvial 10:00–10:30 · Llegada a Ivochote 12:30 · Entrega de bicicletas en Quillabamba 20:00–21:00.</li>
        </ul>`,
      en: `<strong>🗺️ Official Day-by-Day Schedule (2027 Edition · Cusco):</strong>
        <ul>
          <li><strong>Day 0 (Quillabamba):</strong> Kit pickup 10:00–17:00 & technical briefing 17:00–19:00 at <strong>Grand Hotel Megantoni (Jr. San Julián T 9-C)</strong>.</li>
          <li><strong>Day 1 · Stage 1 (Quillabamba – Koribeni):</strong> Bag drop 6:00–6:30 · Race 7:00–15:00 (mass start) · Lunch in Matsigenka community of Koribeni · Awards 14:00–17:00 · Briefing 18:00.</li>
          <li><strong>Day 2 · Stage 2 (Koribeni – Ivochote):</strong> Bag drop 6:30–7:00 · Race 7:30–15:00 (mass start) · Camp lunch & awards in Ivochote.</li>
          <li><strong>Day 3 · Stage 3 & Finale (Ivochote – Saniriato – Lodge Yoyato):</strong> Race 8:00–11:00 (<strong>individual time-trial start</strong>) · Boat transfer to Megantoni National Sanctuary 13:00–14:00 · Closing & Finisher Medals 14:30.</li>
          <li><strong>Day 4 · Return:</strong> River boat 10:00–10:30 -> Ivochote 12:30 -> Bike handover in Quillabamba 20:00–21:00.</li>
        </ul>`
    },
    {
      id: "atractivos_turisticos",
      terms: ["atractivo", "atractivos", "turistico", "turisticos", "turismo", "megantoni", "pongo", "tonkini", "cascada", "cascadas", "matsigenka", "comunidad", "naturaleza", "selva", "rio", "urubamba", "paisaje", "lugares", "visitar", "flora", "fauna", "attractions", "sights", "tourism", "waterfall", "waterfalls", "canyon", "jungle", "wildlife"],
      es: `<strong>🌿 Atractivos Turísticos, Naturaleza y Cultura en Ruta:</strong>
        <ul>
          <li><strong>Cañón del Pongo de Maenique:</strong> Impresionante cañón amazónico tallado por el río Urubamba con paredes verdes monumentales y <strong>más de 30 cascadas</strong> cayendo directo al río; es el punto épico donde se entrega la Medalla Finisher.</li>
          <li><strong>Santuario Nacional de Megantoni (SERNANP):</strong> Joya de biodiversidad entre bosque nublado y selva baja (hábitat del gallito de las rocas, oso de anteojos y guacamayos). La organización gestiona el registro de ingreso ante SERNANP.</li>
          <li><strong>Caída de Agua Tonkini:</strong> Cascada sagrada en el corazón de Megantoni donde celebramos la ceremonia Finisher con el jersey oficial.</li>
          <li><strong>Comunidades Nativas Matsigenka (Koribeni, Saringaveni) & Lodge Yoyato:</strong> Almuerzos tradicionales amazónicos, hospitalidad local y pernocta segura en el corazón de la selva.</li>
          <li><strong>Quillabamba y Valle de La Convención:</strong> Punto de partida en la “Ciudad del Eterno Verano”, tierra del mejor café de altura y cacao chuncho del Perú.</li>
        </ul>`,
      en: `<strong>🌿 Iconic Attractions, Nature & Living Culture:</strong>
        <ul>
          <li><strong>Pongo de Maenique Canyon:</strong> Dramatic jungle gorge carved by the Urubamba River featuring steep emerald cliffs and <strong>over 30 waterfalls</strong> dropping into the river—the iconic site of our Finisher ceremony.</li>
          <li><strong>Megantoni National Sanctuary (SERNANP):</strong> Protected biodiversity hotspot (Andean cock-of-the-rock, spectacled bear, macaws). We handle your official SERNANP entry registration.</li>
          <li><strong>Tonkini Waterfall:</strong> Signature sanctuary cascade where riders wearing the official jersey receive their Finisher medals.</li>
          <li><strong>Matsigenka Native Communities (Koribeni, Saringaveni) & Lodge Yoyato:</strong> Authentic cultural exchange and Amazonian hospitality along the Bajo Urubamba.</li>
          <li><strong>Quillabamba:</strong> Our launchpad city in La Convención, famed for specialty high-altitude coffee and Chuncho cacao.</li>
        </ul>`
    },
    {
      id: "que_llevar_bici_campamento",
      terms: ["llevar", "equipamiento", "equipo", "bici", "bicicleta", "casco", "lentes", "gps", "track", "tracks", "bateria", "campamento", "ropa", "repelente", "bloqueador", "poncho", "lluvia", "sandalias", "sleeping", "colchon", "carpa", "dni", "pasaporte", "mochila", "checklist", "bidon", "bring", "pack", "packing", "gear", "helmet", "mosquito", "repellent", "sunscreen", "rain"],
      es: `<strong>🎒 Checklist Oficial: Qué Llevar (Bici + Campamento y Selva · Reglamento Art. 11 y 12):</strong>
        <ul>
          <li><strong>En tu bicicleta (obligatorio / recomendado):</strong> <strong>casco rígido homologado (obligatorio)</strong>, lentes protectores, <strong>dorsal visible en la bici</strong>, 1 o 2 bidones de hidratación, <strong>dispositivo GPS con los tracks cargados</strong> (te los enviamos días antes por correo y WhatsApp) y el mismo jersey si corren en equipo. <em>Si vas en E-Bike, recomendamos batería de repuesto para la Etapa 1.</em></li>
          <li><strong>Para campamento y selva:</strong> <strong>DNI o Pasaporte vigente</strong> (necesario para SERNANP), carpa y colchón inflable o sleeping (incluidos en Todo Soporte), colcha/manta polar delgada, <strong>repelente de mosquitos</strong>, <strong>bloqueador solar</strong>, lentes de sol, sombrero/gorra, <strong>polo o camisa manga larga</strong>, <strong>poncho de lluvia</strong>, ropa de baño, <strong>sandalias de trekking</strong>, útiles de aseo, utensilios personales y mochila pequeña.</li>
        </ul>`,
      en: `<strong>🎒 Official Packing Checklist (Bike + Jungle Camp · Rules Art. 11 & 12):</strong>
        <ul>
          <li><strong>Bike & Race Gear:</strong> <strong>Certified hard helmet (mandatory)</strong>, protective eyewear, <strong>visible bike number plate</strong>, 1–2 hydration bottles, <strong>GPS unit loaded with route tracks</strong> (emailed ahead of time), matching jersey for teammates. <em>E-Bike riders: bring a spare battery for Stage 1.</em></li>
          <li><strong>Camp & Jungle Essentials:</strong> <strong>Valid ID / Passport</strong> (needed for SERNANP), tent + inflatable pad/sleeping bag (provided in Full Support), light fleece blanket, <strong>mosquito repellent</strong>, <strong>sunscreen</strong>, sunglasses, sun hat, <strong>long-sleeve shirt</strong>, <strong>rain poncho</strong>, swimwear, <strong>trekking sandals</strong>, toiletries, personal utensils & small daypack.</li>
        </ul>`
    },
    {
      id: "evento_altitud_ruta",
      terms: ["que es", "consiste", "cuando", "fecha", "fechas", "altitud", "msnm", "desnivel", "km", "kilometros", "distancia", "distancias", "corta", "mediana", "larga", "ceja de selva", "gps", "senalizado", "tracks", "about", "what is", "when", "date", "dates", "elevation", "altitude", "distance", "marked"],
      es: `<strong>⛰️ Qué es MTB Pongo de Maenique y Perfil de Ruta:</strong>
        <p>Es una expedición MTB de aventura y competencia de <strong>4 días (06 al 10 de octubre de 2027)</strong>, con <strong>+300 km y +4,500 msnm acumulados</strong>. Arrancas en montañas de ceja de selva entre <strong>1,500 y 2,800 msnm</strong> y desciendes hasta los <strong>350–400 msnm</strong> junto a los ríos Alto y Bajo Urubamba rumbo al Santuario Nacional Megantoni.</p>
        <ul>
          <li><strong>Señalización y Tracks:</strong> Todo el circuito está señalizado, y además recibes los tracks GPS por correo/WhatsApp para cargarlos en tu ciclocomputador.</li>
          <li><strong>Distancias flexibles:</strong> Según disponibilidad, puedes optar por modalidades de distancia corta, mediana o larga (o correr 1 o 2 etapas).</li>
        </ul>`,
      en: `<strong>⛰️ What is MTB Pongo de Maenique & Route Profile:</strong>
        <p>A <strong>4-day stage expedition (October 06–10, 2027)</strong> covering <strong>+300 km and +4,500 m total climbing</strong> from Cusco's cloud-forest mountains (1,500–2,800 m) down to the Amazonian riverbanks (350–400 m) along the Alto & Bajo Urubamba toward Megantoni Sanctuary.</p>
        <ul>
          <li>All stages are marked on trail and GPS tracks are shared before race day. Short, medium, and full distances (or 1–2 stage options) are available.</li>
        </ul>`
    },
    {
      id: "categorias_ebike_gravel",
      terms: ["categoria", "categorias", "edad", "minima", "elite", "master", "damas", "ebike", "e-bike", "electrica", "dupla", "duplas", "gravel", "mixta", "parejas", "apertura", "categories", "category", "age", "women", "pairs", "division", "divisions"],
      es: `<strong>🚴 11 Categorías Oficiales (Edad mínima: 18 años):</strong>
        <ul>
          <li><strong>Individuales Varones:</strong> Elite Varones · 30–39 (Master A) · 40–49 (Master B) · 50–59 (Master C) · +60 (Super Master).</li>
          <li><strong>Femenino y Abiertas:</strong> Damas Abierto (+18) · <strong>E-Bike Abierto (+18)</strong> · <strong>Gravel Abierto (+18)</strong>.</li>
          <li><strong>Equipos en Duplas:</strong> Duplas Varones · Duplas Damas · Duplas Mixta.</li>
        </ul>
        <p><em>Nota de reglamento:</em> Cada categoría apertura con un mínimo de 3 corredores. Para <strong>E-Bike</strong> está permitido el motor eléctrico dentro de su categoría y recomendamos llevar batería extra para la Etapa 1.</p>`,
      en: `<strong>🚴 11 Official Race Categories (Minimum age: 18+):</strong>
        <ul>
          <li><strong>Men:</strong> Elite Men · Master A (30–39) · Master B (40–49) · Master C (50–59) · Super Master (+60).</li>
          <li><strong>Women & Open:</strong> Women Open +18 · <strong>E-Bike Open +18</strong> · <strong>Gravel Open +18</strong>.</li>
          <li><strong>Pairs / Duos:</strong> Men Pairs · Women Pairs · Mixed Pairs.</li>
        </ul>
        <p>Each division opens with a minimum of 3 riders. E-Bike riders are advised to bring a spare battery for Stage 1.</p>`
    },
    {
      id: "campamentos_tiendas",
      terms: ["campamento", "campamentos", "carpa", "carpas", "hotel", "hoteles", "dormir", "lujo", "bano", "ducha", "tienda", "tiendas", "agua", "gaseosa", "saringaveni", "nativa", "concentrado", "camp", "camps", "tent", "tents", "sleep", "hotel"],
      es: `<strong>🏕️ Cómo Son los Campamentos en la Selva (Koribeni, Ivochote y Saringaveni):</strong>
        <p>Es una <strong>aventura real en comunidad</strong>: nadie va a hoteles durante las etapas ni recibe tratos de lujo. Todos los competidores descansan en sus carpas asignadas dentro de los centros poblados y comunidades nativas en igualdad de condiciones.</p>
        <ul>
          <li>Se brindan todos los servicios básicos necesarios al final de cada etapa, además de acceso a tiendas locales con agua, galletas y gaseosas.</li>
          <li>Por seguridad del grupo, todos permanecen dentro del campamento designado (alejarse sin autorización conlleva penalización de tiempo).</li>
        </ul>`,
      en: `<strong>🏕️ Jungle Camps & Accommodation (Koribeni, Ivochote, Saringaveni):</strong>
        <p>This is an <strong>authentic expedition</strong>: nobody stays in luxury hotels during race stages—every rider camps together in tents across native communities and riverside towns under equal conditions, with basic amenities and local shops (water, snacks, drinks) available.</p>`
    },
    {
      id: "abandono_seguridad_avituallamiento",
      terms: ["si abandono", "abandono", "abandonar", "abandona", "fuera del corte", "fuera de tiempo", "corte", "tiempo maximo", "eliminado", "no quedo eliminado", "avituallamiento", "avituallamientos", "hidratacion", "escoba", "vehiculo escoba", "mecanica", "medica", "primeros auxilios", "accidente", "seguridad", "cronometraje", "abandon", "cutoff", "aid station", "hydration", "mechanic", "medical", "safety", "eliminated"],
      es: `<strong>🛡️ Seguridad, Avituallamientos y Qué Pasa si Abandonas una Etapa:</strong>
        <ul>
          <li><strong>¿Y si abandono una etapa o llego fuera del corte?</strong> ¡Tranquilo! Quedas fuera de la clasificación general por tiempos, <strong>pero NO quedas eliminado</strong>: puedes volver a largar las siguientes etapas y vivir todo el Pongo de Maenique.</li>
          <li><strong>Avituallamientos:</strong> Hay un mínimo de <strong>2 a 3 puntos por etapa</strong> según distancia (prohibido recibir avituallamiento externo particular).</li>
          <li><strong>Respaldo en ruta:</strong> Contamos con vehículo guía adelante, <strong>vehículo escoba</strong> detrás del pelotón, unidad de enlace intermedio, primeros auxilios y mecánica básica antes de la partida y al final de cada etapa.</li>
        </ul>`,
      en: `<strong>🛡️ Race Safety, Aid Stations & Cutoff / Withdrawal Policy:</strong>
        <ul>
          <li><strong>What if I miss cutoff or drop out of a stage?</strong> You exit the GC podium standings, <strong>but you are NOT eliminated</strong>—you can still start the remaining stages!</li>
          <li><strong>Support:</strong> Minimum <strong>2–3 aid stations per stage</strong>, lead guide vehicle, <strong>sweep ("escoba") vehicle</strong>, intermediate emergency support, first aid & pre/post-stage basic mechanics.</li>
        </ul>`
    },
    {
      id: "bote_transporte_sernanp",
      terms: ["bote", "fluvial", "lancha", "transporte", "terrestre", "cusco", "caja", "maletines", "sernanp", "permiso", "registro", "ingreso", "bicicletas", "boat", "river", "transport", "transfer", "sernanp", "permit", "bike box"],
      es: `<strong>🚤 Transporte Fluvial, Bote de Bicicletas y Permiso SERNANP:</strong>
        <ul>
          <li><strong>Bote especial para bicis:</strong> La organización dispone de un <strong>bote exclusivo para transportar bicicletas</strong> durante toda la estadía entre Saniriato, el Santuario Nacional de Megantoni y Puerto Ivochote.</li>
          <li><strong>Transporte terrestre (Todo Soporte):</strong> Recojo de equipaje/caja desde el terminal al hotel en Quillabamba, traslado de maletines campamento a campamento y retorno cubierto hasta Quillabamba.</li>
          <li><strong>Registro SERNANP:</strong> Todos los participantes cuentan con registro de ingreso ante el <strong>SERNANP</strong> y reciben una pulsera en la mano derecha que habilita el acceso al santuario, alimentación y botes.</li>
        </ul>`,
      en: `<strong>🚤 River Boats, Bike Transport & SERNANP Sanctuary Permit:</strong>
        <ul>
          <li>We operate a <strong>dedicated boat exclusively for bicycles</strong> between Saniriato, Megantoni Sanctuary, and Puerto Ivochote, alongside official <strong>SERNANP entry registration</strong> and a rider wristband. Full Support includes terminal-hotel luggage transfers and return transport to Quillabamba.</li>
        </ul>`
    },
    {
      id: "premios_medalla",
      terms: ["premio", "premios", "podium", "podio", "medalla", "medallas", "finisher", "campeon", "ganador", "reconocimiento", "montana", "prize", "prizes", "medal", "podium", "winner"],
      es: `<strong>🏅 Medalla Finisher y Premios Oficiales:</strong>
        <ul>
          <li><strong>Medalla Finisher en el Pongo de Maenique / Caída de Agua Tonkini:</strong> Todo corredor que complete reglamentariamente la prueba recibe su Medalla Finisher oficial (requisito vestir el jersey oficial en la ceremonia).</li>
          <li><strong>Campeones Generales (Masculino y Femenino):</strong> Ganan <strong>inscripción gratuita a la siguiente edición</strong>.</li>
          <li><strong>Categorías y Montaña:</strong> Medallas de plata y bronce para 2.º y 3.º de cada categoría, más reconocimiento al primer hombre y mujer en coronar el puerto de montaña más alto.</li>
        </ul>`,
      en: `<strong>🏅 Official Finisher Medal & Prizes:</strong>
        <ul>
          <li>All official finishers receive the <strong>Finisher Medal</strong> at Tonkini Waterfall / Pongo de Maenique (official jersey required at ceremony). Overall Men & Women winners receive <strong>free entry to the next edition</strong>, plus podium medals and King/Queen of the Mountain honors.</li>
        </ul>`
    },
    {
      id: "reglamento_pagos_cancelaciones",
      terms: ["reglamento", "reglas", "normas", "sancion", "sanciones", "penalizacion", "basura", "descalificacion", "empujar", "pago", "pagos", "cancelacion", "cancelar", "reembolso", "devolucion", "transferencia", "transferir", "reprogramacion", "lluvia", "clima", "rules", "penalty", "refund", "cancel", "payment", "transfer"],
      es: `<strong>📜 Reglamento, Pagos y Política de Cancelación:</strong>
        <ul>
          <li><strong>Juego limpio y medio ambiente:</strong> Está estrictamente prohibido botar residuos/geles en ruta (penalización de 5 min). Tomar atajos o recibir remolque vehicular es descalificación inmediata; empujar solo es válido entre miembros de Duplas.</li>
          <li><strong>Pagos y nominalidad:</strong> Las inscripciones son nominales, personales e intransferibles. Se pagan por transferencia bancaria o en línea.</li>
          <li><strong>Cancelaciones y reprogramación:</strong> Cancelaciones anticipadas antes de la fecha límite administrativa retienen 50%; posteriores no tienen devolución. Si el evento debiera reprogramarse por clima extremo o fuerza mayor, se reconoce el <strong>100% de tu inscripción</strong> para la nueva fecha.</li>
        </ul>`,
      en: `<strong>📜 Rules, Payments & Cancellation Policy:</strong>
        <ul>
          <li>Littering carries a 5-minute penalty; shortcuts or vehicle drafting mean disqualification (pushing allowed only between Duo teammates). Entries are personal and non-transferable; in case of force-majeure rescheduling, 100% of your fee transfers to the new date.</li>
        </ul>`
    },
    {
      id: "clubes_auspicios_contacto",
      terms: ["club", "clubes", "fedepeci", "federacion", "auspicio", "auspiciador", "auspiciadores", "sponsor", "sponsors", "marca", "agencia", "whatsapp", "telefono", "correo", "contacto", "inscribir", "inscribirme", "inscripcion", "club", "clubs", "sponsor", "contact", "register", "signup"],
      es: `<strong>📞 Clubes, Auspicios y Atención Directa:</strong>
        <ul>
          <li><strong>Clubes e instituciones ciclistas:</strong> Cuentan con <strong>10% de descuento corporativo</strong> acumulable con la promo <strong>6×5</strong> para delegaciones.</li>
          <li><strong>Marcas y agencias aliadas:</strong> Si deseas auspiciar el evento o vender paquetes pre/post carrera, te enviamos nuestro dossier comercial directo por WhatsApp.</li>
          <li><strong>Contacto Oficial:</strong> WhatsApp <strong>+51 913 642 185</strong> · Correo <strong>mtbpongodemaenique@gmail.com</strong> · Redes <strong>@mtbpongodemaenique</strong>.</li>
        </ul>`,
      en: `<strong>📞 Clubs, Sponsorships & Direct Support:</strong>
        <p>Cycling clubs receive <strong>10% OFF + 6×5 team pricing</strong>. Sponsors and tour operators can request our B2B dossier directly via WhatsApp <strong>+51 913 642 185</strong> or <strong>mtbpongodemaenique@gmail.com</strong>.</p>`
    }
  ];

  function answerChatbot(query, siteLang) {
    const norm = normalizeText(query);
    const activeLang = detectQueryLang(norm, siteLang);
    trackEvent("chatbot_query", { query, lang: activeLang });

    // Saludos cortos
    if (/^(hola|buenos dias|buenas tardes|buenas noches|hi|hello|hey|info|informacion)$/.test(norm)) {
      return activeLang === "en"
        ? `<strong>👋 Welcome to MTB Pongo de Maenique 2027 (Oct 06–10)!</strong><br>I'm your official race specialist. From October's 4-day jungle-to-Andes expedition (+300 km, Megantoni National Sanctuary & Pongo de Maenique canyon) to exact packages ($255–$590), boat logistics, and packing lists—what would you like to check first?<br><br>👉 <a href="/incripcion-mtb-2026/" style="color:#166534; font-weight:700;">View Rates & Registration →</a>`
        : `<strong>👋 ¡Bienvenido al MTB Pongo de Maenique 2027 (06 al 10 de octubre)!</strong><br>Soy tu especialista oficial del evento. Te asesoro con todo sobre la expedición por la selva de Cusco (+300 km hacia el Santuario Megantoni y Pongo de Maenique): tarifas 2027 ($255 a $590 USD), qué incluye, qué llevar, itinerario día a día, campamentos y botes.<br><br>¿Qué te gustaría saber primero?`;
    }

    // Puntuar temas por coincidencias exactas de palabras o frases (sin falsos positivos de subcadenas)
    const padded = " " + norm + " ";
    const scored = KB_TOPICS.map((t) => {
      let score = 0;
      for (const kw of t.terms) {
        if (padded.includes(" " + kw + " ")) {
          score += kw.includes(" ") ? 3 : 2;
        }
      }
      return { topic: t, score };
    })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score);

    if (scored.length === 0) {
      return activeLang === "en"
        ? `Great question! For specific details outside the published guide (custom Cusco transfers, special team coordination, or private group logistics), our race operations team will assist you right away on <strong>WhatsApp (+51 913 642 185)</strong> below. Meanwhile, feel free to ask me about prices, packing lists, stages, or SERNANP permits.`
        : `¡Excelente pregunta! Para confirmar ese punto específico (coordinaciones especiales desde Cusco, logística privada o requerimientos particulares), nuestro equipo de operaciones en Cusco te atiende directo en el botón de <strong>WhatsApp (+51 913 642 185)</strong> aquí abajo. Si deseas, también pregúntame por tarifas, qué llevar, itinerario, atractivos o reglamento.`;
    }

    const selected = scored.slice(0, 2);
    const bodyHtml = selected.map((x) => (activeLang === "en" ? x.topic.en : x.topic.es)).join("<hr style='border:none;border-top:1px solid #E5E7EB;margin:10px 0;'>");
    const cta = activeLang === "en"
      ? `<div style="margin-top:8px;padding-top:8px;border-top:1px solid #E5E7EB;font-size:12px;">💡 <strong>Ready to lock your spot for 2027?</strong> Check <a href="/incripcion-mtb-2026/" style="color:#166534;font-weight:700;">Rates & Registration →</a> or tap WhatsApp below for 1-on-1 help.</div>`
      : `<div style="margin-top:8px;padding-top:8px;border-top:1px solid #E5E7EB;font-size:12px;">💡 <strong>¿Quieres asegurar tu cupo 2027?</strong> Ve directo a <a href="/incripcion-mtb-2026/" style="color:#166534;font-weight:700;">Inscripción y Tarifas →</a> o escríbeme si quieres armar tu viaje en grupo (6×5).</div>`;
    return bodyHtml + cta;
  }

  function injectChatbot() {
    if (isAdminPage()) return;
    if (document.getElementById("mtb-chatbot-launcher")) return;
    const lang = getLang();

    const launcher = document.createElement("button");
    launcher.id = "mtb-chatbot-launcher";
    launcher.type = "button";
    launcher.setAttribute("data-i18n-skip", "1");
    launcher.innerHTML = `🤖 <span>${lang === "en" ? "Kori · MTB Specialist 2027" : "Kori · Especialista MTB 2027"}</span>`;

    const panel = document.createElement("div");
    panel.id = "mtb-chatbot-panel";
    panel.setAttribute("data-i18n-skip", "1");
    panel.innerHTML = `
      <div class="mtb-cb-head">
        <div>
          <div style="font-weight:800; font-size:13.5px;">${lang === "en" ? "🤖 Kori · MTB Pongo 2027 Specialist" : "🤖 Kori · Especialista MTB Pongo 2027"}</div>
          <div style="font-size:10.5px; color:#BBF7D0;">${lang === "en" ? "Official guide · Route, rates & jungle" : "Asistente oficial · Ruta, tarifas y selva"}</div>
        </div>
        <button type="button" id="mtb-cb-close" style="background:none; border:none; color:#fff; font-size:18px; cursor:pointer;">✕</button>
      </div>
      <div class="mtb-cb-guardrail">🛡️ ${lang === "en" ? "Verified 2027 race info · Live WhatsApp support" : "Guía oficial 2027 · Atención directa en WhatsApp"}</div>
      <div class="mtb-cb-messages" id="mtb-cb-msgs">
        <div class="mtb-msg bot">${lang === "en"
          ? "Hi! I'm <strong>Kori</strong>, your MTB Pongo de Maenique 2027 specialist. How can I help you today?"
          : "¡Hola! Soy <strong>Kori</strong>, tu especialista del MTB Pongo de Maenique 2027. ¿En qué te ayudo hoy?"}</div>
      </div>
      <div class="mtb-cb-quick">
        <button type="button" data-q="${lang === "en" ? "Prices and what is included" : "Precios, diferencias y qué incluye"}">💲 ${lang === "en" ? "Prices & Packages" : "Precios y paquetes"}</button>
        <button type="button" data-q="${lang === "en" ? "Full 4 day schedule" : "Itinerario completo día por día"}">🗺️ ${lang === "en" ? "Route & Schedule" : "Ruta e itinerario"}</button>
        <button type="button" data-q="${lang === "en" ? "What should I pack for bike and camp" : "Qué llevar en bicicleta y campamento"}">🎒 ${lang === "en" ? "Packing Checklist" : "Qué llevar"}</button>
      </div>
      <div class="mtb-cb-input-row">
        <input type="text" id="mtb-cb-input" placeholder="${lang === "en" ? "Ask Kori about rates, packing, route, Megantoni..." : "Pregunta a Kori: tarifas, qué llevar, rutas..."}" />
        <button type="button" id="mtb-cb-send" style="background:#2D9236; color:#fff; border:none; border-radius:8px; padding:0 12px; font-weight:700; cursor:pointer;">➤</button>
      </div>
      <div style="padding:7px 12px; background:#F3F4F6; border-top:1px solid #E5E7EB; display:flex; justify-content:center; align-items:center;">
        <a id="mtb-cb-wa" target="_blank" href="https://wa.me/51913642185?text=${encodeURIComponent(lang === "en" ? "Hi, I'm coming from Kori AI on MTB Pongo 2027" : "Hola, vengo de conversar con Kori MTB 2027")}" style="color:#166534; font-size:11.5px; font-weight:700; text-decoration:none;">💬 ${lang === "en" ? "Chat with an Advisor on WhatsApp (+51 913 642 185) →" : "Hablar con un asesor en WhatsApp (+51 913 642 185) →"}</a>
      </div>
    `;

    document.body.appendChild(launcher);
    document.body.appendChild(panel);

    const msgs = panel.querySelector("#mtb-cb-msgs");
    const inp = panel.querySelector("#mtb-cb-input");
    const waLink = panel.querySelector("#mtb-cb-wa");

    function pushMsg(text, who) {
      const div = document.createElement("div");
      div.className = `mtb-msg ${who}`;
      div.innerHTML = text;
      msgs.appendChild(div);
      msgs.scrollTop = msgs.scrollHeight;
    }

    function sendUserQuery(text) {
      if (!text.trim()) return;
      pushMsg(text, "user");
      inp.value = "";
      waLink.href = `https://wa.me/51913642185?text=${encodeURIComponent((lang === "en" ? "Hi, I asked Kori MTB 2027 about: " : "Hola, consulté a Kori MTB 2027 sobre: ") + text)}`;
      setTimeout(() => {
        pushMsg(answerChatbot(text, lang), "bot");
      }, 200);
    }

    launcher.addEventListener("click", () => panel.classList.toggle("open"));
    panel.querySelector("#mtb-cb-close").addEventListener("click", () => panel.classList.remove("open"));
    panel.querySelector("#mtb-cb-send").addEventListener("click", () => sendUserQuery(inp.value));
    inp.addEventListener("keydown", (e) => { if (e.key === "Enter") sendUserQuery(inp.value); });

    panel.querySelectorAll("[data-q]").forEach((b) => {
      b.addEventListener("click", () => sendUserQuery(b.getAttribute("data-q")));
    });

    document.addEventListener("click", (e) => {
      if (e.target.closest("a[href*='wa.me']")) {
        trackEvent("whatsapp_click", { href: window.location.href });
      }
    });
  }

  /* ---------- 5. BLOQUE LEGAL Y CUMPLIMIENTO (FOOTER ESTILO LIFEXTREME ADAPTADO) ---------- */
  function injectLegalFooter() {
    if (isAdminPage()) return;
    if (document.getElementById("mtb-legal-footer")) return;
    const lang = getLang();

    const shieldGreen = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#22C55E" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`;
    const shieldOrange = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#F97316" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><circle cx="12" cy="10" r="2"/><path d="M9 16a3 3 0 0 1 6 0"/></svg>`;
    const bookOrange = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#F97316" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`;
    const lockAmber = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" stroke-width="2.2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`;

    const footer = document.createElement("footer");
    footer.id = "mtb-legal-footer";
    footer.setAttribute("data-i18n-skip", "1");
    footer.innerHTML = `
      <div class="mtb-lf-inner">
        <div class="mtb-lf-copy">
          ${lang === "en"
            ? "© 2026–2027 MTB Pongo de Maenique. All rights reserved."
            : "© 2026–2027 MTB Pongo de Maenique. Todos los derechos reservados."}
        </div>
        <div class="mtb-lf-links">
          <div class="mtb-lf-row">
            <a href="/terminos/" class="mtb-lf-link">${lang === "en" ? "Terms & Conditions" : "Términos y Condiciones"}</a>
            <a href="/privacidad/" class="mtb-lf-link">${lang === "en" ? "Privacy Policy" : "Política de Privacidad"}</a>
            <a href="/cookies/" class="mtb-lf-link">${lang === "en" ? "Cookie Policy" : "Política de Cookies"}</a>
            <a href="/politica-proveedores/" class="mtb-lf-link">${shieldGreen} ${lang === "en" ? "Supplier & Safety Policy" : "Política de Proveedores"}</a>
            <a href="/esnna/" class="mtb-lf-link">${shieldOrange} ${lang === "en" ? "ESNNA Prevention" : "Prevención ESNNA"}</a>
          </div>
          <div class="mtb-lf-row">
            <a href="/reclamaciones/" class="mtb-lf-link">${bookOrange} ${lang === "en" ? "Complaints Book" : "Libro de Reclamaciones"}</a>
          </div>
        </div>
        <div class="mtb-lf-badges">
          <div class="mtb-lf-badge">${lockAmber}<span>SSL</span><span style="font-size:10px;color:#94A3B8;font-weight:600;">${lang === "en" ? "Secure" : "Seguro"}</span></div>
          <div class="mtb-lf-badge"><span style="color:#4ADE80;font-size:13px;">✓</span><span>${lang === "en" ? "Verified" : "Verificado"}</span></div>
        </div>
      </div>
    `;

    const oldCopyright = document.querySelector(".elementor-element-cb3cb5d");
    if (oldCopyright && oldCopyright.parentNode) {
      oldCopyright.parentNode.replaceChild(footer, oldCopyright);
    } else {
      document.body.appendChild(footer);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initSeeds();
    trackEvent("page_view", { title: document.title });
    enhanceHeaderNav();
    runBlockACleanup();
    injectWaitlistSection();
    injectExitIntentAndCookies();
    injectLegalFooter();
    injectChatbot();
    setupFullI18nEngine();
  });
})();
