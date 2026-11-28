/* ==========================================================================
   MTB Pongo de Maenique · Asesor Creativo Guiado (Calidad 4K Ultra HD)
   Simple, directo y funcional: Flyers 4K, Fotos 4K, Reels 9:16 y Guiones/Posts
   ========================================================================== */
(function () {
  "use strict";

  const CAMPAIGNS = {
    preventa: {
      chip: "Preventa $490",
      chip_en: "Early-Bird $490",
      flyer: "/assets/marketing/flyers/flyer_preventa_490_4k.jpg",
      flyerName: "flyer_preventa_490_mtb_pongo_4k.jpg",
      flyer_en: "/assets/marketing/flyers/flyer_preventa_490_en_4k.jpg",
      flyerName_en: "flyer_early_bird_490_mtb_pongo_en_4k.jpg",
      photoThumb: "/assets/marketing/canon_pongo.jpg",
      photo4k: "/assets/marketing/fotos4k/canon_pongo_4k.jpg",
      tip: "Consejo del asesor: publica este flyer el jueves o viernes en Instagram y estados de WhatsApp destacando el ahorro de la Preventa Todo Soporte ($490 USD hasta julio 2027).",
      tip_en: "Advisor tip: publish this flyer on Thursday or Friday on Instagram and WhatsApp Status highlighting the Early-Bird Full Support savings ($490 USD through July 2027).",
      reel_es: [
        "¿TE ATREVES A CRUZAR EL PONGO DE MAENIQUE?",
        "4 DÍAS · +300 KM · SANTUARIO MEGANTONI",
        "PREVENTA $490 · TODO SOPORTE INCLUIDO"
      ],
      reel_en: [
        "DARE TO RIDE INTO THE HIDDEN AMAZON?",
        "4 DAYS · +300 KM · MEGANTONI SANCTUARY",
        "EARLY BIRD $490 · FULL SUPPORT INCLUDED"
      ],
      caption_es: "🔥 CRUZA EL PONGO DE MAENIQUE SIN PREOCUPARTE POR NADA (06–10 OCT 2027)\nDe la sierra alta de Cusco al corazón del Santuario Nacional de Megantoni: 4 etapas, hospedaje previo en Quillabamba, comidas, campamento, bote para tu bicicleta y asistencia mecánica.\n\n🎟️ Preventa Todo Soporte: $490 USD\n🚴 Equipos de 6 corredores pagan solo 5 (Promo 6×5)\n📲 WhatsApp directo: +51 913 642 185\n\n#MTBPongoDeMaenique #CuscoMTB #Megantoni #CiclismoPeru",
      caption_en: "🌋 CONQUER PONGO DE MAENIQUE · FULL SUPPORT (OCT 06–10, 2027)\nRide +300 km from Cusco's Andes into Megantoni National Sanctuary with hotel night, camp meals, river bike boat & mechanical support included.\n\n🎟️ Early-Bird Full Support: $490 USD (6×5 team deal available)\n📲 WhatsApp: +51 913 642 185\n\n#MTBPongoDeMaenique #PeruMTB #Megantoni #AndesToAmazon"
    },
    equipos: {
      chip: "Clubes y Equipos 6×5",
      chip_en: "Clubs & Teams 6×5",
      flyer: "/assets/marketing/flyers/flyer_clubes_6x5_4k.jpg",
      flyerName: "flyer_clubes_6x5_mtb_pongo_4k.jpg",
      flyer_en: "/assets/marketing/flyers/flyer_clubes_6x5_en_4k.jpg",
      flyerName_en: "flyer_clubs_6x5_mtb_pongo_en_4k.jpg",
      photoThumb: "/assets/marketing/bote_megantoni.jpg",
      photo4k: "/assets/marketing/fotos4k/bote_megantoni_4k.jpg",
      tip: "Consejo del asesor: envíalo directo a los grupos de WhatsApp de capitanes y clubes ciclistas los martes o miércoles; la promo 6×5 dispara las inscripciones grupales.",
      tip_en: "Advisor tip: send directly to cycling club captains and WhatsApp groups on Tuesday or Wednesday; the 6×5 team deal boosts group bookings fast.",
      reel_es: [
        "¿CUÁNTO FALTA PARA EL VIAJE DE TU CLUB?",
        "6 CICLISTAS EN LA SELVA · SOLO PAGAN 5",
        "06 AL 10 OCT 2027 · CUPÓN CLUB +10% OFF"
      ],
      reel_en: [
        "READY FOR YOUR CLUB'S EPIC EXPEDITION?",
        "REGISTER 6 RIDERS · PAY ONLY 5 SPOTS",
        "OCT 06–10, 2027 · CLUB DISCOUNTS READY"
      ],
      caption_es: "🚴‍♂️ TRAE A TU CLUB AL PONGO DE MAENIQUE 2027: ¡CORREN 6 Y PAGAN SOLO 5!\nArma tu pelotón (Elite, Masters, Damas, E-Bike, Gravel o Duplas) y recorran juntos los pasos altoandinos y la selva amazónica de Cusco.\n\n✅ Promo 6×5 automática\n✅ +10 % de descuento adicional para clubes afiliados\n📲 Coordina a tu equipo por WhatsApp: +51 913 642 185\n\n#MTBPongoDeMaenique #ClubesMTB #CiclismoPeru #LaConvencion",
      caption_en: "🚴‍♂️ BRING YOUR CYCLING CLUB TO PONGO DE MAENIQUE 2027 — RIDE 6, PAY FOR 5!\nLine up your crew across Elite, Masters, Women, E-Bike, Gravel & Pairs.\n\n✅ Automatic 6×5 team discount + 10% Club Savings\n📲 WhatsApp: +51 913 642 185\n\n#MTBPongoDeMaenique #MTBClub #PeruCycling"
    },
    aventura: {
      chip: "Aventura Megantoni",
      chip_en: "Megantoni Adventure",
      flyer: "/assets/marketing/flyers/flyer_aventura_megantoni_4k.jpg",
      flyerName: "flyer_aventura_megantoni_4k.jpg",
      flyer_en: "/assets/marketing/flyers/flyer_aventura_megantoni_en_4k.jpg",
      flyerName_en: "flyer_megantoni_adventure_en_4k.jpg",
      photoThumb: "/assets/marketing/tonkini_finisher.jpg",
      photo4k: "/assets/marketing/fotos4k/tonkini_finisher_4k.jpg",
      tip: "Consejo del asesor: ideal para inspirar a ciclistas de Lima, provincias y extranjeros que buscan naturaleza real, cascadas, bote fluvial y comunidades Matsigenka.",
      tip_en: "Advisor tip: ideal to inspire international and adventure cyclists seeking dramatic waterfalls, river bike boats, and authentic Matsigenka culture.",
      reel_es: [
        "MÁS DE 30 CASCADAS CAYENDO AL RÍO URUBAMBA",
        "BOTE FLUVIAL CON TU BICI HACIA MEGANTONI",
        "MEDALLA FINISHER EN CASCADA TONKINI · OCT 2027"
      ],
      reel_en: [
        "OVER 30 WATERFALLS ABOVE THE URUBAMBA RIVER",
        "DEDICATED BIKE BOAT INTO MEGANTONI",
        "FINISHER MEDAL AT TONKINI WATERFALL · OCT 2027"
      ],
      caption_es: "🌿 LA SELVA OCULTA DE CUSCO TE ESPERA (06 AL 10 DE OCTUBRE 2027)\nDesciende de 2,800 a 350 msnm, convive con comunidades Matsigenka, cruza el río en nuestro bote exclusivo de bicicletas y levanta tu Medalla Finisher frente a la Caída de Agua Tonkini.\n\n📲 Más info por WhatsApp: +51 913 642 185\n\n#SantuarioMegantoni #PongoDeMaenique #TurismoAventura #Cusco",
      caption_en: "🌿 DISCOVER CUSCO'S HIDDEN RAINFOREST BY MOUNTAIN BIKE (OCT 06–10, 2027)\nDescend from 2,800m cloud forest to the Urubamba canyon & celebrate at Tonkini Waterfall inside Megantoni National Sanctuary.\n\n📲 WhatsApp: +51 913 642 185\n\n#Megantoni #PongoDeMaenique #PeruAdventure"
    },
    acompanante: {
      chip: "Paquete Acompañante",
      chip_en: "Companion Package",
      flyer: "/assets/marketing/flyers/flyer_acompanante_490_4k.jpg",
      flyerName: "flyer_acompanante_490_4k.jpg",
      flyer_en: "/assets/marketing/flyers/flyer_acompanante_490_en_4k.jpg",
      flyerName_en: "flyer_companion_490_en_4k.jpg",
      photoThumb: "/assets/marketing/campamento_selva.jpg",
      photo4k: "/assets/marketing/fotos4k/campamento_selva_4k.jpg",
      tip: "Consejo del asesor: excelente para que cada corredor invite a su pareja o familia; muchos ciclistas deciden inscribirse cuando saben que su acompañante va cómodo y con guía.",
      tip_en: "Advisor tip: perfect for athletes inviting partners or family; riders commit faster when their companion gets tourist van transport, a guide & full meals.",
      reel_es: [
        "NO NECESITAS COMPETIR PARA VIVIR EL PONGO",
        "MOVILIDAD TURÍSTICA + GUÍA OFICIAL + BOTE FLUVIAL",
        "PAQUETE ACOMPAÑANTE $490 · CUSCO – MEGANTONI"
      ],
      reel_en: [
        "SHARE THE EXPEDITION WITHOUT RACING",
        "TOURIST VAN + OFFICIAL GUIDE + RIVER BOAT",
        "COMPANION PACKAGE $490 · CUSCO – MEGANTONI"
      ],
      caption_es: "🚤 VIVE EL PONGO DE MAENIQUE SIN NECESIDAD DE PEDALEAR\nCon el Paquete Acompañante ($490 USD) viajas junto a tu corredor favorito con 1 noche de hotel, asiento en movilidad turística y guía oficial en las 3 etapas, bote fluvial al Santuario Megantoni, campamentos y alimentación.\n\n📲 Separa cupos: +51 913 642 185\n\n#AcompananteMTB #Megantoni #Cusco #ViajeEnPareja",
      caption_en: "🚤 EXPERIENCE PONGO DE MAENIQUE WITHOUT RACING\nOur Companion Package ($490 USD) includes hotel night, tourist transport + official guide across all 3 stages, Megantoni river boat & camp meals.\n\n📲 WhatsApp: +51 913 642 185\n\n#Megantoni #PongoDeMaenique #PeruTravel"
    }
  };

  const PHOTO_SCENES = [
    { key: "preventa", label: "Cañón del Pongo al Amanecer", label_en: "Pongo Canyon at Sunrise", thumb: "/assets/marketing/canon_pongo.jpg", full4k: "/assets/marketing/fotos4k/canon_pongo_4k.jpg" },
    { key: "equipos", label: "Bote Fluvial con Bicis en Megantoni", label_en: "River Bike Boat in Megantoni", thumb: "/assets/marketing/bote_megantoni.jpg", full4k: "/assets/marketing/fotos4k/bote_megantoni_4k.jpg" },
    { key: "aventura", label: "Meta Finisher en Cascada Tonkini", label_en: "Finisher Ceremony at Tonkini Waterfall", thumb: "/assets/marketing/tonkini_finisher.jpg", full4k: "/assets/marketing/fotos4k/tonkini_finisher_4k.jpg" },
    { key: "acompanante", label: "Campamento en Selva al Atardecer", label_en: "Jungle Basecamp at Dusk", thumb: "/assets/marketing/campamento_selva.jpg", full4k: "/assets/marketing/fotos4k/campamento_selva_4k.jpg" }
  ];

  const imgCache = {};
  function loadImg(src) {
    if (imgCache[src]) return imgCache[src];
    imgCache[src] = new Promise((resolve) => {
      const im = new Image();
      im.onload = () => resolve(im);
      im.onerror = () => resolve(null);
      im.src = src;
    });
    return imgCache[src];
  }

  function drawCover(ctx, img, w, h, zoomFactor) {
    if (!img) {
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "#142919");
      g.addColorStop(1, "#0B111A");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      return;
    }
    const z = zoomFactor || 1;
    const scale = Math.max(w / img.width, h / img.height) * z;
    const dw = img.width * scale;
    const dh = img.height * scale;
    ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
  }

  function drawRoundRect(ctx, x, y, w, h, r) {
    const rr = Math.max(0, Math.min(r, w / 2, h / 2));
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.lineTo(x + w - rr, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
    ctx.lineTo(x + w, y + h - rr);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    ctx.lineTo(x + rr, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
    ctx.lineTo(x, y + rr);
    ctx.quadraticCurveTo(x, y, x + rr, y);
    ctx.closePath();
  }

  function wrapLines(ctx, text, maxWidth) {
    const words = String(text || "").split(/\s+/).filter(Boolean);
    const lines = [];
    let current = "";
    for (const w of words) {
      const test = current ? current + " " + w : w;
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = w;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function buildCopyTexts(campKey, lang) {
    const c = CAMPAIGNS[campKey] || CAMPAIGNS.preventa;
    if (lang === "en") {
      return {
        reel: `🎬 30s REEL SCRIPT · ${c.chip}\n• 00–03s Hook: Aerial drone reveal of Pongo de Maenique waterfalls. Text: "${c.reel_en[0]}"\n• 03–14s Adventure: Riders rolling out of Quillabamba & wooden boat carrying bikes on the Urubamba River. Text: "${c.reel_en[1]}"\n• 14–24s Value: Full Support $490 (lodging, meals, camps, mechanic & bike boat) · 6×5 team deal.\n• 24–30s Call to Action: Finisher celebration at Tonkini Waterfall. Text: "${c.reel_en[2]}"`,
        post: c.caption_en,
        wa: `🚴 *MTB Pongo de Maenique 2027 (Oct 06–10)*\n${c.reel_en[0]}\n• Early-Bird Full Support: *$490 USD* | Race-Only: *$255 USD*\n• Groups of 6 pay for only 5!\n\nInfo & registration: https://mtb-pongo-de-maenique-2026.vercel.app/`
      };
    }
    return {
      reel: `🎬 GUION DE REEL / TIKTOK (30 seg) · ${c.chip}\n• 00–03s Gancho: Toma aérea de las cascadas del Pongo de Maenique. Texto en pantalla: "${c.reel_es[0]}"\n• 03–14s Ruta en Selva: Salida desde Quillabamba + cruce en bote fluvial con las bicis por el Urubamba. Texto: "${c.reel_es[1]}"\n• 14–24s Oferta: Preventa Todo Soporte $490 USD (hospedaje, comidas, carpa, bote y mecánica) · Promo 6×5 equipos.\n• 24–30s Cierre: Ciclista celebrando en Cascada Tonkini. Texto: "${c.reel_es[2]}"`,
      post: c.caption_es,
      wa: `🚴‍♂️ *EDICIÓN 2027 · MTB PONGO DE MAENIQUE (06–10 Oct)*\n${c.reel_es[0]}\n• *Preventa Todo Soporte:* $490 USD (todo incluido)\n• *Solo Carrera:* $255 USD (S/ 850 PEN)\n• *Promo Clubes:* ¡corren 6 y pagan 5!\n\nMás info: https://mtb-pongo-de-maenique-2026.vercel.app/ · WhatsApp +51 913 642 185`
    };
  }

  function mount(containerEl) {
    if (!containerEl) return;

    const siteLang = localStorage.getItem("mtb_lang_2027") || "es";
    const isEn = siteLang === "en";
    containerEl.innerHTML = `<div id="mkt-studio-wrap" data-i18n-skip="1"></div>`;
    containerEl = containerEl.firstElementChild;

    let activeMode = "flyer"; // flyer | photo | reel | copy
    let activeCamp = "preventa";
    let activePhotoIdx = 0;
    let activeLang = siteLang;
    let reelAnimId = null;
    let mediaRecorderRef = null;
    let recordedBlobUrl = null;

    containerEl.innerHTML = `
      <!-- Asesor Creativo Encabezado Simple -->
      <div style="background:linear-gradient(135deg,#111827 0%,#1E461D 100%); color:#fff; border-radius:16px; padding:20px 24px; margin-bottom:18px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:14px;">
        <div style="display:flex; align-items:center; gap:14px;">
          <div style="width:48px; height:48px; border-radius:14px; background:#2D9236; display:flex; align-items:center; justify-content:center; font-size:24px; flex-shrink:0;">🎯</div>
          <div>
            <h2 style="margin:0; font-size:20px; font-weight:900; color:#fff;">${isEn ? "Creative Advisor · MTB Pongo de Maenique 2027" : "Asesor Creativo · MTB Pongo de Maenique 2027"}</h2>
            <div style="font-size:13px; color:#D1FAE5; margin-top:3px;">${isEn ? "I guide you in 2 simple steps to create & download 4K social campaigns." : "Te guío en 2 pasos simples para crear y descargar tu publicidad profesional en calidad 4K."}</div>
          </div>
        </div>
        <span style="background:rgba(220,154,14,0.2); border:1px solid #FDE047; color:#FEF08A; font-size:11.5px; font-weight:800; padding:6px 12px; border-radius:999px;">${isEn ? "4K ULTRA HD READY FOR SOCIAL MEDIA" : "CALIDAD ULTRA HD 4K LISTA PARA REDES"}</span>
      </div>

      <!-- Paso 1 + Paso 2 Controles Guiados -->
      <div class="adm-panel" style="margin-bottom:18px;">
        <div style="margin-bottom:16px;">
          <div style="font-size:12px; font-weight:800; text-transform:uppercase; color:#166534; margin-bottom:8px;">${isEn ? "Step 1 · What would you like to create today?" : "Paso 1 · ¿Qué quieres crear hoy?"}</div>
          <div id="mkt-mode-btns" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(190px, 1fr)); gap:10px;">
            <button type="button" class="mkt-mode-btn" data-mode="flyer" style="padding:12px 14px; border-radius:10px; font-weight:800; font-size:13px; cursor:pointer; font-family:inherit;">🎨 ${isEn ? "4K Pro Flyer" : "Flyer Profesional 4K"}</button>
            <button type="button" class="mkt-mode-btn" data-mode="photo" style="padding:12px 14px; border-radius:10px; font-weight:800; font-size:13px; cursor:pointer; font-family:inherit;">📸 ${isEn ? "4K Hyperrealistic Photo" : "Fotografía Hiperrealista 4K"}</button>
            <button type="button" class="mkt-mode-btn" data-mode="reel" style="padding:12px 14px; border-radius:10px; font-weight:800; font-size:13px; cursor:pointer; font-family:inherit;">🎥 ${isEn ? "Short 9:16 Reel" : "Reel Corto 9:16"}</button>
            <button type="button" class="mkt-mode-btn" data-mode="copy" style="padding:12px 14px; border-radius:10px; font-weight:800; font-size:13px; cursor:pointer; font-family:inherit;">✍️ ${isEn ? "Script & Post" : "Guion y Post"}</button>
          </div>
        </div>

        <div>
          <div style="font-size:12px; font-weight:800; text-transform:uppercase; color:#166534; margin-bottom:8px;">${isEn ? "Step 2 · Choose your campaign theme" : "Paso 2 · Elige el tema de tu campaña"}</div>
          <div id="mkt-camp-chips" style="display:flex; flex-wrap:wrap; gap:8px;">
            ${Object.entries(CAMPAIGNS).map(([k, v]) => `
              <button type="button" class="mkt-camp-chip" data-camp="${k}" style="padding:8px 14px; border-radius:999px; font-weight:700; font-size:12.5px; cursor:pointer; font-family:inherit;">${isEn ? v.chip_en : v.chip}</button>
            `).join("")}
          </div>
        </div>
      </div>

      <!-- Consejo Dinámico del Asesor -->
      <div id="mkt-advisor-tip" style="background:#ECFDF5; border-left:4px solid #2D9236; border-radius:10px; padding:12px 16px; margin-bottom:18px; font-size:13px; color:#14532D; font-weight:600;"></div>

      <!-- ÁREA ÚNICA DE TRABAJO (se muestra solo el modo activo) -->
      <div id="mkt-stage" class="adm-panel"></div>
    `;

    const stage = containerEl.querySelector("#mkt-stage");
    const tipBox = containerEl.querySelector("#mkt-advisor-tip");

    function stopReelLoop() {
      if (reelAnimId) {
        cancelAnimationFrame(reelAnimId);
        reelAnimId = null;
      }
      if (mediaRecorderRef && mediaRecorderRef.state === "recording") {
        try { mediaRecorderRef.stop(); } catch (e) {}
      }
    }

    function refreshControlsUI() {
      containerEl.querySelectorAll(".mkt-mode-btn").forEach((b) => {
        const on = b.dataset.mode === activeMode;
        b.style.background = on ? "#2D9236" : "#F9FAFB";
        b.style.color = on ? "#FFFFFF" : "#1F2937";
        b.style.border = on ? "2px solid #1E461D" : "1.5px solid #D1D5DB";
      });
      containerEl.querySelectorAll(".mkt-camp-chip").forEach((b) => {
        const on = b.dataset.camp === activeCamp;
        b.style.background = on ? "#111827" : "#FFFFFF";
        b.style.color = on ? "#FFFFFF" : "#374151";
        b.style.border = on ? "1.5px solid #111827" : "1.5px solid #D1D5DB";
      });
      tipBox.textContent = "💡 " + (isEn ? CAMPAIGNS[activeCamp].tip_en : CAMPAIGNS[activeCamp].tip);
    }

    async function renderStage() {
      stopReelLoop();
      refreshControlsUI();
      const camp = CAMPAIGNS[activeCamp] || CAMPAIGNS.preventa;
      const chipLabel = isEn ? camp.chip_en : camp.chip;

      /* ===== MODO 1: FLYER PROFESIONAL 4K ===== */
      if (activeMode === "flyer") {
        const flyerSrc = isEn ? camp.flyer_en : camp.flyer;
        const flyerDlName = isEn ? camp.flyerName_en : camp.flyerName;
        stage.innerHTML = `
          <div class="mkt-two-col">
            <div style="text-align:center; background:#0B111A; padding:16px; border-radius:14px;">
              <img id="mkt-flyer-img" src="${flyerSrc}" alt="Flyer 4K ${chipLabel}" style="width:100%; max-width:390px; height:auto; border-radius:10px; box-shadow:0 16px 38px rgba(0,0,0,0.45); display:block; margin:0 auto;" />
            </div>
            <div style="display:grid; gap:14px;">
              <div>
                <span style="display:inline-block; background:#FEF3C7; color:#92400E; font-size:11px; font-weight:800; padding:4px 10px; border-radius:999px;">ULTRA HD 4K · 2160×2893 px</span>
                <h3 style="margin:8px 0 6px 0; font-size:22px; font-weight:900; color:#111827;">${isEn ? "Ready Flyer:" : "Flyer listo:"} ${chipLabel}</h3>
                <p style="margin:0; font-size:13.5px; color:#4B5563; line-height:1.6;">${isEn ? "Sports editorial poster formatted for Instagram (4:5), Facebook, and WhatsApp sharing in crystal-clear 4K." : "Diseño editorial deportivo optimizado para publicar hoy mismo en Instagram (4:5), Facebook o enviar por WhatsApp sin perder nitidez."}</p>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:10px;">
                <a id="mkt-dl-flyer" href="${flyerSrc}" download="${flyerDlName}" class="btn-xs" style="padding:12px 18px; font-size:13.5px;">⬇️ ${isEn ? "Download 4K Flyer (JPG)" : "Descargar Flyer 4K (JPG)"}</a>
                <button type="button" id="mkt-next-flyer" class="btn-xs dark" style="padding:12px 16px; font-size:13px;">✨ ${isEn ? "Next Campaign Theme" : "Ver Otra Campaña"}</button>
              </div>
              <div style="border-top:1px solid #E5E7EB; padding-top:12px;">
                <button type="button" id="mkt-copy-flyer-text" class="btn-xs gold" style="padding:10px 14px;">📋 ${isEn ? "Copy suggested caption for this flyer" : "Copiar texto sugerido para acompañar este flyer"}</button>
                <div id="mkt-flyer-msg" style="margin-top:8px; font-size:12.5px; font-weight:700; color:#166534;"></div>
              </div>
            </div>
          </div>
        `;
        stage.querySelector("#mkt-next-flyer").addEventListener("click", () => {
          const keys = Object.keys(CAMPAIGNS);
          activeCamp = keys[(keys.indexOf(activeCamp) + 1) % keys.length];
          renderStage();
        });
        stage.querySelector("#mkt-copy-flyer-text").addEventListener("click", () => {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(isEn ? camp.caption_en : camp.caption_es).catch(() => {});
          }
          stage.querySelector("#mkt-flyer-msg").textContent = isEn
            ? "✅ Caption copied! Paste it alongside your 4K flyer on Instagram, Facebook or WhatsApp."
            : "✅ ¡Texto copiado! Pégalo junto al flyer en Instagram, Facebook o WhatsApp.";
        });
        return;
      }

      /* ===== MODO 2: FOTOGRAFÍA HIPERREALISTA 4K ===== */
      if (activeMode === "photo") {
        const sc = PHOTO_SCENES[activePhotoIdx] || PHOTO_SCENES[0];
        const scTitle = isEn ? sc.label_en : sc.label;
        stage.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
            <div>
              <span style="display:inline-block; background:#DBEAFE; color:#1E40AF; font-size:11px; font-weight:800; padding:4px 10px; border-radius:999px;">ULTRA HD 4K · 3840×2142 px</span>
              <h3 style="margin:6px 0 2px 0; font-size:20px; font-weight:900;">${scTitle}</h3>
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" id="mkt-gen-photo" class="btn-xs dark" style="padding:10px 14px;">📸 ${isEn ? "Prepare 4K Photo" : "Preparar Foto 4K"}</button>
              <a id="mkt-dl-photo" href="${sc.full4k}" download="${sc.key}_mtb_pongo_4k.jpg" class="btn-xs" style="padding:10px 16px; font-size:13px;">⬇️ ${isEn ? "Download 4K Photo (3840×2142)" : "Descargar Foto 4K (3840×2142)"}</a>
            </div>
          </div>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(190px, 1fr)); gap:10px; margin-bottom:14px;">
            ${PHOTO_SCENES.map((p, idx) => `
              <div class="mkt-photo-thumb" data-idx="${idx}" style="border:${idx === activePhotoIdx ? "2.5px solid #2D9236" : "1px solid #D1D5DB"}; border-radius:10px; overflow:hidden; cursor:pointer; background:#fff;">
                <img src="${p.thumb}" alt="${isEn ? p.label_en : p.label}" style="width:100%; height:96px; object-fit:cover; display:block;" />
                <div style="padding:7px 9px; font-size:11.5px; font-weight:700; color:#111827;">${isEn ? p.label_en : p.label}</div>
              </div>
            `).join("")}
          </div>
          <div id="mkt-photo-msg" style="font-size:12.5px; font-weight:700; color:#166534; margin-bottom:10px;"></div>
          <div style="background:#0B111A; padding:12px; border-radius:12px; text-align:center;">
            <img id="mkt-photo-img" src="${sc.full4k}" alt="${scTitle}" style="width:100%; max-width:860px; height:auto; border-radius:8px; display:block; margin:0 auto;" />
          </div>
        `;
        stage.querySelectorAll(".mkt-photo-thumb").forEach((card) => {
          card.addEventListener("click", () => {
            activePhotoIdx = Number(card.dataset.idx);
            activeCamp = PHOTO_SCENES[activePhotoIdx].key;
            renderStage();
          });
        });
        stage.querySelector("#mkt-gen-photo").addEventListener("click", () => {
          stage.querySelector("#mkt-photo-msg").textContent = isEn
            ? "✅ Watermark-free 4K photography ready to download and publish."
            : "✅ Fotografía 4K lista para publicar o descargar sin marcas de agua.";
        });
        return;
      }

      /* ===== MODO 3: REEL CORTO 9:16 ===== */
      if (activeMode === "reel") {
        const lines = isEn ? camp.reel_en : camp.reel_es;
        stage.innerHTML = `
          <div class="mkt-two-col">
            <div style="display:grid; gap:12px;">
              <div>
                <span style="display:inline-block; background:#F3E8FF; color:#6B21A8; font-size:11px; font-weight:800; padding:4px 10px; border-radius:999px;">${isEn ? "9:16 VERTICAL VIDEO · 9 SECONDS" : "VIDEO VERTICAL 9:16 · 9 SEGUNDOS"}</span>
                <h3 style="margin:6px 0 4px 0; font-size:20px; font-weight:900;">${isEn ? "Create Your Short Reel in 1 Click" : "Crea tu Reel Corto en 1 Clic"}</h3>
                <p style="margin:0; font-size:13px; color:#4B5563;">${isEn ? "Customize any of the 3 scene titles and click the green button to render & download your vertical video." : "Edita las 3 frases si deseas y pulsa el botón verde para animar y descargar tu video corto."}</p>
              </div>
              <div class="mtb-field"><label>${isEn ? "Scene 1 (0–3s)" : "Escena 1 (Segundos 0–3)"}</label><input id="mkt-reel-s1" value="${lines[0]}" /></div>
              <div class="mtb-field"><label>${isEn ? "Scene 2 (3–6s)" : "Escena 2 (Segundos 3–6)"}</label><input id="mkt-reel-s2" value="${lines[1]}" /></div>
              <div class="mtb-field"><label>${isEn ? "Scene 3 (6–9s)" : "Escena 3 (Segundos 6–9)"}</label><input id="mkt-reel-s3" value="${lines[2]}" /></div>
              <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center;">
                <button type="button" id="mkt-gen-reel" class="btn-xs" style="padding:11px 16px; font-size:13px;">🎬 ${isEn ? "Generate Short Reel (9s)" : "Crear Reel Corto (9 seg)"}</button>
                <a id="mkt-dl-reel" download="reel_mtb_pongo_2027.webm" href="#" class="btn-xs gold" style="display:none; padding:11px 16px; font-size:13px;">⬇️ ${isEn ? "Download Video (.webm)" : "Descargar Video (.webm)"}</a>
              </div>
              <div id="mkt-reel-status" style="background:#F3F4F6; border:1px solid #D1D5DB; border-radius:8px; padding:10px 12px; font-size:12.5px; font-weight:700; color:#111827;">
                ${isEn ? "Preview ready. Click \"Generate Short Reel\" to render the 9-second clip." : "Vista previa lista. Pulsa \"Crear Reel Corto\" para generar el video completo."}
              </div>
            </div>
            <div style="display:flex; justify-content:center;">
              <div style="width:min(270px, 100%); background:#090D16; padding:12px; border-radius:28px; border:3px solid #334155; box-shadow:0 18px 40px rgba(0,0,0,0.35);">
                <div style="width:60px; height:5px; background:#334155; border-radius:999px; margin:0 auto 10px auto;"></div>
                <canvas id="mkt-reel-canvas" width="540" height="960" style="width:100%; height:auto; border-radius:16px; display:block; background:#141916;"></canvas>
                <video id="mkt-reel-video" controls loop playsinline style="display:none; width:100%; border-radius:16px; background:#000;"></video>
              </div>
            </div>
          </div>
        `;

        const reelCanvas = stage.querySelector("#mkt-reel-canvas");
        const reelVideo = stage.querySelector("#mkt-reel-video");
        const reelStatus = stage.querySelector("#mkt-reel-status");
        const reelDl = stage.querySelector("#mkt-dl-reel");
        const s1El = stage.querySelector("#mkt-reel-s1");
        const s2El = stage.querySelector("#mkt-reel-s2");
        const s3El = stage.querySelector("#mkt-reel-s3");

        function drawReelFrame(ctx, imgs, logoImg, t1, t2, t3, elapsedSec) {
          const w = 540;
          const h = 960;
          const sceneIdx = Math.min(2, Math.floor(elapsedSec / 3));
          const progress = (elapsedSec % 3) / 3;
          const zoom = 1.0 + progress * 0.10;

          drawCover(ctx, imgs[sceneIdx], w, h, zoom);

          const g = ctx.createLinearGradient(0, 0, 0, h);
          g.addColorStop(0, "rgba(10, 18, 12, 0.58)");
          g.addColorStop(0.28, "rgba(10, 18, 12, 0.08)");
          g.addColorStop(0.62, "rgba(10, 18, 12, 0.25)");
          g.addColorStop(1, "rgba(10, 18, 12, 0.88)");
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, w, h);

          for (let i = 0; i < 3; i++) {
            const bx = 24 + i * 166;
            ctx.fillStyle = "rgba(255,255,255,0.28)";
            ctx.fillRect(bx, 18, 158, 4);
            const fill = i < sceneIdx ? 1 : (i === sceneIdx ? progress : 0);
            ctx.fillStyle = "#4ADE80";
            ctx.fillRect(bx, 18, Math.round(158 * fill), 4);
          }

          if (logoImg) {
            const lh = 48;
            const lw = Math.round((logoImg.width / logoImg.height) * lh);
            ctx.drawImage(logoImg, 24, 38, lw, lh);
          }

          ctx.fillStyle = "rgba(220, 154, 14, 0.95)";
          drawRoundRect(ctx, 24, 622, 224, 30, 14);
          ctx.fill();
          ctx.fillStyle = "#111827";
          ctx.font = "800 13px Montserrat, sans-serif";
          ctx.textBaseline = "middle";
          ctx.fillText(isEn ? `SCENE ${sceneIdx + 1} OF 3 · OCT 2027` : `ESCENA ${sceneIdx + 1} DE 3 · OCT 2027`, 38, 637);
          ctx.textBaseline = "alphabetic";

          const titles = [t1, t2, t3];
          ctx.fillStyle = "#FFFFFF";
          ctx.font = "900 32px Montserrat, sans-serif";
          ctx.shadowColor = "rgba(0,0,0,0.8)";
          ctx.shadowBlur = 12;
          const wrapped = wrapLines(ctx, (titles[sceneIdx] || "").toUpperCase(), w - 52).slice(0, 3);
          let ty = 692;
          for (const ln of wrapped) {
            ctx.fillText(ln, 24, ty);
            ty += 40;
          }
          ctx.shadowBlur = 0;

          ctx.fillStyle = "rgba(20, 83, 45, 0.94)";
          ctx.fillRect(0, h - 84, w, 84);
          ctx.fillStyle = "#FDE047";
          ctx.fillRect(0, h - 84, w, 3);
          ctx.fillStyle = "#FFFFFF";
          ctx.font = "800 18px Montserrat, sans-serif";
          ctx.fillText(isEn ? "EARLY BIRD $490 · 6×5 TEAM DEAL" : "PREVENTA $490 · PROMO EQUIPOS 6×5", 24, h - 48);
          ctx.fillStyle = "#BBF7D0";
          ctx.font = "600 14px Montserrat, sans-serif";
          ctx.fillText("WhatsApp +51 913 642 185 · Cusco – Megantoni", 24, h - 20);
        }

        const imgsP = Promise.all([
          loadImg("/assets/marketing/canon_pongo.jpg"),
          loadImg("/assets/marketing/bote_megantoni.jpg"),
          loadImg("/assets/marketing/tonkini_finisher.jpg")
        ]);
        const logoP = loadImg("/wp-content/uploads/2025/11/logo-blanco.png");

        Promise.all([imgsP, logoP]).then(([imgs, logoImg]) => {
          if (!document.body.contains(reelCanvas)) return;
          drawReelFrame(reelCanvas.getContext("2d"), imgs, logoImg, s1El.value, s2El.value, s3El.value, 0.2);
        });

        stage.querySelector("#mkt-gen-reel").addEventListener("click", async () => {
          stopReelLoop();
          const [imgs, logoImg] = await Promise.all([imgsP, logoP]);
          if (!document.body.contains(reelCanvas)) return;

          reelVideo.style.display = "none";
          reelCanvas.style.display = "block";
          reelDl.style.display = "none";

          const ctx = reelCanvas.getContext("2d");
          const t1 = s1El.value;
          const t2 = s2El.value;
          const t3 = s3El.value;
          const chunks = [];
          let canRecord = false;

          try {
            if (typeof reelCanvas.captureStream === "function" && typeof window.MediaRecorder === "function") {
              const stream = reelCanvas.captureStream(24);
              const mime = MediaRecorder.isTypeSupported("video/webm;codecs=vp8")
                ? "video/webm;codecs=vp8"
                : (MediaRecorder.isTypeSupported("video/webm") ? "video/webm" : "");
              if (mime) {
                mediaRecorderRef = new MediaRecorder(stream, { mimeType: mime });
                mediaRecorderRef.ondataavailable = (e) => { if (e.data && e.data.size > 0) chunks.push(e.data); };
                mediaRecorderRef.onstop = () => {
                  if (chunks.length) {
                    if (recordedBlobUrl) URL.revokeObjectURL(recordedBlobUrl);
                    const blob = new Blob(chunks, { type: "video/webm" });
                    recordedBlobUrl = URL.createObjectURL(blob);
                    reelVideo.src = recordedBlobUrl;
                    reelDl.href = recordedBlobUrl;
                    reelDl.style.display = "inline-flex";
                    reelStatus.textContent = isEn ? "✅ 9-second Reel ready to download (.webm)!" : "✅ ¡Reel de 9 segundos listo para descargar en .webm!";
                  }
                };
                mediaRecorderRef.start(250);
                canRecord = true;
              }
            }
          } catch (e) {
            canRecord = false;
          }

          reelStatus.textContent = isEn ? "🎥 Recording scene 1 of 3 (9 seconds)..." : "🎥 Grabando escena 1 de 3 (9 segundos)...";
          const startTs = performance.now();
          const totalDur = 9.0;

          function tick(now) {
            if (!document.body.contains(reelCanvas)) return;
            const elapsed = (now - startTs) / 1000;
            const sc = Math.min(3, Math.floor((elapsed % totalDur) / 3) + 1);
            if (elapsed < totalDur) {
              drawReelFrame(ctx, imgs, logoImg, t1, t2, t3, elapsed);
              reelStatus.textContent = isEn
                ? `🎥 Recording scene ${sc} of 3 (${Math.ceil(totalDur - elapsed)}s)...`
                : `🎥 Grabando escena ${sc} de 3 (${Math.ceil(totalDur - elapsed)}s)...`;
              reelAnimId = requestAnimationFrame(tick);
            } else {
              drawReelFrame(ctx, imgs, logoImg, t1, t2, t3, 8.95);
              if (canRecord && mediaRecorderRef && mediaRecorderRef.state === "recording") {
                mediaRecorderRef.stop();
              } else {
                reelStatus.textContent = isEn ? "✅ 9-second preview completed!" : "✅ ¡Vista previa de 9 segundos completada!";
              }
              const loopStart = performance.now();
              const loopPreview = (t) => {
                if (!document.body.contains(reelCanvas)) return;
                drawReelFrame(ctx, imgs, logoImg, t1, t2, t3, ((t - loopStart) / 1000) % totalDur);
                reelAnimId = requestAnimationFrame(loopPreview);
              };
              reelAnimId = requestAnimationFrame(loopPreview);
            }
          }
          reelAnimId = requestAnimationFrame(tick);
        });
        return;
      }

      /* ===== MODO 4: GUION Y POST ===== */
      if (activeMode === "copy") {
        const res = buildCopyTexts(activeCamp, activeLang);
        stage.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
            <div>
              <h3 style="margin:0; font-size:20px; font-weight:900;">✍️ ${isEn ? "Video Script, Social Post & WhatsApp" : "Guion de Video, Post y WhatsApp"} · ${chipLabel}</h3>
              <div style="font-size:12.5px; color:#4B5563;">${isEn ? "Edit freely or copy any text in 1 click." : "Edita libremente o copia con 1 clic el texto que necesites."}</div>
            </div>
            <div style="display:flex; gap:8px; align-items:center;">
              <select id="mkt-lang-sel" style="padding:7px 10px; border:1px solid #D1D5DB; border-radius:8px; font-size:12.5px; font-weight:700;">
                <option value="es" ${activeLang === "es" ? "selected" : ""}>${isEn ? "Spanish" : "Español"}</option>
                <option value="en" ${activeLang === "en" ? "selected" : ""}>${isEn ? "English" : "Inglés"}</option>
              </select>
              <button type="button" id="mkt-gen-copy" class="btn-xs" style="padding:9px 14px;">✨ ${isEn ? "Write Script & Post" : "Redactar Guion y Post"}</button>
            </div>
          </div>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:14px;">
            <div class="mtb-field">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
                <label style="margin:0;">${isEn ? "Reel Script (30s)" : "Guion de Reel (30 seg)"}</label>
                <button type="button" class="btn-xs dark mkt-copy-one" data-target="mkt-out-reel" style="padding:3px 8px;font-size:11px;">📋 ${isEn ? "Copy" : "Copiar"}</button>
              </div>
              <textarea id="mkt-out-reel" rows="8">${res.reel}</textarea>
            </div>
            <div class="mtb-field">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
                <label style="margin:0;">${isEn ? "Instagram / Facebook Post" : "Post Instagram / Facebook"}</label>
                <button type="button" class="btn-xs dark mkt-copy-one" data-target="mkt-out-post" style="padding:3px 8px;font-size:11px;">📋 ${isEn ? "Copy" : "Copiar"}</button>
              </div>
              <textarea id="mkt-out-post" rows="8">${res.post}</textarea>
            </div>
            <div class="mtb-field">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
                <label style="margin:0;">${isEn ? "WhatsApp Group Message" : "Mensaje WhatsApp"}</label>
                <button type="button" class="btn-xs dark mkt-copy-one" data-target="mkt-out-wa" style="padding:3px 8px;font-size:11px;">📋 ${isEn ? "Copy" : "Copiar"}</button>
              </div>
              <textarea id="mkt-out-wa" rows="8">${res.wa}</textarea>
            </div>
          </div>
          <div id="mkt-copy-msg" style="margin-top:10px; font-size:12.5px; font-weight:700; color:#166534;"></div>
        `;
        stage.querySelector("#mkt-lang-sel").addEventListener("change", (e) => {
          activeLang = e.target.value;
          renderStage();
        });
        stage.querySelector("#mkt-gen-copy").addEventListener("click", () => {
          const fresh = buildCopyTexts(activeCamp, activeLang);
          stage.querySelector("#mkt-out-reel").value = fresh.reel;
          stage.querySelector("#mkt-out-post").value = fresh.post;
          stage.querySelector("#mkt-out-wa").value = fresh.wa;
          stage.querySelector("#mkt-copy-msg").textContent = isEn ? "✅ Copy generated in your selected language!" : "✅ ¡Textos redactados en tu idioma elegido!";
        });
        stage.querySelectorAll(".mkt-copy-one").forEach((btn) => {
          btn.addEventListener("click", () => {
            const val = stage.querySelector("#" + btn.dataset.target).value;
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(val).catch(() => {});
            }
            stage.querySelector("#mkt-copy-msg").textContent = isEn ? "✅ Copied to clipboard!" : "✅ ¡Texto copiado al portapapeles!";
          });
        });
      }
    }

    containerEl.querySelectorAll(".mkt-mode-btn").forEach((b) => {
      b.addEventListener("click", () => {
        activeMode = b.dataset.mode;
        renderStage();
      });
    });

    containerEl.querySelectorAll(".mkt-camp-chip").forEach((b) => {
      b.addEventListener("click", () => {
        activeCamp = b.dataset.camp;
        const foundIdx = PHOTO_SCENES.findIndex((p) => p.key === activeCamp);
        if (foundIdx >= 0) activePhotoIdx = foundIdx;
        renderStage();
      });
    });

    renderStage();
  }

  window.MTBMarketingStudio = { mount };
})();
