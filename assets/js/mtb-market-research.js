/* ==========================================================================
   MTB Pongo de Maenique · Asesor Senior de Investigación de Mercados (Extranjeros)
   Inteligencia comercial para captar ciclistas internacionales ($490-$590 USD)
   ========================================================================== */
(function () {
  "use strict";

  const MARKETS = [
    {
      id: "usa",
      flag: "🇺🇸",
      name_es: "Estados Unidos",
      name_en: "United States",
      demand_es: "Muy Alta (Top #1)",
      demand_en: "Very High (Rank #1)",
      leadTime_es: "5 a 8 meses antes",
      leadTime_en: "5–8 months ahead",
      favPkg_es: "Todo Soporte + Acompañante",
      favPkg_en: "Full Support + Companion",
      ticket: "$490 – $980 USD",
      spendTrip: "$3,200 – $4,500 USD viaje total",
      hubs_es: "Colorado (Denver/Boulder), California (Bay Area/SoCal), Utah (Moab), Texas (Austin), Florida",
      hubs_en: "Colorado (Denver/Boulder), California (Bay Area/SoCal), Utah (Moab), Texas (Austin), Florida",
      insights_es: "Buscan experiencias 'Andes-to-Amazon' con logística resuelta (caja de bici desde aeropuerto, hoteles, botes y SERNANP). Tienen la mayor adopción en E-Bike Abierto y Gravel.",
      insights_en: "Seek turnkey 'Andes-to-Amazon' expeditions (airport bike-box storage, hotel, river boats & SERNANP permits). Highest E-Bike & Gravel adoption.",
      channels: [
        { label_es: "Meta Ads (Reels IG/FB)", label_en: "Meta Ads (IG/FB Reels)", pct: 40, color: "#2D9236" },
        { label_es: "Google Search (Inglés)", label_en: "Google Search (English)", pct: 30, color: "#1D4ED8" },
        { label_es: "YouTube & Strava Clubs", label_en: "YouTube & Strava Clubs", pct: 20, color: "#DC9A0E" },
        { label_es: "Operadores MTB USA", label_en: "US MTB Tour Operators", pct: 10, color: "#6B21A8" }
      ],
      age: "34 – 62",
      langAd_es: "Inglés (USA)",
      langAd_en: "English (US)",
      bestMonths_es: "Enero a Junio 2027 (Reserva de vacaciones largas)",
      bestMonths_en: "Jan – June 2027 (Long-haul vacation planning)",
      interests_es: "Mountain biking, Gravel cycling, Bikepacking, Leadville 100, Cape Epic, Adventure travel Peru, Machu Picchu",
      interests_en: "Mountain biking, Gravel cycling, Bikepacking, Leadville 100, Cape Epic, Adventure travel Peru, Machu Picchu",
      keywords_es: "mountain bike race Peru, Peru MTB stage race 2027, Cusco to Amazon bike tour, Andes Amazon cycling",
      keywords_en: "mountain bike race Peru, Peru MTB stage race 2027, Cusco to Amazon bike tour, Andes Amazon cycling",
      cplAvg: 11,
      convRate: 0.055,
      avgOrder: 580
    },
    {
      id: "europe",
      flag: "🇪🇺",
      name_es: "Europa (DACH / ES / FR)",
      name_en: "Europe (DACH / ES / FR)",
      demand_es: "Alta · Gran Estadía",
      demand_en: "High · Long Stays",
      leadTime_es: "6 a 9 meses antes",
      leadTime_en: "6–9 months ahead",
      favPkg_es: "Todo Soporte ($490–$590)",
      favPkg_en: "Full Support ($490–$590)",
      ticket: "$490 – $590 USD",
      spendTrip: "$3,500 – $5,200 USD viaje total",
      hubs_es: "Alemania (Múnich/Mittelgebirge), Suiza (Zúrich/Valais), España (Madrid/Barcelona/Andalucía), Francia (Alpes)",
      hubs_en: "Germany (Munich/Alps), Switzerland (Zurich/Valais), Spain (Madrid/Barcelona), France (Alps)",
      insights_es: "En octubre termina la temporada europea y buscan clima cálido épico. Valoran muchísimo la certificación SERNANP, cero huella en Megantoni y respeto por comunidades Matsigenka.",
      insights_en: "October hits right as Europe turns cold. Riders value conservation (SERNANP permits), zero-trace protocols in Megantoni, and authentic Matsigenka culture.",
      channels: [
        { label_es: "Meta Ads (IG/FB)", label_en: "Meta Ads (IG/FB)", pct: 35, color: "#2D9236" },
        { label_es: "Google Search (EN/ES/DE)", label_en: "Google Search (EN/ES/DE)", pct: 35, color: "#1D4ED8" },
        { label_es: "Medios & Clubs MTB EU", label_en: "EU MTB Media & Clubs", pct: 20, color: "#DC9A0E" },
        { label_es: "Agencias Receptivas", label_en: "Inbound Travel Agencies", pct: 10, color: "#6B21A8" }
      ],
      age: "32 – 58",
      langAd_es: "Inglés + Español (para España)",
      langAd_en: "English + Spanish (Spain)",
      bestMonths_es: "Febrero a Julio 2027 (Cierre de temporada verano EU)",
      bestMonths_en: "Feb – July 2027 (Pre-Autumn escape window)",
      interests_es: "Absa Cape Epic, Bike Transalp, Titan Desert, Trans-Andes, Cross-country cycling, Ecotourism Peru",
      interests_en: "Absa Cape Epic, Bike Transalp, Titan Desert, Trans-Andes, Cross-country cycling, Ecotourism Peru",
      keywords_es: "MTB stage race South America, career MTB Perou / Peru, etappenrennen mountainbike Sudamerika",
      keywords_en: "MTB stage race South America, Peru jungle MTB stage race, Andes Amazon bike expedition",
      cplAvg: 12,
      convRate: 0.052,
      avgOrder: 550
    },
    {
      id: "chile",
      flag: "🇨🇱",
      name_es: "Chile (Equipos 6×5)",
      name_en: "Chile (6×5 Clubs)",
      demand_es: "Muy Alta · Cierre Rápido",
      demand_en: "Very High · Fast Close",
      leadTime_es: "2 a 5 meses antes",
      leadTime_en: "2–5 months ahead",
      favPkg_es: "Promo Grupos 6×5 + Club 10%",
      favPkg_en: "6×5 Team Deal + 10% Club",
      ticket: "$490 – $2,450 USD / grupo",
      spendTrip: "Vuelo corto 3.5h a Cusco",
      hubs_es: "Santiago (Las Condes/Lo Barnechea), Viña del Mar, Concepción, Valdivia, Puerto Varas",
      hubs_en: "Santiago, Viña del Mar, Concepción, Valdivia, Puerto Varas",
      insights_es: "Comunidad MTB enorme y altamente competitiva en Masters (30–59) y E-Bike. La cercanía aérea a Cusco hace que viajen en grupos de 4 a 8 amigos usando la Promo 6×5.",
      insights_en: "Huge, competitive Masters & E-Bike community. Short flights to Cusco fuel 4–8 rider club groups locking in the 6×5 team promotion.",
      channels: [
        { label_es: "Instagram Reels & WhatsApp", label_en: "Instagram Reels & WhatsApp", pct: 45, color: "#2D9236" },
        { label_es: "Clubes & Tiendas Chile", label_en: "Chile Clubs & Shops", pct: 25, color: "#DC9A0E" },
        { label_es: "Google Search (Español)", label_en: "Google Search (Spanish)", pct: 20, color: "#1D4ED8" },
        { label_es: "Meta Lookalike Compradores", label_en: "Meta Buyer Lookalikes", pct: 10, color: "#6B21A8" }
      ],
      age: "28 – 56",
      langAd_es: "Español LATAM",
      langAd_en: "Spanish (LATAM)",
      bestMonths_es: "Abril a Septiembre 2027 (Feriado 18 Sep / Oct)",
      bestMonths_en: "Apr – September 2027 (Fast conversion window)",
      interests_es: "Desafío Trek Subaru, Transandes Challenge, Conquista Volcán Osorno, Ciclismo de montaña, E-MTB Chile",
      interests_en: "Transandes Challenge, XC Marathon Chile, E-MTB, Mountain biking clubs",
      keywords_es: "carrera mtb por etapas cusco, pongo de maenique mtb 2027, viaje bicicleta selva peru",
      keywords_en: "carrera mtb por etapas cusco, pongo de maenique mtb 2027, viaje bicicleta selva peru",
      cplAvg: 5.5,
      convRate: 0.068,
      avgOrder: 540
    },
    {
      id: "colombia",
      flag: "🇨🇴",
      name_es: "Colombia (Alto Nivel)",
      name_en: "Colombia (Top Riders)",
      demand_es: "Alta · Cultura Escaladora",
      demand_en: "High · Climbing Culture",
      leadTime_es: "3 a 6 meses antes",
      leadTime_en: "3–6 months ahead",
      favPkg_es: "Todo Soporte / Duplas Mixta",
      favPkg_en: "Full Support / Mixed Pairs",
      ticket: "$490 – $980 USD",
      spendTrip: "Muy sensibles a altimetría +4,500m",
      hubs_es: "Medellín (Antioquia), Bogotá, Cali, Manizales, Bucaramanga",
      hubs_en: "Medellín (Antioquia), Bogotá, Cali, Manizales, Bucaramanga",
      insights_es: "Aman los números de desnivel (+4,500 msnm) y la selva amazónica peruana. Altísima participación de mujeres en Damas Abierto y Duplas Mixta.",
      insights_en: "Obsessed with big elevation (+4,500 m) and jungle epics. Strong female participation across Women Open and Mixed Pairs.",
      channels: [
        { label_es: "Instagram Reels (Altimetría)", label_en: "Instagram Reels (Elevation)", pct: 45, color: "#2D9236" },
        { label_es: "Clubes Antioquia & Bogotá", label_en: "Antioquia & Bogotá Clubs", pct: 25, color: "#DC9A0E" },
        { label_es: "Google Search", label_en: "Google Search", pct: 20, color: "#1D4ED8" },
        { label_es: "YouTube Ciclismo MTB", label_en: "YouTube MTB Creators", pct: 10, color: "#6B21A8" }
      ],
      age: "25 – 52",
      langAd_es: "Español LATAM",
      langAd_en: "Spanish (LATAM)",
      bestMonths_es: "Marzo a Agosto 2027",
      bestMonths_en: "Mar – August 2027",
      interests_es: "Leyenda del Dorado MTB, Travesía Colombia, Gravel Colombia, Ciclomontañismo Medellín",
      interests_en: "La Leyenda del Dorado MTB, Gravel Colombia, Mountain biking",
      keywords_es: "carrera mtb peru selva, pongo de maenique inscripcion, mtb cusco 2027",
      keywords_en: "carrera mtb peru selva, pongo de maenique registration, mtb cusco 2027",
      cplAvg: 4.8,
      convRate: 0.055,
      avgOrder: 520
    },
    {
      id: "arg_bra",
      flag: "🇦🇷🇧🇷",
      name_es: "Argentina & Brasil",
      name_en: "Argentina & Brazil",
      demand_es: "Alta · Veteranos de Etapas",
      demand_en: "High · Stage Veterans",
      leadTime_es: "3 a 6 meses antes",
      leadTime_en: "3–6 months ahead",
      favPkg_es: "Promo 6×5 · Gravel & Masters",
      favPkg_en: "6×5 Teams · Gravel & Masters",
      ticket: "$490 – $2,450 USD",
      spendTrip: "Viajan en delegaciones de club",
      hubs_es: "Mendoza, Córdoba, Buenos Aires, Bariloche, São Paulo, Curitiba, Belo Horizonte",
      hubs_en: "Mendoza, Córdoba, Buenos Aires, Bariloche, São Paulo, Curitiba, Belo Horizonte",
      insights_es: "Miles de corredores habituados a Brasil Ride y Desafío Río Pinto que buscan un reto internacional icónico fuera de casa con precio Todo Soporte accesible ($490 USD).",
      insights_en: "Thousands of Brasil Ride & Río Pinto alumni seeking an iconic international stage race at an accessible $490 Full Support price.",
      channels: [
        { label_es: "Meta Ads (ES + Portugués)", label_en: "Meta Ads (ES + PT/EN)", pct: 45, color: "#2D9236" },
        { label_es: "Grupos Brasil Ride / Río Pinto", label_en: "Stage-Race Alumni Groups", pct: 30, color: "#DC9A0E" },
        { label_es: "Google Search", label_en: "Google Search", pct: 15, color: "#1D4ED8" },
        { label_es: "Strava Clubs", label_en: "Strava Clubs", pct: 10, color: "#6B21A8" }
      ],
      age: "30 – 58",
      langAd_es: "Español / Inglés (+ anuncios claros para Brasil)",
      langAd_en: "Spanish / English (visual Reels work great in Brazil)",
      bestMonths_es: "Marzo a Agosto 2027",
      bestMonths_en: "Mar – August 2027",
      interests_es: "Brasil Ride, Desafío del Río Pinto, Trasmontaña Tucumán, Cross Country Marathon, Gravel Bike",
      interests_en: "Brasil Ride, Desafío Río Pinto, XCM, Gravel Bike",
      keywords_es: "competencia mtb peru cusco, viagem bicicleta cusco selva, desafio mtb sudamerica",
      keywords_en: "competencia mtb peru cusco, bike trip cusco jungle, south america mtb race",
      cplAvg: 5.2,
      convRate: 0.055,
      avgOrder: 530
    },
    {
      id: "uk_can_au",
      flag: "🇨🇦🇬🇧",
      name_es: "Canadá, UK & Australia",
      name_en: "Canada, UK & Australia",
      demand_es: "Media-Alta · Máximo Gasto",
      demand_en: "Med-High · Top Spend",
      leadTime_es: "6 a 10 meses antes",
      leadTime_en: "6–10 months ahead",
      favPkg_es: "Todo Soporte + Acompañante",
      favPkg_en: "Full Support + Companion",
      ticket: "$590 – $1,080 USD",
      spendTrip: "Combinan con Machu Picchu + Valle Sagrado",
      hubs_es: "Vancouver/Whistler, Calgary, Toronto, Londres, Edimburgo, Sídney, Melbourne",
      hubs_en: "Vancouver/Whistler, Calgary, Toronto, London, Edinburgh, Sydney, Melbourne",
      insights_es: "Buscan paquetes largos de 2 semanas en Perú combinando carrera + turismo. Respondan excelente a videos de botes fluviales con bicis y medalla Finisher en cascada Tonkini.",
      insights_en: "Plan 2-week Peru trips pairing the race with Sacred Valley & Machu Picchu. High response to river-boat bike videos & Tonkini Waterfall finish.",
      channels: [
        { label_es: "YouTube & Reels en Inglés", label_en: "YouTube & English Reels", pct: 40, color: "#2D9236" },
        { label_es: "Google Search (EN)", label_en: "Google Search (EN)", pct: 35, color: "#1D4ED8" },
        { label_es: "Operadores Aventura", label_en: "Adventure Travel Partners", pct: 25, color: "#DC9A0E" }
      ],
      age: "35 – 64",
      langAd_es: "Inglés",
      langAd_en: "English",
      bestMonths_es: "Enero a Junio 2027",
      bestMonths_en: "Jan – June 2027",
      interests_es: "BC Bike Race, Adventure Cycling, Trailforks, Machu Picchu tours, National Geographic Adventure",
      interests_en: "BC Bike Race, Adventure Cycling, Trailforks, Peru Adventure Travel",
      keywords_es: "BC bike race style Peru, jungle mountain bike expedition Peru, megantoni bike race",
      keywords_en: "multi day mountain bike race Peru, amazon canyon bike tour, cusco mtb stage race",
      cplAvg: 11.5,
      convRate: 0.05,
      avgOrder: 620
    }
  ];

  const PERSONAS = [
    {
      id: "bucket",
      icon: "🏔️",
      title_es: "El Explorador 'Bucket-List'",
      title_en: "The 'Bucket-List' Explorer",
      age: "35 – 54",
      pkg_es: "Todo Soporte ($490 / $590 USD)",
      pkg_en: "Full Support ($490 / $590 USD)",
      motiv_es: "Vivir algo irrepetible que sus amigos no han hecho: pasar de los Andes a la selva del Santuario Megantoni con bote exclusivo y 30 cascadas.",
      motiv_en: "Experience an extraordinary Andes-to-Amazon expedition into Megantoni Sanctuary few riders ever touch.",
      obj_es: "¿Qué pasa con la caja de mi bici en Cusco, dónde duermo y cómo son los permisos al Santuario?",
      obj_en: "What happens to my bike box in Cusco, where do I sleep, and how do SERNANP sanctuary permits work?",
      fix_es: "Destacar en el anuncio: 'Aterriza en Cusco con tu bici y nosotros resolvemos hotel, comidas, carpa, bote fluvial, mecánica y SERNANP'.",
      fix_en: "Ad hook: 'Land in Cusco with your bike box — we handle hotel, camp meals, tents, river bike boat, mechanic & SERNANP permits.'",
      hook_es: "From 2,800m Cloud Forest to 30+ Amazon Waterfalls: Zero Logistics Stress ($490 Early-Bird).",
      hook_en: "From 2,800m Cloud Forest to 30+ Amazon Waterfalls: Zero Logistics Stress ($490 Early-Bird)."
    },
    {
      id: "collector",
      icon: "🏆",
      title_es: "El Coleccionista de Etapas",
      title_en: "The Stage-Race Collector",
      age: "32 – 52",
      pkg_es: "Todo Soporte · Categoría Elite / Master",
      pkg_en: "Full Support · Elite / Master Division",
      motiv_es: "Ya corrió Cape Epic, TransAlp o Brasil Ride y busca una nueva medalla épica de 4 días y +4,500 m de desnivel acumulado en octubre.",
      motiv_en: "Completed Cape Epic, TransAlp, or Brasil Ride and wants a fresh +300 km / +4,500 m October frontier.",
      obj_es: "Seguridad médica en selva remota, señalización GPS y qué ocurre si falla la bici en una etapa.",
      obj_en: "Remote jungle medical support, GPX track reliability, and mechanical/withdrawal policies.",
      fix_es: "Mostrar vehículo guía, vehículo escoba, primeros auxilios en ruta, tracks GPS descargables y regla amigable de reenganche si abandona una etapa.",
      fix_en: "Highlight lead/sweep support vehicles, trail paramedics, downloadable GPX files & non-elimination stage restart policy.",
      hook_es: "3 Stages · +300 km · +4,500 m Climbing. Earn Your Finisher Medal at Tonkini Waterfall.",
      hook_en: "3 Stages · +300 km · +4,500 m Climbing. Earn Your Finisher Medal at Tonkini Waterfall."
    },
    {
      id: "captain",
      icon: "🚴",
      title_es: "El Capitán de Club LATAM",
      title_en: "The LATAM Club Captain",
      age: "30 – 55",
      pkg_es: "Promo Equipos 6×5 + Cupón Club 10%",
      pkg_en: "6×5 Team Promo + 10% Club Coupon",
      motiv_es: "Organiza el viaje anual del club desde Santiago, Medellín, Mendoza o Lima y quiere ahorrar dinero inscribiendo a 6 o más juntos.",
      motiv_en: "Organizes the annual cycling club trip and maximizes savings by signing 6+ riders together.",
      obj_es: "Coordinar a varios compañeros de distinto nivel (unos corren duro, otros van en E-Bike o Gravel).",
      obj_en: "Coordinating riders of mixed fitness (XC racers, Masters, E-Bike & Gravel friends in one trip).",
      fix_es: "Ofrecer nuestras 11 categorías simultáneas (incluyendo E-Bike, Gravel y Duplas) + el 6.º cupo gratis automático (Promo 6×5).",
      fix_en: "Promote all 11 simultaneous categories (including E-Bike, Gravel & Pairs) + automatic 6th spot free (6×5 Deal).",
      hook_es: "Trae a tu Club al Pongo de Maenique: ¡Corren 6 y Pagan Solo 5 + 10% Cupón Club!",
      hook_en: "Bring Your Cycling Club to Peru: Register 6 Riders, Pay Only 5 + 10% Club Coupon!"
    },
    {
      id: "ebike",
      icon: "⚡",
      title_es: "El Rider E-Bike / Gravel Premium",
      title_en: "Premium E-Bike & Gravel Rider",
      age: "42 – 65",
      pkg_es: "E-Bike / Gravel + Todo Soporte ($490)",
      pkg_en: "E-Bike / Gravel + Full Support ($490)",
      motiv_es: "Alto poder adquisitivo; quiere cruzar cañones amazónicos y ríos históricos disfrutando sin sufrir lesiones ni quedar fuera de corte.",
      motiv_en: "Affluent endurance rider wanting spectacular canyons and trails without worrying about cutoff times.",
      obj_es: "¿Hay categoría oficial para E-Bike o Gravel y cómo recargo mi batería en la selva?",
      obj_en: "Is there a dedicated E-Bike / Gravel division and camp charging support?",
      fix_es: "Aclarar categoría oficial E-Bike Abierto +18 (batería extra recomendada en Etapa 1), puntos de carga y bote fluvial para bicis.",
      fix_en: "Highlight dedicated Open E-Bike & Gravel divisions, camp charging logistics & padded river bike transport.",
      hook_es: "Dedicated E-Bike & Gravel Divisions Into Megantoni National Sanctuary — Oct 06–10, 2027.",
      hook_en: "Dedicated E-Bike & Gravel Divisions Into Megantoni National Sanctuary — Oct 06–10, 2027."
    },
    {
      id: "couple",
      icon: "❤️",
      title_es: "Pareja Aventura (+ Acompañante)",
      title_en: "Adventure Couple (Rider + Companion)",
      age: "30 – 55",
      pkg_es: "1 Todo Soporte + 1 Acompañante ($980)",
      pkg_en: "1 Full Support + 1 Companion ($980)",
      motiv_es: "El ciclista solo viaja a Perú si su pareja o amigo puede acompañarlo con comodidad, guía turístico y seguridad en toda la ruta.",
      motiv_en: "Rider only commits to an overseas race when their non-racing partner has an organized, safe, guided trip.",
      obj_es: "¿Qué hace mi pareja mientras yo pedaleo 6 horas en la montaña?",
      obj_en: "What will my partner do safely while I'm riding out on the trails?",
      fix_es: "Mostrar el Paquete Acompañante ($490): asiento en movilidad de turismo, guía oficial en las 3 etapas, comidas, campamentos y bote a Tonkini.",
      fix_en: "Spotlight Companion Package ($490): tourist transport seat, official guide all 3 stages, meals, camps & Tonkini boat trip.",
      hook_es: "Race Cusco's Wildest Canyon While Your Partner Enjoys Guided Jungle Tours & Boat Transfers ($490 Each).",
      hook_en: "Race Cusco's Wildest Canyon While Your Partner Enjoys Guided Jungle Tours & Boat Transfers ($490 Each)."
    }
  ];

  function normQ(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/×/g, "x")
      .replace(/[¿?¡!,.;:()]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function answerMarketQuestion(rawQuery, currentMarket, currentPersona, isEn) {
    const q = " " + normQ(rawQuery) + " ";
    const marketMatches = MARKETS.filter(m => {
      if (m.id === "usa") return /\b(usa|eeuu|estados unidos|united states|colorado|california|utah|gringo|norteamerica)\b/.test(q);
      if (m.id === "europe") return /\b(europa|europe|alemania|germany|suiza|switzerland|espana|spain|francia|france|dach|cape epic|transalp)\b/.test(q);
      if (m.id === "chile") return /\b(chile|santiago|valdivia|vinia|vina|pucon|transandes|chileno|chilenos)\b/.test(q);
      if (m.id === "colombia") return /\b(colombia|medellin|bogota|cali|colombiano|colombianos)\b/.test(q);
      if (m.id === "arg_bra") return /\b(argentina|brasil|brazil|mendoza|cordoba|sao paulo|rio pinto|brasil ride|pix|portugues)\b/.test(q);
      if (m.id === "uk_can_au") return /\b(canada|uk|reino unido|inglaterra|england|londres|australia|whistler|bc bike)\b/.test(q);
      return false;
    });

    const m = marketMatches[0] || currentMarket;

    // 1. Country / market specific answer
    if (marketMatches.length > 0 && !/\b(compar|mejor pais|donde empezar|presupuesto|pauta|ebike|e-bike|gravel|acompanante|objecion)\b/.test(q)) {
      const mName = isEn ? m.name_en : m.name_es;
      const topCh = m.channels.map(c => `${isEn ? c.label_en : c.label_es} (${c.pct}%)`).join(" · ");
      return isEn
        ? `<strong>🎯 Senior Analysis — ${m.flag} ${mName}:</strong>
           <ul>
             <li><strong>Why they convert:</strong> ${m.insights_en}</li>
             <li><strong>Priority Cities:</strong> ${m.hubs_en}</li>
             <li><strong>Lead Time & Best Ad Months:</strong> ${m.leadTime_en} → run ads strongest during <strong>${m.bestMonths_en}</strong>.</li>
             <li><strong>Top Package & Channel Mix:</strong> ${m.favPkg_en} (${m.ticket}) via <strong>${topCh}</strong>.</li>
             <li><strong>Ready Meta Interests:</strong> ${m.interests_en}</li>
           </ul>`
        : `<strong>🎯 Análisis del Asesor Senior — ${m.flag} ${mName}:</strong>
           <ul>
             <li><strong>Por qué compran:</strong> ${m.insights_es}</li>
             <li><strong>Ciudades clave para geolocalizar anuncios:</strong> ${m.hubs_es}</li>
             <li><strong>Cuándo pautar y anticipación:</strong> Compran con <strong>${m.leadTime_es}</strong> → enfoca pauta entre <strong>${m.bestMonths_es}</strong>.</li>
             <li><strong>Paquete favorito y canales:</strong> ${m.favPkg_es} (${m.ticket}) vía <strong>${topCh}</strong>.</li>
             <li><strong>Intereses listos para Meta Ads:</strong> ${m.interests_es}</li>
           </ul>`;
    }

    // 2. Which country converts fastest / best ROI / where to start
    if (/\b(mejor pais|donde empezar|conviene|mas rapido|mayor retorno|menor costo|roi|compar|ranking|top paises|best country|start|fastest)\b/.test(q)) {
      return isEn
        ? `<strong>📊 Top-Converting Market Strategy (Low Budget vs High Ticket):</strong>
           <ul>
             <li><strong>Fastest & lowest ad cost (~$4.8–$5.5/lead):</strong> <strong>🇨🇱 Chile, 🇨🇴 Colombia & 🇦🇷 Brazil/Argentina</strong> — short flights to Cusco, big 6×5 club groups ($2,450 USD per group of 6). Ideal if starting with $300–$600 USD!</li>
             <li><strong>Highest ticket & companion add-ons ($490–$980/couple):</strong> <strong>🇺🇸 USA & 🇪🇺 Europe</strong> (~$11–$12/lead, booking 5–9 months ahead via Stripe/PayPal/English site). Target Colorado, California, Germany, Switzerland & Spain.</li>
             <li><strong>Recommended 60/40 Split:</strong> Put 60% of ads into Chile/Colombia/Brazil (Reels 6×5) for fast cashflow, and 40% into English US/EU ads (Early-Bird Full Support + Sanctuary exclusivity).</li>
           </ul>`
        : `<strong>📊 Ranking Estratégico: ¿A Qué Países Dirigir Publicidad Primero?</strong>
           <ul>
             <li><strong>Conversión más rápida y económica (~$4.8 a $5.5 USD por interesado):</strong> <strong>🇨🇱 Chile, 🇨🇴 Colombia y 🇦🇷🇧🇷 Argentina/Brasil</strong>. Vuelos cortos a Cusco y grupos de 6 amigos usando la <strong>Promo 6×5 ($2,450 USD por club)</strong>.</li>
             <li><strong>Mayor gasto por pasajero y acompañantes ($490 a $980 USD):</strong> <strong>🇺🇸 Estados Unidos y 🇪🇺 Europa</strong> (~$11–$12 USD por interesado, reservan 5 a 9 meses antes pagando con Stripe/PayPal en inglés).</li>
             <li><strong>Recomendación Senior (Regla 60/40):</strong> Destina <strong>60% del presupuesto</strong> a Chile/Colombia/Brasil (cierre rápido en grupos) y <strong>40% a USA/Europa</strong> en inglés desde enero–junio para capturar viajeros de ticket alto.</li>
           </ul>`;
    }

    // 3. E-Bike & Gravel niche
    if (/\b(ebike|e-bike|electrica|gravel|edad|mayores|poder adquisitivo)\b/.test(q)) {
      return isEn
        ? `<strong>⚡ Capturing High-Ticket E-Bike & Gravel Riders (Ages 42–65):</strong>
           <ul>
             <li><strong>Why target them:</strong> They have the highest disposable income in the US, Europe & Chile and almost always select <strong>Full Support ($490–$590)</strong> + Companion ($490).</li>
             <li><strong>Ad Hook:</strong> Spotlight our dedicated <em>E-Bike Open +18</em> & <em>Gravel Open +18</em> divisions, planned basecamp charging logistics, and dedicated river bike boats into Megantoni Sanctuary.</li>
             <li><strong>Exact Interests:</strong> E-MTB, Specialized Turbo Levo, Santa Cruz Heckler, Bikepacking, Gravel World Championships.</li>
           </ul>`
        : `<strong>⚡ Cómo Captar Ciclistas Extranjeros E-Bike y Gravel (42–65 años · Ticket Alto):</strong>
           <ul>
             <li><strong>Perfil clave:</strong> Son los ciclistas con mayor poder adquisitivo en USA, Europa y Chile; casi todos eligen <strong>Todo Soporte ($490–$590 USD)</strong> y muchos viajan con pareja (<strong>+$490 Acompañante</strong>).</li>
             <li><strong>Qué mostrar en el anuncio:</strong> Categoría oficial <em>E-Bike Abierto +18</em> (sugiriendo batería extra para Etapa 1), puntos de recarga en campamentos y bote fluvial exclusivo para sus bicicletas.</li>
             <li><strong>Segmentación Meta/YouTube:</strong> Intereses en <em>E-MTB, Specialized Turbo Levo, Orbea Rise, Gravel Cycling y Bikepacking</em>.</li>
           </ul>`;
    }

    // 4. Couples / Companion package
    if (/\b(pareja|acompanante|familia|novia|esposa|companion|partner)\b/.test(q)) {
      return isEn
        ? `<strong>❤️ Selling the Companion Package ($490 USD) to Double Ticket Size:</strong>
           <p>International riders frequently hesitate because they don't want to leave their partner alone in Cusco. Turning 1 racer ($490) into a couple ($980) costs $0 extra in ad spend!</p>
           <ul>
             <li>Use our <strong>4K Companion Flyer</strong> highlighting: 1 hotel night, reserved tourist van seat + official guide across all 3 stages, meals, camps & Megantoni riverboat to Tonkini Waterfall.</li>
           </ul>`
        : `<strong>❤️ Estrategia Parejas: Cómo Duplicar el Ticket con el Paquete Acompañante ($490):</strong>
           <p>Muchos ciclistas extranjeros no se inscriben si su pareja tiene que quedarse sola en Cusco. Al ofrecerles viajar juntos (<strong>$980 USD la pareja</strong>) duplicas ingresos sin gastar más en anuncios.</p>
           <ul>
             <li>Usa el <strong>Flyer Acompañante 4K</strong> destacando lo que sí incluye: 1 noche de hotel, asiento en movilidad turística y guía oficial en las 3 etapas, campamentos, comidas y bote fluvial hacia el Santuario Megantoni.</li>
           </ul>`;
    }

    // 5. Objections & Trust / Payments
    if (/\b(objecion|miedo|seguridad|pago|pagos|stripe|paypal|pix|confianza|cancelacion|bici|caja|logistica|altitud|trust|payment)\b/.test(q)) {
      return isEn
        ? `<strong>🛡️ Top 4 Objections Foreign Riders Ask Before Buying (and Exact Answers):</strong>
           <ol>
             <li><strong>"How do I get my bike box from Cusco airport?"</strong> → Full Support includes terminal/hotel bike-box logistics, Quillabamba night, inter-stage luggage transfers & a dedicated bike riverboat.</li>
             <li><strong>"What if altitude or a jungle stage knocks me out?"</strong> → Riders are <strong>NOT eliminated</strong> if they miss cutoff or skip a stage—they can start remaining stages plus full medical/sweep support.</li>
             <li><strong>"Is this race legit & protected?"</strong> → Bilingual ES/EN site, SERNANP entry registration, Legal Hub (ESNNA/Privacy/Complaints Book), and familiar payments (<strong>Stripe, Visa/MC, PayPal, PIX</strong>).</li>
             <li><strong>"What about weather?"</strong> → 100% credit rollover if rescheduled for force majeure.</li>
           </ol>`
        : `<strong>🛡️ Las 4 Mayores Objeciones de los Extranjeros (y Cómo Derribarlas en tu Web y Pauta):</strong>
           <ol>
             <li><strong>"¿Qué hago con la caja de mi bici al llegar a Cusco?"</strong> → En Todo Soporte se recoge equipaje/caja y existe bote exclusivo para cuidar las bicicletas en el río.</li>
             <li><strong>"¿Y si me apuno o abandono una etapa?"</strong> → <strong>No quedas eliminado</strong>: puedes volver a largar las etapas siguientes, respaldado por vehículo escoba y primeros auxilios.</li>
             <li><strong>"¿Es confiable pagar desde el extranjero?"</strong> → Web bilingüe EN/ES completa, permisos SERNANP, páginas legales y pagos internacionales en <strong>Stripe, Visa/Mastercard, PayPal y PIX (Brasil)</strong>.</li>
             <li><strong>"¿Si llueve fuerte?"</strong> → Se reconoce el 100% del monto ante cualquier reprogramación de fuerza mayor.</li>
           </ol>`;
    }

    // 6. Meta / Google / Reels / Creatives / Agencies & Clubs
    if (/\b(segment|anuncio|meta|instagram|facebook|google|tiktok|reel|flyer|club|clubes|agencia|agencias|presupuesto|cuanto invertir|budget|ads)\b/.test(q)) {
      const mName = isEn ? m.name_en : m.name_es;
      return isEn
        ? `<strong>📣 Actionable Ad & Outreach Blueprint for ${m.flag} ${mName}:</strong>
           <ul>
             <li><strong>Suggested Test Budget:</strong> Start at <strong>$300–$600 USD/mo</strong> (with ${mName} at ~$${m.cplAvg} USD/lead, expect ~${Math.round(500 / m.cplAvg)} leads on $500 USD).</li>
             <li><strong>Meta Ads (IG/FB Reels):</strong> Geo-target <em>${m.hubs_en}</em>, Age <strong>${m.age}</strong>, Interests: <em>${m.interests_en}</em>. Run our 9:16 Waterfall/Bike-Boat Reel + 4K English Flyers.</li>
             <li><strong>Google Search:</strong> Bid on <code>${m.keywords_en}</code>.</li>
             <li><strong>Zero-Ad-Spend Channels:</strong> Send B2B emails to your <strong>100 Tour Agencies</strong> (15% commission selling pre/post Machu Picchu packages) & <strong>25 Cycling Clubs</strong> (6×5 + 10% coupon).</li>
           </ul>`
        : `<strong>📣 Cómo Configurar tus Campañas para ${m.flag} ${mName}:</strong>
           <ul>
             <li><strong>Presupuesto inicial sugerido:</strong> Arranca con <strong>$300 a $600 USD/mes</strong> (en ${mName} el costo por interesado ronda $${m.cplAvg} USD → ~$500 USD generan ~${Math.round(500 / m.cplAvg)} interesados).</li>
             <li><strong>Meta Ads (Instagram Reels y Facebook):</strong> Segmenta por ciudades (${m.hubs_es}), edad <strong>${m.age} años</strong> e intereses: <em>${m.interests_es}</em>.</li>
             <li><strong>Google Search:</strong> Puja por <code>${m.keywords_es}</code>.</li>
             <li><strong>Canal orgánico gratis ($0 en pauta):</strong> Activa las cartas personalizadas en las pestañas <strong>100 Agencias</strong> (que venden paquetes combinados con Machu Picchu al 15%) y <strong>25 Clubes</strong>.</li>
           </ul>`;
    }

    // Default smart advisor synthesis anchored to active selected market + persona
    const mName = isEn ? m.name_en : m.name_es;
    const pTitle = isEn ? currentPersona.title_en : currentPersona.title_es;
    return isEn
      ? `<strong>🧠 Senior Market Advisor Insight (${m.flag} ${mName} · ${pTitle}):</strong>
         <ul>
           <li><strong>Opportunity:</strong> ${m.insights_en}</li>
           <li><strong>Best Angle for ${pTitle}:</strong> Focus on "${currentPersona.hook_en}" and address: <em>${currentPersona.fix_en}</em></li>
           <li><strong>Targeting Tip:</strong> Prioritize ${m.channels.slice(0, 2).map(c => `${c.label_en} (${c.pct}%)`).join(" & ")} in <strong>${m.hubs_en}</strong>.</li>
         </ul>`
      : `<strong>🧠 Respuesta del Asesor Senior (${m.flag} ${mName} · ${pTitle}):</strong>
         <ul>
           <li><strong>Lectura del mercado:</strong> ${m.insights_es}</li>
           <li><strong>Ángulo ganador para "${pTitle}":</strong> Usa el gancho <em>"${currentPersona.hook_es}"</em> y resuelve su duda clave: ${currentPersona.fix_es}</li>
           <li><strong>Dónde pautar hoy:</strong> Concentra tu inversión en <strong>${m.channels.slice(0, 2).map(c => `${c.label_es} (${c.pct}%)`).join(" y ")}</strong> en ${m.hubs_es}.</li>
         </ul>`;
  }

  function mount(containerEl, opts) {
    if (!containerEl) return;

    const siteLang = localStorage.getItem("mtb_lang_2027") || "es";
    const isEn = siteLang === "en";
    containerEl.innerHTML = `<div id="mr-advisor-wrap" data-i18n-skip="1"></div>`;
    containerEl = containerEl.firstElementChild;

    let activeMarketId = "usa";
    let activePersonaId = "bucket";
    let adBudgetUsd = 600;

    containerEl.innerHTML = `
      <!-- Encabezado Asesor Senior -->
      <div style="background:linear-gradient(135deg,#0F172A 0%,#1E461D 100%); color:#fff; border-radius:16px; padding:20px 22px; margin-bottom:18px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:14px;">
        <div style="display:flex; align-items:center; gap:14px;">
          <div style="width:50px; height:50px; border-radius:14px; background:#2D9236; display:flex; align-items:center; justify-content:center; font-size:26px; flex-shrink:0;">🌍</div>
          <div>
            <h2 style="margin:0; font-size:20px; font-weight:900; color:#fff;">${isEn ? "Senior Market Research Advisor · International Cyclists" : "Asesor Senior de Investigación de Mercados · Ciclistas Extranjeros"}</h2>
            <div style="font-size:13px; color:#D1FAE5; margin-top:3px;">${isEn ? "See exact international rider profiles, why they buy, and where to aim your ads step by step." : "Descubre qué ciclistas extranjeros compran este evento, qué objeciones tienen y exactamente a dónde dirigir tu publicidad."}</div>
          </div>
        </div>
        <span style="background:rgba(250,204,21,0.18); border:1px solid #FACC15; color:#FEF08A; font-size:11.5px; font-weight:800; padding:6px 12px; border-radius:999px;">${isEn ? "AUDIENCE INTELLIGENCE · 2027" : "INTELIGENCIA COMERCIAL · 2027"}</span>
      </div>

      <!-- Consultor Conversacional Estilo ChatGPT sobre el Mercado Objetivo -->
      <div class="adm-panel" id="mr-chat-box" style="margin-bottom:18px; border:2px solid #2D9236; background:linear-gradient(180deg,#F0FDF4 0%,#FFFFFF 35%);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <div>
            <h3 style="margin:0; font-size:17px; font-weight:900; color:#111827;">🤖 ${isEn ? "Ask Your Senior Market Research AI (ChatGPT Mode)" : "Pregunta al Asesor Senior de Mercados (Estilo ChatGPT)"}</h3>
            <div style="font-size:12px; color:#4B5563;">${isEn ? "Ask anything about foreign cyclist segments, Meta/Google targeting, ad budgets, E-Bike, or objections." : "Pregúntame lo que necesites sobre ciclistas extranjeros, países rentables, segmentación en Meta/Google, presupuestos o cómo convencerlos."}</div>
          </div>
          <span style="background:#ECFDF5; color:#166534; border:1px solid #86EFAC; font-size:11px; font-weight:800; padding:4px 10px; border-radius:999px;">🟢 ${isEn ? "Online · International MTB Specialist" : "En línea · Experto Turismo MTB"}</span>
        </div>

        <div id="mr-chat-msgs" style="background:#FFFFFF; border:1px solid #E5E7EB; border-radius:12px; padding:12px; max-height:290px; overflow-y:auto; display:flex; flex-direction:column; gap:10px; margin-bottom:10px;">
          <div style="background:#F3F4F6; color:#111827; padding:10px 13px; border-radius:12px; font-size:12.5px; line-height:1.55; max-width:92%; align-self:flex-start;">
            ${isEn
              ? "👋 Hi! I'm your <strong>Senior Market Research Advisor</strong> for MTB Pongo de Maenique 2027. Ask me which countries convert fastest, how to segment USA/Europe/Chile riders, E-Bike & Couple angles, or how to spend a $500 ad budget!"
              : "👋 ¡Hola! Soy tu <strong>Asesor Senior de Investigación de Mercados</strong> para MTB Pongo de Maenique 2027. Pregúntame a qué país dirigir publicidad primero, cómo segmentar anuncios para USA/Europa/Chile/Colombia, cómo vender a parejas o E-Bikes, o qué objeciones frenan al corredor extranjero."}
          </div>
        </div>

        <div id="mr-chat-quick" style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:10px;">
          <button type="button" class="mr-q-chip" data-q="${isEn ? "Which countries convert fastest and give best ROI?" : "¿A qué país conviene dirigir publicidad primero para vender rápido?"}" style="background:#FFFFFF; border:1px solid #D1D5DB; border-radius:999px; padding:5px 11px; font-size:11.5px; font-weight:700; cursor:pointer; color:#1F2937;">🌍 ${isEn ? "Best countries to target" : "Mejores países para pautar"}</button>
          <button type="button" class="mr-q-chip" data-q="${isEn ? "How should I target high-spending USA and E-Bike riders?" : "¿Cómo segmento anuncios en Estados Unidos y para E-Bike o Gravel?"}" style="background:#FFFFFF; border:1px solid #D1D5DB; border-radius:999px; padding:5px 11px; font-size:11.5px; font-weight:700; cursor:pointer; color:#1F2937;">🇺🇸⚡ ${isEn ? "USA & E-Bike targeting" : "Segmentación USA & E-Bike"}</button>
          <button type="button" class="mr-q-chip" data-q="${isEn ? "What objections stop foreigners from booking?" : "¿Qué objeciones tienen los extranjeros y cómo responderlas?"}" style="background:#FFFFFF; border:1px solid #D1D5DB; border-radius:999px; padding:5px 11px; font-size:11.5px; font-weight:700; cursor:pointer; color:#1F2937;">🛡️ ${isEn ? "Top foreign objections" : "Objeciones de extranjeros"}</button>
          <button type="button" class="mr-q-chip" data-q="${isEn ? "How do I sell Companion packages to couples?" : "¿Cómo vender el Paquete Acompañante a parejas extranjeras?"}" style="background:#FFFFFF; border:1px solid #D1D5DB; border-radius:999px; padding:5px 11px; font-size:11.5px; font-weight:700; cursor:pointer; color:#1F2937;">❤️ ${isEn ? "Sell Companion couples" : "Estrategia Parejas ($980)"}</button>
        </div>

        <div style="display:flex; gap:8px;">
          <input id="mr-chat-input" type="text" placeholder="${isEn ? "Ask the Senior Advisor (e.g. How to target cyclists in Switzerland or Chile?)" : "Pregúntale al investigador (ej. ¿Cómo llego a ciclistas de Suiza, Chile o Brasil?)"}" style="flex:1; padding:10px 12px; border:1.5px solid #D1D5DB; border-radius:10px; font-size:13px; font-family:inherit; background:#FFFFFF;" />
          <button type="button" id="mr-chat-send" class="btn-xs" style="padding:10px 16px; font-size:13px; flex-shrink:0;">➤ ${isEn ? "Ask" : "Consultar"}</button>
        </div>
      </div>

      <!-- Paso 1: Elegir Mercado Extranjero -->
      <div class="adm-panel" style="margin-bottom:18px;">
        <div style="font-size:12px; font-weight:800; text-transform:uppercase; color:#166534; margin-bottom:8px;">
          ${isEn ? "Step 1 · Select Target International Market" : "Paso 1 · Elige el Mercado Extranjero que Quieres Analizar"}
        </div>
        <div id="mr-markets" style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:16px;">
          ${MARKETS.map(m => `
            <button type="button" class="mr-market-btn" data-market="${m.id}" style="padding:9px 14px; border-radius:999px; font-weight:700; font-size:12.5px; cursor:pointer; font-family:inherit;">
              ${m.flag} ${isEn ? m.name_en : m.name_es}
            </button>
          `).join("")}
        </div>
        <div id="mr-market-kpis"></div>
      </div>

      <!-- Paso 2: Perfiles de Ciclistas Extranjeros -->
      <div class="adm-panel" style="margin-bottom:18px;">
        <div style="font-size:12px; font-weight:800; text-transform:uppercase; color:#166534; margin-bottom:4px;">
          ${isEn ? "Step 2 · Foreign Cyclist Buyer Personas (Tap any profile to inspect)" : "Paso 2 · Perfiles Reales de Ciclistas Extranjeros (Haz clic para ver qué los hace comprar)"}
        </div>
        <p style="margin:0 0 12px 0; font-size:12.5px; color:#4B5563;">
          ${isEn ? "Each persona highlights real motivations, top objection, and winning ad hook." : "Cada perfil muestra su motivación principal, su mayor miedo antes de viajar y la frase exacta que funciona en anuncios."}
        </p>
        <div id="mr-personas" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(min(100%, 210px), 1fr)); gap:10px; margin-bottom:16px;"></div>
        <div id="mr-persona-detail"></div>
      </div>

      <!-- Paso 3: Plan de Publicidad y Segmentación Lista para Pautar -->
      <div class="adm-panel" style="margin-bottom:18px;">
        <h3 style="margin:0 0 6px 0; font-size:18px; font-weight:900;">
          🎯 ${isEn ? "Ready-to-Launch Ad Targeting Blueprint" : "Plan de Publicidad y Segmentación Lista para Pautar"}
        </h3>
        <div id="mr-targeting-box"></div>
      </div>

      <!-- Paso 4: Simulador de Presupuesto de Publicidad -->
      <div class="adm-panel" style="border:2px solid #111827;">
        <h3 style="margin:0 0 6px 0; font-size:18px; font-weight:900;">
          📊 ${isEn ? "Foreign Ad Budget & Booking Estimator" : "Simulador de Pauta Publicitaria en el Extranjero"}
        </h3>
        <p style="margin:0 0 14px 0; font-size:13px; color:#4B5563;">
          ${isEn
            ? "Adjust monthly/campaign ad spend to estimate international leads & bookings (benchmark estimates based on your selected country's typical ad cost)."
            : "Mueve cuánto invertirías en publicidad hacia el país elegido para estimar interesados y cupos vendidos (estimación referencial según costo promedio por país)."}
        </p>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap:16px; align-items:center;">
          <div style="background:#F9FAFB; padding:16px; border-radius:12px; border:1px solid #E5E7EB;">
            <label style="display:block; font-size:12px; font-weight:800; color:#111827; margin-bottom:8px;">
              ${isEn ? "Ad Budget ($ USD):" : "Presupuesto para Anuncios ($ USD):"}
            </label>
            <div style="display:flex; gap:10px; align-items:center;">
              <input id="mr-budget-range" type="range" min="200" max="3000" step="50" value="${adBudgetUsd}" style="flex:1; accent-color:#2D9236; cursor:pointer;" />
              <input id="mr-budget" type="number" min="200" max="5000" step="50" value="${adBudgetUsd}" style="width:86px; padding:8px 10px; border:1.5px solid #2D9236; border-radius:8px; font-weight:900; font-size:15px; text-align:center; font-family:inherit;" />
            </div>
            <div id="mr-bench-note" style="font-size:11.5px; color:#6B7280; margin-top:8px;"></div>
          </div>
          <div id="mr-roi-out" style="background:#111827; color:#fff; padding:18px; border-radius:14px;"></div>
        </div>
      </div>
    `;

    const fmt = new Intl.NumberFormat("en-US");

    function renderAll() {
      const m = MARKETS.find(x => x.id === activeMarketId) || MARKETS[0];
      const p = PERSONAS.find(x => x.id === activePersonaId) || PERSONAS[0];

      // Market buttons active styling
      containerEl.querySelectorAll(".mr-market-btn").forEach(btn => {
        const on = btn.dataset.market === m.id;
        btn.style.background = on ? "#2D9236" : "#FFFFFF";
        btn.style.color = on ? "#FFFFFF" : "#1F2937";
        btn.style.border = on ? "1.5px solid #1E461D" : "1.5px solid #D1D5DB";
      });

      // Market KPIs & Insight
      containerEl.querySelector("#mr-market-kpis").innerHTML = `
        <div class="kpi-grid" style="margin-bottom:14px;">
          <div class="kpi-card" style="border-top:4px solid #2D9236;">
            <div style="font-size:11px;color:#6B7280;font-weight:700;">${isEn ? "MARKET DEMAND" : "DEMANDA DEL MERCADO"}</div>
            <div class="kpi-val" style="font-size:19px;color:#166534;">${isEn ? m.demand_en : m.demand_es}</div>
          </div>
          <div class="kpi-card" style="border-top:4px solid #1D4ED8;">
            <div style="font-size:11px;color:#6B7280;font-weight:700;">${isEn ? "BOOKING LEAD TIME" : "ANTICIPACIÓN DE COMPRA"}</div>
            <div class="kpi-val" style="font-size:19px;color:#1E3A8A;">${isEn ? m.leadTime_en : m.leadTime_es}</div>
          </div>
          <div class="kpi-card" style="border-top:4px solid #DC9A0E;">
            <div style="font-size:11px;color:#6B7280;font-weight:700;">${isEn ? "TOP CONVERTING PACKAGE" : "PAQUETE QUE MÁS COMPRAN"}</div>
            <div class="kpi-val" style="font-size:17px;color:#92400E;">${isEn ? m.favPkg_en : m.favPkg_es}</div>
          </div>
          <div class="kpi-card" style="border-top:4px solid #111827;">
            <div style="font-size:11px;color:#6B7280;font-weight:700;">${isEn ? "TYPICAL ENTRY VALUE" : "VALOR PROMEDIO INSCRIPCIÓN"}</div>
            <div class="kpi-val" style="font-size:18px;">${m.ticket}</div>
          </div>
        </div>
        <div style="background:#F0FDF4; border-left:4px solid #2D9236; padding:12px 14px; border-radius:10px; font-size:13px; color:#1F2937; line-height:1.6;">
          <strong>🧠 ${isEn ? "Senior Advisor Diagnosis" : "Diagnóstico del Asesor Senior"} (${m.flag} ${isEn ? m.name_en : m.name_es}):</strong>
          ${isEn ? m.insights_en : m.insights_es}
          <div style="margin-top:6px; font-size:12px; color:#166534; font-weight:700;">
            📍 ${isEn ? "Priority Cities:" : "Ciudades con mayor densidad de ciclistas:"} ${isEn ? m.hubs_en : m.hubs_es}
          </div>
        </div>
      `;

      // Persona cards
      containerEl.querySelector("#mr-personas").innerHTML = PERSONAS.map(item => {
        const on = item.id === p.id;
        return `
          <button type="button" class="mr-persona-card" data-persona="${item.id}" style="text-align:left; background:${on ? "#ECFDF5" : "#F9FAFB"}; border:${on ? "2px solid #2D9236" : "1px solid #D1D5DB"}; border-radius:12px; padding:12px; cursor:pointer; font-family:inherit;">
            <div style="font-size:20px; margin-bottom:4px;">${item.icon}</div>
            <div style="font-size:13px; font-weight:800; color:#111827;">${isEn ? item.title_en : item.title_es}</div>
            <div style="font-size:11px; color:#4B5563; margin-top:2px;">${item.age} ${isEn ? "yrs" : "años"} · <strong>${isEn ? item.pkg_en : item.pkg_es}</strong></div>
          </button>
        `;
      }).join("");

      containerEl.querySelectorAll(".mr-persona-card").forEach(btn => {
        btn.addEventListener("click", () => {
          activePersonaId = btn.dataset.persona;
          renderAll();
        });
      });

      // Selected persona breakdown
      containerEl.querySelector("#mr-persona-detail").innerHTML = `
        <div style="background:#FFFFFF; border:1.5px solid #2D9236; border-radius:12px; padding:16px; display:grid; grid-template-columns:repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap:14px;">
          <div>
            <div style="font-size:11px; font-weight:800; color:#166534; text-transform:uppercase;">${p.icon} ${isEn ? "Why They Buy (Motivation)" : "Por Qué Compran (Motivación)"}</div>
            <p style="margin:5px 0 0 0; font-size:12.5px; color:#1F2937; line-height:1.55;">${isEn ? p.motiv_en : p.motiv_es}</p>
          </div>
          <div>
            <div style="font-size:11px; font-weight:800; color:#92400E; text-transform:uppercase;">🛡️ ${isEn ? "Main Objection & How to Answer" : "Mayor Miedo / Objeción y Cómo Responder"}</div>
            <p style="margin:5px 0 4px 0; font-size:12.5px; color:#111827; font-weight:700;">"${isEn ? p.obj_en : p.obj_es}"</p>
            <p style="margin:0; font-size:12px; color:#374151; line-height:1.5;">${isEn ? p.fix_en : p.fix_es}</p>
          </div>
          <div style="background:#111827; color:#fff; border-radius:10px; padding:12px;">
            <div style="font-size:10.5px; font-weight:800; color:#4ADE80; text-transform:uppercase;">📣 ${isEn ? "Winning Ad Headline" : "Titular Ganador para Pauta"}</div>
            <div style="font-size:13px; font-weight:800; margin-top:6px; line-height:1.4;">"${isEn ? p.hook_en : p.hook_es}"</div>
          </div>
        </div>
      `;

      // Targeting & Budget Split
      const briefText = isEn
        ? `TARGET AUDIENCE BRIEF · MTB PONGO 2027\nMarket: ${m.name_en}\nPersona: ${p.title_en}\nAge: ${m.age}\nAd Language: ${m.langAd_en}\nBest Booking Window: ${m.bestMonths_en}\nCities: ${m.hubs_en}\nMeta Ads Interests: ${m.interests_en}\nGoogle Search Keywords: ${m.keywords_en}\nAd Hook: ${p.hook_en}`
        : `FICHA DE SEGMENTACIÓN · MTB PONGO 2027\nMercado: ${m.name_es}\nPerfil: ${p.title_es}\nEdad: ${m.age} años\nIdioma de anuncios: ${m.langAd_es}\nMejores meses para pautar: ${m.bestMonths_es}\nCiudades foco: ${m.hubs_es}\nIntereses Meta Ads (IG/FB): ${m.interests_es}\nPalabras clave Google Ads: ${m.keywords_es}\nTitular sugerido: ${p.hook_es}`;

      containerEl.querySelector("#mr-targeting-box").innerHTML = `
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(min(100%, 270px), 1fr)); gap:16px; margin-top:12px;">
          <div style="background:#F9FAFB; border:1px solid #E5E7EB; border-radius:12px; padding:14px;">
            <div style="font-size:12px; font-weight:800; color:#111827; margin-bottom:10px;">
              💰 ${isEn ? "Recommended Channel Budget Split" : "Cómo Repartir tu Presupuesto de Publicidad"}
            </div>
            <div style="display:grid; gap:9px;">
              ${m.channels.map(ch => `
                <div>
                  <div style="display:flex; justify-content:space-between; font-size:12px; font-weight:700; margin-bottom:3px;">
                    <span>${isEn ? ch.label_en : ch.label_es}</span>
                    <span>${ch.pct}%</span>
                  </div>
                  <div class="mtb-bar-bg"><div class="mtb-bar-fill" style="width:${ch.pct}%; background:${ch.color};"></div></div>
                </div>
              `).join("")}
            </div>
          </div>

          <div style="background:#F9FAFB; border:1px solid #E5E7EB; border-radius:12px; padding:14px; font-size:12.5px; line-height:1.55;">
            <div><strong>🎂 ${isEn ? "Age & Ad Language:" : "Edad e Idioma:"}</strong> ${m.age} · ${isEn ? m.langAd_en : m.langAd_es}</div>
            <div style="margin-top:5px;"><strong>🗓️ ${isEn ? "Peak Booking Window:" : "Mejores Meses de Compra:"}</strong> ${isEn ? m.bestMonths_en : m.bestMonths_es}</div>
            <div style="margin-top:5px;"><strong>📱 Meta Ads (IG / FB):</strong> ${isEn ? m.interests_en : m.interests_es}</div>
            <div style="margin-top:5px;"><strong>🔍 Google Search:</strong> <code>${isEn ? m.keywords_en : m.keywords_es}</code></div>
          </div>
        </div>

        <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center; margin-top:14px;">
          <button type="button" id="mr-copy-plan" class="btn-xs dark" style="padding:10px 14px;">📋 ${isEn ? "Copy Targeting & Ad Strategy" : "Copiar Segmentación y Estrategia"}</button>
          <button type="button" id="mr-go-mkt" class="btn-xs" style="padding:10px 14px;">🎬 ${isEn ? "Create 4K Ad for This Profile →" : "Crear Anuncio 4K para este Perfil →"}</button>
          <span id="mr-copy-msg" style="font-size:12px; font-weight:700; color:#166534;"></span>
        </div>
      `;

      containerEl.querySelector("#mr-copy-plan").addEventListener("click", () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(briefText).catch(() => {});
        }
        containerEl.querySelector("#mr-copy-msg").textContent = isEn
          ? "✅ Audience targeting brief copied to clipboard!"
          : "✅ ¡Ficha de segmentación copiada al portapapeles!";
      });

      containerEl.querySelector("#mr-go-mkt").addEventListener("click", () => {
        if (opts && typeof opts.onOpenMarketing === "function") opts.onOpenMarketing();
      });

      updateSimulator(m);
    }

    function updateSimulator(m) {
      const budget = Math.max(200, Math.min(5000, adBudgetUsd || 600));
      const estLeads = Math.max(15, Math.round(budget / m.cplAvg));
      const estBuyers = Math.max(2, Math.round(estLeads * m.convRate));
      const estRev = estBuyers * m.avgOrder;
      const roas = (estRev / budget).toFixed(1);

      containerEl.querySelector("#mr-bench-note").textContent = isEn
        ? `Estimated ad cost for ${m.name_en}: ~$${m.cplAvg} USD per qualified lead (benchmark).`
        : `Costo referencial estimado en ${m.name_es}: ~$${m.cplAvg} USD por persona interesada.`;

      containerEl.querySelector("#mr-roi-out").innerHTML = `
        <div style="font-size:11px; color:#4ADE80; font-weight:800; text-transform:uppercase;">
          ${isEn ? "Projected Campaign Impact" : "Proyección Estimada de la Campaña"} (${m.flag})
        </div>
        <div class="roi-grid" style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin:10px 0;">
          <div>
            <div style="font-size:11px; color:#D1D5DB;">${isEn ? "Qualified Riders Contacted" : "Ciclistas Interesados"}</div>
            <div style="font-size:22px; font-weight:900;">~${fmt.format(estLeads)}</div>
          </div>
          <div>
            <div style="font-size:11px; color:#D1D5DB;">${isEn ? "Est. Foreign Entries" : "Inscripciones Estimadas"}</div>
            <div style="font-size:22px; font-weight:900; color:#FDE047;">~${estBuyers}</div>
          </div>
        </div>
        <div style="font-size:12.5px; color:#E5E7EB; background:rgba(255,255,255,0.08); padding:9px 12px; border-radius:8px;">
          💵 ${isEn ? "Est. Gross Ticket Revenue:" : "Ingreso Bruto Estimado:"} <strong>$${fmt.format(estRev)} USD</strong> (${roas}× ${isEn ? "ad spend return" : "retorno sobre pauta"})
        </div>
      `;
    }

    containerEl.querySelectorAll(".mr-market-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        activeMarketId = btn.dataset.market;
        renderAll();
      });
    });

    const bIn = containerEl.querySelector("#mr-budget");
    const bRange = containerEl.querySelector("#mr-budget-range");
    bIn.addEventListener("input", () => {
      adBudgetUsd = Math.max(200, Math.min(5000, Number(bIn.value) || 200));
      bRange.value = String(Math.min(3000, adBudgetUsd));
      const m = MARKETS.find(x => x.id === activeMarketId) || MARKETS[0];
      updateSimulator(m);
    });
    bRange.addEventListener("input", () => {
      adBudgetUsd = Number(bRange.value);
      bIn.value = String(adBudgetUsd);
      const m = MARKETS.find(x => x.id === activeMarketId) || MARKETS[0];
      updateSimulator(m);
    });

    // Wire ChatGPT-like Senior Market Research Assistant
    const chatMsgs = containerEl.querySelector("#mr-chat-msgs");
    const chatIn = containerEl.querySelector("#mr-chat-input");
    const askAdvisor = (text) => {
      const q = String(text || "").trim();
      if (!q) return;
      const uDiv = document.createElement("div");
      uDiv.style.cssText = "background:#2D9236;color:#FFFFFF;padding:9px 13px;border-radius:12px;font-size:12.5px;max-width:85%;align-self:flex-end;font-weight:600;";
      uDiv.textContent = q;
      chatMsgs.appendChild(uDiv);
      chatIn.value = "";

      const m = MARKETS.find(x => x.id === activeMarketId) || MARKETS[0];
      const p = PERSONAS.find(x => x.id === activePersonaId) || PERSONAS[0];
      const replyHtml = answerMarketQuestion(q, m, p, isEn);

      const bDiv = document.createElement("div");
      bDiv.className = "mr-bot-msg";
      bDiv.style.cssText = "background:#F3F4F6;color:#111827;padding:10px 13px;border-radius:12px;font-size:12.5px;line-height:1.55;max-width:92%;align-self:flex-start;border:1px solid #E5E7EB;";
      bDiv.innerHTML = replyHtml;
      chatMsgs.appendChild(bDiv);
      chatMsgs.scrollTop = chatMsgs.scrollHeight;
    };

    containerEl.querySelector("#mr-chat-send").addEventListener("click", () => askAdvisor(chatIn.value));
    chatIn.addEventListener("keydown", (e) => { if (e.key === "Enter") askAdvisor(chatIn.value); });
    containerEl.querySelectorAll(".mr-q-chip").forEach(ch => {
      ch.addEventListener("click", () => askAdvisor(ch.dataset.q));
    });

    renderAll();
  }

  window.MTBMarketResearch = { mount };
})();
