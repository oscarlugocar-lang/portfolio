/**
 * Highway 34 / Dreamscape Productions — Oscar Lugo Portfolio
 * Zero-dependency interactive layer: 9:16 Reels Gallery, Lazy Drive Modal,
 * Category Filters, Currency Switcher, Mobile Nav, and Formspree Handler.
 */

(() => {
  "use strict";

  const WHATSAPP_BASE = "https://wa.me/573011822651";

  /** @type {Array<{id: string, title: string, shortTag: string, categories: string[], primaryLabel: string, featured?: boolean, theme: string, description: string, useCase: string, specs: string}>} */
  const REELS_DATA = [
    {
      id: "local-sizzle-showreel-2026",
      title: "Sizzle Showreel 2026 (14 Estilos)",
      shortTag: "Showreel · 28s",
      categories: ["caso-real", "tendencias-2026"],
      primaryLabel: "Showreel 2026",
      featured: true,
      theme: "theme-client",
      description:
        "Montaje explosivo de 28 segundos con los mejores cortes de 14 estilos de motion graphics: Documentary Collage, Cobalt Glow, Liquid Glass, Neo-Brutalist, Vox, Dark Finance, SaaS y más.",
      useCase: "Carta de presentación inmediata para agencias, marcas personales y empresas buscando dirección visual de alto impacto.",
      specs: "9:16 · 1080×1920 · 28s · Audio -14 LUFS"
    },
    {
      id: "local-doc-collage-3s",
      title: "Psicología de los 3 Segundos",
      shortTag: "Documentary Collage · 12fps",
      categories: ["editorial-vox", "marca-viral"],
      primaryLabel: "Editorial & Vox",
      featured: true,
      theme: "theme-vox",
      description:
        "Collage documental mixed-media a 12fps (Look B Parchment): props físicos con peso real, papel rasgado pixel-exact, lupa de latón 1:1, mano siguiendo trazo de tinta, voz en español y mezcla broadcast.",
      useCase: "Mini-documentales virales, storytelling de marca personal, ensayos visuales y YouTube Shorts de máxima retención.",
      specs: "9:16 · 1080×1920 · 12fps Look B · Audio -14 LUFS"
    },
    {
      id: "local-saas-ai-launch-en",
      title: "SaaS & AI Product Launch (EN)",
      shortTag: "English · US/EU SaaS",
      categories: ["corporativo-saas", "tendencias-2026"],
      primaryLabel: "SaaS · English",
      featured: true,
      theme: "theme-saas",
      description:
        "Launch-grade 9:16 tech commercial in US English: obsidian frosted bento grids, live +318% conversion chart, guided bezier cursor click ripple, -14 LUFS waveform meter, and studio voiceover.",
      useCase: "US/EU startups, Product Hunt launches, Paid Social Ads in English, and B2B SaaS demos.",
      specs: "9:16 · 1080×1920 · US English VO · Audio -14 LUFS"
    },
    {
      id: "1vAs2M6HSlSNil1B7xYeOkBrsTMOb79i5",
      title: "Compilado Comercial · Marcas (Behance)",
      shortTag: "Comercial · Behance",
      categories: ["caso-real", "marca-viral"],
      primaryLabel: "Caso Real",
      theme: "theme-cobalt",
      description:
        "Compilado oficial 2026 con ediciones comerciales, ritmo de pauta y piezas para redes sociales producidas para marcas y creadores.",
      useCase: "Agencias, marcas personales, campañas de lanzamiento y dirección audiovisual.",
      specs: "Showreel 2026 · Reproducción Instantánea · Drive"
    },
    {
      id: "1ld5-fdZpOsnDgsPZeaj37GuBQIKPd_A9",
      title: "Reels de Alto Impacto (IG & TikTok)",
      shortTag: "Caso Real · Social",
      categories: ["caso-real", "marca-viral"],
      primaryLabel: "Caso Real",
      theme: "theme-client",
      description:
        "Edición vertical enfocada en retención desde los primeros 3 segundos, cortes dinámicos y diseño sonoro para Instagram y TikTok.",
      useCase: "Creadores de contenido, marcas de consumo y crecimiento orgánico.",
      specs: "9:16 · Reproducción Instantánea · Drive"
    },
    {
      id: "1AGfbyW2ITxNjdnuEQ2vWV6K-RAxjJy5L",
      title: "Reel Publicitario — Marca y Alcance",
      shortTag: "Paid Ads · Marca",
      categories: ["caso-real", "corporativo-saas"],
      primaryLabel: "Caso Real",
      theme: "theme-saas",
      description:
        "Pieza publicitaria diseñada para pauta en redes sociales, combinando narrativa visual directa, ritmo comercial y llamado a la acción.",
      useCase: "Meta Ads, TikTok Ads, lanzamientos de producto y posicionamiento.",
      specs: "Social Ads · Reproducción Instantánea · Drive"
    },
    {
      id: "1iRIvK8CdVUKznhVpUjI8WuRxU1tfDNzz",
      title: "Medidas Radicales v2",
      shortTag: "Caso Real · Cliente",
      categories: ["caso-real", "marca-viral"],
      primaryLabel: "Caso Real",
      theme: "theme-client",
      description:
        "Edición real para cliente con narrativa de alto ritmo, subtítulos cinéticos diseñados para retención en los primeros 3 segundos y mezcla de audio broadcast.",
      useCase: "Creadores de contenido, marcas personales, lanzamientos y anuncios de alto impacto.",
      specs: "9:16 · 1080×1920 · Audio -14 LUFS"
    },
    {
      id: "1YQkeGC_e24wmeLRZjqSMyC-GAFo2h6P3",
      title: "Vox Explainer Pro Audio",
      shortTag: "Documental & Datos",
      categories: ["editorial-vox"],
      primaryLabel: "Editorial & Vox",
      theme: "theme-vox",
      description:
        "Narrativa visual estilo periodismo digital y mini-documental: recortes editoriales, gráficos explicativos animados y foley orgánico bajo cama musical.",
      useCase: "Divulgación, ensayo visual, YouTube Shorts educativos y storytelling de marca.",
      specs: "9:16 · 1080×1920 · Audio -14 LUFS"
    },
    {
      id: "1B19WRwBerpByvoU_zYaF4kB7a_sfLZz-",
      title: "Liquid Glass Spatial",
      shortTag: "UI Espacial 2026",
      categories: ["tendencias-2026"],
      primaryLabel: "Tendencias 2026",
      theme: "theme-liquid",
      description:
        "Estética de cristal líquido y profundidad espacial inspirada en interfaces de nueva generación, con reflejos suaves y diseño sonoro ambiental.",
      useCase: "Apps, productos digitales premium, tecnología de consumo y lanzamientos modernos.",
      specs: "9:16 · 1080×1920 · Audio -14 LUFS"
    },
    {
      id: "1Q1TuoqGAuBSBC4pdaoIa7fr6J51wUvTB",
      title: "Neo-Brutalist Acid",
      shortTag: "Alto Contraste",
      categories: ["tendencias-2026", "experimental"],
      primaryLabel: "Tendencias 2026",
      theme: "theme-brutalist",
      description:
        "Tipografía brutalista, cuadrículas crudas y acentos ácidos con ritmo percusivo agresivo diseñado para frenar el scroll al instante.",
      useCase: "Streetwear, festivales, estudios creativos, música y marcas disruptivas.",
      specs: "9:16 · 1080×1920 · Audio -14 LUFS"
    },
    {
      id: "183TRRJhwCu9xbpX38KLXyUHl3HZQBoQA",
      title: "Risograph Zine Print",
      shortTag: "Textura Editorial",
      categories: ["editorial-vox", "experimental"],
      primaryLabel: "Editorial & Vox",
      theme: "theme-riso",
      description:
        "Estética de imprenta risográfica con tramas de semitono, grano analógico, capas de papel real y atmósfera musical cálida lo-fi.",
      useCase: "Cultura, editoriales independientes, moda, cafés de especialidad y arte.",
      specs: "9:16 · 1080×1920 · Audio -14 LUFS"
    },
    {
      id: "1NkuUjrEd1ddbOdvkxtC8WpTW8-k7eyk9",
      title: "Editorial Luxury Serif",
      shortTag: "Alta Gama",
      categories: ["editorial-vox", "tendencias-2026"],
      primaryLabel: "Editorial & Vox",
      theme: "theme-luxury",
      description:
        "Composición minimalista con tipografía serif de revista, respiración visual controlada y banda sonora cinematográfica refinada.",
      useCase: "Bienes raíces de lujo, hospitalidad, moda, arquitectura y marcas boutique.",
      specs: "9:16 · 1080×1920 · Audio -14 LUFS"
    },
    {
      id: "1Q29hwpl0WGWx9K-Zp2JNd7ICk4DMAhiL",
      title: "Infinite Zoom Portal",
      shortTag: "Transición Continua",
      categories: ["experimental", "tendencias-2026"],
      primaryLabel: "Experimental",
      theme: "theme-zoom",
      description:
        "Recorrido hipnótico de zoom continuo a través de portales gráficos encadenados, perfecto para mantener la retención hasta el último segundo.",
      useCase: "Hooks virales, intros de marca, campañas creativas y reels de alto impacto visual.",
      specs: "9:16 · 1080×1920 · Audio -14 LUFS"
    },
    {
      id: "1rCo09LYoI3Ebx30PtmWem-c3cGGe2_q_",
      title: "Cobalt Glow Kinetic Text",
      shortTag: "Tipografía Cinética",
      categories: ["marca-viral"],
      primaryLabel: "Marca Personal & Viral",
      featured: true,
      theme: "theme-cobalt",
      description:
        "Tipografía cinética de lectura inmediata con luminiscencia azul cobalto sobre negro profundo, sincronizada al golpe de cada frase clave.",
      useCase: "Clips de podcast, marca personal, conferencias y anuncios de respuesta directa.",
      specs: "9:16 · 1080×1920 · Audio -14 LUFS"
    },
    {
      id: "1dN44u83whVZHOuKZrzEb0aBV8SvQSlAc",
      title: "Corporate Executive",
      shortTag: "B2B & Liderazgo",
      categories: ["corporativo-saas"],
      primaryLabel: "Corporativo & SaaS",
      theme: "theme-corporate",
      description:
        "Diseño limpio y sobrio orientado a ejecutivos y empresas B2B: jerarquía clara, tarjetas de métricas y ritmo confiable sin ruido visual.",
      useCase: "LinkedIn Video, reportes anuales, consultoras y posicionamiento de fundadores.",
      specs: "9:16 · 1080×1920 · Audio -14 LUFS"
    },
    {
      id: "127G_5H1QrNKKvug5w8pXKJYga8zf2NLa",
      title: "Dark Finance Doc",
      shortTag: "Finanzas & Análisis",
      categories: ["editorial-vox", "corporativo-saas"],
      primaryLabel: "Editorial & Vox",
      theme: "theme-finance",
      description:
        "Estilo documental financiero en clave oscura con gráficas animadas, indicadores de mercado y tensión narrativa profesional.",
      useCase: "Fintech, creadores de finanzas e inversión, análisis de negocios y economía.",
      specs: "9:16 · 1080×1920 · Audio -14 LUFS"
    },
    {
      id: "1uiH0QXJzkTUiut5TLbgVHsvuO36HDFyF",
      title: "Viral UI Widget",
      shortTag: "Notificaciones & Social",
      categories: ["marca-viral"],
      primaryLabel: "Marca Personal & Viral",
      theme: "theme-widget",
      description:
        "Tarjetas de interfaz, notificaciones y widgets animados con física elástica que ilustran resultados, métricas y testimonios en tiempo real.",
      useCase: "E-commerce, infoproductos, casos de éxito y anuncios en Meta/TikTok Ads.",
      specs: "9:16 · 1080×1920 · Audio -14 LUFS"
    },
    {
      id: "1diUcf9K6MW7KEe83Wa2ivHnIDQkpDoxC",
      title: "SaaS Tech Launch",
      shortTag: "Producto & Startup",
      categories: ["corporativo-saas"],
      primaryLabel: "Corporativo & SaaS",
      theme: "theme-saas",
      description:
        "Presentación ágil de software y startups: demostración de interfaz, propuesta de valor en bloques claros y transiciones tecnológicas precisas.",
      useCase: "Lanzamientos en Product Hunt, startups SaaS, plataformas IA y demos móviles.",
      specs: "9:16 · 1080×1920 · Audio -14 LUFS"
    },
    {
      id: "local-kinetic-swiss",
      title: "Kinetic Swiss Type",
      shortTag: "Tipografía Suiza",
      categories: ["editorial-vox", "tendencias-2026"],
      primaryLabel: "Editorial & Vox",
      theme: "theme-corporate",
      description:
        "Diseño tipográfico suizo de alto impacto: retículas arquitectónicas visibles, blanco/negro puro + acento cobalto e inversiones de polaridad percusivas.",
      useCase: "Estudios de arquitectura, agencias de diseño, manifiestos de marca y promos minimalistas.",
      specs: "9:16 · 1080×1920 · Audio -14 LUFS"
    },
    {
      id: "local-retro-vhs-crt",
      title: "Retro VHS / Analog CRT",
      shortTag: "90s · Y2K Analógico",
      categories: ["experimental"],
      primaryLabel: "Experimental",
      theme: "theme-brutalist",
      description:
        "Textura analógica auténtica de tubo CRT y cinta VHS con scanlines de fósforo, separación cromática RGB, OSD de cámara y glitches de tracking en transiciones.",
      useCase: "Lanzamientos musicales, streetwear, cultura urbana, moda Y2K y teasers retro.",
      specs: "9:16 · 1080×1920 · Audio -14 LUFS"
    },
    {
      id: "local-surreal-puppetry",
      title: "Surreal Cutout Puppetry",
      shortTag: "Stop-Motion 10fps",
      categories: ["experimental", "editorial-vox"],
      primaryLabel: "Experimental",
      theme: "theme-riso",
      description:
        "Collage surrealista cuadro a cuadro a 10fps sobre papel milimetrado desgastado, recortes fotográficos monocromáticos, acentos mostaza y física de marioneta mecánica.",
      useCase: "Piezas artísticas, cultura, narrativa conceptual y hooks visuales imposibles de ignorar.",
      specs: "9:16 · 1080×1920 · 10fps · Audio -14 LUFS"
    },
    {
      id: "local-viral-kinetic-doodle",
      title: "Viral Kinetic Doodle",
      shortTag: "Subtítulos + Doodles",
      categories: ["marca-viral"],
      primaryLabel: "Marca Personal & Viral",
      theme: "theme-cobalt",
      description:
        "Subtítulos virales palabra por palabra con píldoras de color elásticas combinadas con flechas, círculos y rayos dibujados a mano a 12fps.",
      useCase: "Creadores de contenido, TikTok/Reels educativos, coaches y anuncios de retención rápida.",
      specs: "9:16 · 1080×1920 · Audio -14 LUFS"
    },
    {
      id: "local-simple-motion-promo",
      title: "Simple Motion Promo (16:9)",
      shortTag: "Opener Horizontal 16:9",
      categories: ["corporativo-saas", "tendencias-2026"],
      primaryLabel: "Corporativo & SaaS",
      theme: "theme-saas",
      description:
        "Opener e intro horizontal 16:9 de altísimo contraste con cortinas de bloque de color, tipografía geométrica en máscara y ritmo staccato.",
      useCase: "Intros de YouTube, aperturas de eventos, presentaciones corporativas y teasers de producto 16:9.",
      specs: "16:9 · 1920×1080 · Audio -14 LUFS"
    }
  ];

  // State
  let activeFilter = "all";
  let filteredReels = [...REELS_DATA];
  let activeModalIndex = 0;

  // DOM References
  const gridEl = document.getElementById("reels-grid");
  const filterButtons = document.querySelectorAll(".filter-pill");
  const modalEl = document.getElementById("reel-modal");
  const modalPlayerFrame = document.getElementById("modal-player-frame");
  const modalBadges = document.getElementById("modal-badges");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalUseCase = document.getElementById("modal-usecase");
  const modalSpecs = document.getElementById("modal-specs");
  const modalWaCta = document.getElementById("modal-wa-cta");
  const modalDriveLink = document.getElementById("modal-drive-link");
  const modalCounter = document.getElementById("modal-counter");
  const modalCloseBtn = document.getElementById("modal-close");
  const modalPrevBtn = document.getElementById("modal-prev");
  const modalNextBtn = document.getElementById("modal-next");

  const heroStage = document.getElementById("hero-stage");
  const heroPlayBtn = document.getElementById("hero-play-btn");
  const heroModalBtn = document.getElementById("hero-modal-btn");

  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const currencyButtons = document.querySelectorAll(".currency-btn");
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  const formSubmitBtn = document.getElementById("form-submit-btn");
  const yearEl = document.getElementById("year");

  const LOCAL_THUMBS = {
    "local-sizzle-showreel-2026": "thumbs/sizzle-showreel-2026.jpg",
    "local-doc-collage-3s": "thumbs/doc-collage-3s.jpg",
    "local-saas-ai-launch-en": "thumbs/saas-ai-launch-en.jpg",
    "local-kinetic-swiss": "thumbs/kinetic-swiss.jpg",
    "local-retro-vhs-crt": "thumbs/retro-vhs-crt.jpg",
    "local-surreal-puppetry": "thumbs/surreal-puppetry.jpg",
    "local-viral-kinetic-doodle": "thumbs/viral-kinetic-doodle.jpg",
    "local-simple-motion-promo": "thumbs/simple-motion-promo.jpg",
    "1vAs2M6HSlSNil1B7xYeOkBrsTMOb79i5": "thumbs/showreel-2026.jpg",
    "1ld5-fdZpOsnDgsPZeaj37GuBQIKPd_A9": "thumbs/reels-alto-impacto.jpg",
    "1AGfbyW2ITxNjdnuEQ2vWV6K-RAxjJy5L": "thumbs/reel-publicitario.jpg",
    "1iRIvK8CdVUKznhVpUjI8WuRxU1tfDNzz": "thumbs/medidas-radicales-v2.jpg",
    "1YQkeGC_e24wmeLRZjqSMyC-GAFo2h6P3": "thumbs/vox-explainer.jpg",
    "1B19WRwBerpByvoU_zYaF4kB7a_sfLZz-": "thumbs/liquid-glass.jpg",
    "1Q1TuoqGAuBSBC4pdaoIa7fr6J51wUvTB": "thumbs/neo-brutalist.jpg",
    "183TRRJhwCu9xbpX38KLXyUHl3HZQBoQA": "thumbs/risograph-zine.jpg",
    "1NkuUjrEd1ddbOdvkxtC8WpTW8-k7eyk9": "thumbs/editorial-luxury.jpg",
    "1Q29hwpl0WGWx9K-Zp2JNd7ICk4DMAhiL": "thumbs/infinite-zoom.jpg",
    "1rCo09LYoI3Ebx30PtmWem-c3cGGe2_q_": "thumbs/cobalt-glow.jpg",
    "1dN44u83whVZHOuKZrzEb0aBV8SvQSlAc": "thumbs/corporate-executive.jpg",
    "127G_5H1QrNKKvug5w8pXKJYga8zf2NLa": "thumbs/dark-finance.jpg",
    "1uiH0QXJzkTUiut5TLbgVHsvuO36HDFyF": "thumbs/viral-ui-widget.jpg",
    "1diUcf9K6MW7KEe83Wa2ivHnIDQkpDoxC": "thumbs/saas-tech-launch.jpg"
  };

  const LOCAL_VIDEOS = {
    "local-sizzle-showreel-2026": "videos/sizzle-showreel-2026.mp4",
    "local-doc-collage-3s": "videos/doc-collage-3s.mp4",
    "local-saas-ai-launch-en": "videos/saas-ai-launch-en.mp4",
    "local-kinetic-swiss": "videos/kinetic-swiss.mp4",
    "local-retro-vhs-crt": "videos/retro-vhs-crt.mp4",
    "local-surreal-puppetry": "videos/surreal-puppetry.mp4",
    "local-viral-kinetic-doodle": "videos/viral-kinetic-doodle.mp4",
    "local-simple-motion-promo": "videos/simple-motion-promo.mp4",
    "1vAs2M6HSlSNil1B7xYeOkBrsTMOb79i5": "videos/behance/246797387.mp4",
    "1ld5-fdZpOsnDgsPZeaj37GuBQIKPd_A9": "videos/behance/201723559.mp4",
    "1AGfbyW2ITxNjdnuEQ2vWV6K-RAxjJy5L": "videos/behance/201723443.mp4",
    "1iRIvK8CdVUKznhVpUjI8WuRxU1tfDNzz": "videos/medidas-radicales-v2.mp4",
    "1YQkeGC_e24wmeLRZjqSMyC-GAFo2h6P3": "videos/vox-explainer.mp4",
    "1B19WRwBerpByvoU_zYaF4kB7a_sfLZz-": "videos/liquid-glass.mp4",
    "1Q1TuoqGAuBSBC4pdaoIa7fr6J51wUvTB": "videos/neo-brutalist.mp4",
    "183TRRJhwCu9xbpX38KLXyUHl3HZQBoQA": "videos/risograph-zine.mp4",
    "1NkuUjrEd1ddbOdvkxtC8WpTW8-k7eyk9": "videos/editorial-luxury.mp4",
    "1Q29hwpl0WGWx9K-Zp2JNd7ICk4DMAhiL": "videos/infinite-zoom.mp4",
    "1rCo09LYoI3Ebx30PtmWem-c3cGGe2_q_": "videos/cobalt-glow.mp4",
    "1dN44u83whVZHOuKZrzEb0aBV8SvQSlAc": "videos/corporate-executive.mp4",
    "127G_5H1QrNKKvug5w8pXKJYga8zf2NLa": "videos/dark-finance.mp4",
    "1uiH0QXJzkTUiut5TLbgVHsvuO36HDFyF": "videos/viral-ui-widget.mp4",
    "1diUcf9K6MW7KEe83Wa2ivHnIDQkpDoxC": "videos/saas-tech-launch.mp4"
  };

  // Helpers
  const getDrivePreviewUrl = (id) => `https://drive.google.com/file/d/${id}/preview`;
  const getDriveViewUrl = (id) => `https://drive.google.com/file/d/${id}/view`;
  const getDriveThumbUrl = (id) => LOCAL_THUMBS[id] || `https://drive.google.com/thumbnail?id=${id}&sz=w800`;
  const getLocalVideoUrl = (id) => LOCAL_VIDEOS[id] || "";
  const padIndex = (num) => String(num).padStart(2, "0");

  // Update footer year
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Compute accurate counts on filter pills
  function syncFilterCounts() {
    document.querySelectorAll("[data-count]").forEach((el) => {
      const cat = el.getAttribute("data-count");
      if (cat === "all") {
        el.textContent = String(REELS_DATA.length);
      } else {
        const count = REELS_DATA.filter((item) => item.categories.includes(cat)).length;
        el.textContent = String(count);
      }
    });
  }

  // Render 9:16 Gallery Cards
  function renderGallery(filter) {
    if (!gridEl) return;
    activeFilter = filter;
    filteredReels =
      filter === "all"
        ? [...REELS_DATA]
        : REELS_DATA.filter((item) => item.categories.includes(filter));

    gridEl.innerHTML = "";

    filteredReels.forEach((reel, idx) => {
      const card = document.createElement("article");
      card.className = "reel-card";

      const badgeClass = reel.featured ? "reel-cat-pill is-featured" : "reel-cat-pill";

      card.innerHTML = `
        <button type="button" class="reel-poster-btn" data-open-reel="${idx}" aria-label="Reproducir ${reel.title}">
          <div class="reel-art-bg ${reel.theme}" aria-hidden="true"></div>
          <img
            src="${getDriveThumbUrl(reel.id)}"
            alt="Vista previa 9:16 de ${reel.title}"
            class="reel-thumb"
            loading="lazy"
            onerror="this.style.display='none'">
          <div class="reel-scrim" aria-hidden="true"></div>
          <div class="reel-top-row">
            <span class="reel-index">${padIndex(idx + 1)}</span>
            <span class="${badgeClass}">${reel.primaryLabel}</span>
          </div>
          <span class="reel-play-badge" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5.14v14l11-7-11-7z"/>
            </svg>
          </span>
        </button>
        <div class="reel-card-footer">
          <div class="reel-editorial-title">${reel.title}</div>
          <div class="reel-editorial-meta">
            <span class="mono-tag">${reel.shortTag}</span>
            <button type="button" class="text-btn reel-open-link" data-open-reel="${idx}">Ver ↗</button>
          </div>
        </div>
      `;

      // Silent Hover-Play Video Preview on desktop
      const localSrc = getLocalVideoUrl(reel.id);
      if (localSrc && window.matchMedia("(hover: hover)").matches) {
        const posterBtn = card.querySelector(".reel-poster-btn");
        let hoverVid = null;
        posterBtn.addEventListener("pointerenter", () => {
          if (hoverVid) return;
          hoverVid = document.createElement("video");
          hoverVid.className = "reel-hover-video";
          hoverVid.src = localSrc;
          hoverVid.muted = true;
          hoverVid.loop = true;
          hoverVid.playsInline = true;
          hoverVid.preload = "auto";
          posterBtn.appendChild(hoverVid);
          hoverVid.play().then(() => {
            card.classList.add("is-playing-hover");
          }).catch(() => {});
        });
        posterBtn.addEventListener("pointerleave", () => {
          card.classList.remove("is-playing-hover");
          if (hoverVid) {
            hoverVid.pause();
            hoverVid.removeAttribute("src");
            hoverVid.load();
            hoverVid.remove();
            hoverVid = null;
          }
        });
      }

      gridEl.appendChild(card);
    });
  }

  // Filter pill click handling
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter") || "all";
      filterButtons.forEach((b) => {
        const isSelected = b === btn;
        b.classList.toggle("is-active", isSelected);
        b.setAttribute("aria-selected", String(isSelected));
      });
      renderGallery(filter);
    });
  });

  // Delegate clicks on gallery cards to open modal
  if (gridEl) {
    gridEl.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-open-reel]");
      if (!trigger) return;
      const idx = Number(trigger.getAttribute("data-open-reel"));
      if (!Number.isNaN(idx)) {
        openModal(idx);
      }
    });
  }

  // Hero Stage Inline Native HTML5 Player + Fullscreen Modal Trigger
  if (heroPlayBtn && heroStage) {
    heroPlayBtn.addEventListener("click", () => {
      const driveId = heroStage.getAttribute("data-drive-id");
      if (!driveId) return;
      const localSrc = getLocalVideoUrl(driveId);
      if (localSrc) {
        heroStage.innerHTML = `
          <video
            class="native-reel-video"
            src="${localSrc}"
            poster="${getDriveThumbUrl(driveId)}"
            controls
            autoplay
            playsinline
            preload="auto">
          </video>
        `;
      } else {
        heroStage.innerHTML = `
          <iframe
            src="${getDrivePreviewUrl(driveId)}"
            title="Cobalt Glow Kinetic Text — Reproductor de Google Drive"
            allow="autoplay; fullscreen"
            allowfullscreen>
          </iframe>
        `;
      }
    });
  }

  if (heroModalBtn) {
    heroModalBtn.addEventListener("click", () => {
      const heroId = (heroStage && heroStage.getAttribute("data-drive-id")) || "1rCo09LYoI3Ebx30PtmWem-c3cGGe2_q_";
      const existingIdx = filteredReels.findIndex(
        (r) => r.id === heroId
      );
      if (existingIdx >= 0) {
        openModal(existingIdx);
      } else {
        filteredReels = [...REELS_DATA];
        const idx = filteredReels.findIndex((r) => r.id === heroId);
        openModal(idx >= 0 ? idx : 0);
      }
    });
  }

  // Modal Logic (Lazy-loaded iframe, cleaned up on close)
  function populateModal(index) {
    const total = filteredReels.length;
    if (total === 0) return;
    activeModalIndex = ((index % total) + total) % total;
    const reel = filteredReels[activeModalIndex];

    if (modalPlayerFrame) {
      const localSrc = getLocalVideoUrl(reel.id);
      if (localSrc) {
        modalPlayerFrame.innerHTML = `
          <video
            class="native-reel-video"
            src="${localSrc}"
            poster="${getDriveThumbUrl(reel.id)}"
            controls
            autoplay
            playsinline
            loop
            preload="auto">
          </video>
        `;
      } else {
        modalPlayerFrame.innerHTML = `
          <iframe
            src="${getDrivePreviewUrl(reel.id)}"
            title="${reel.title} — Vista previa 9:16"
            allow="autoplay; fullscreen"
            allowfullscreen>
          </iframe>
        `;
      }
    }

    if (modalBadges) {
      modalBadges.innerHTML = `
        <span class="badge ${reel.featured ? "badge-crimson" : ""}">${reel.primaryLabel}</span>
        <span class="badge">${reel.shortTag}</span>
      `;
    }

    if (modalTitle) modalTitle.textContent = reel.title;
    if (modalDesc) modalDesc.textContent = reel.description;
    if (modalUseCase) modalUseCase.textContent = reel.useCase;
    if (modalSpecs) modalSpecs.textContent = reel.specs;

    if (modalWaCta) {
      const waText = encodeURIComponent(
        `Hola Oscar, quiero cotizar un Reel estilo ${reel.title}`
      );
      modalWaCta.href = `${WHATSAPP_BASE}?text=${waText}`;
    }

    if (modalDriveLink) {
      const isLocalOnly = reel.id.startsWith("local-");
      modalDriveLink.style.display = isLocalOnly ? "none" : "";
      if (!isLocalOnly) {
        modalDriveLink.href = getDriveViewUrl(reel.id);
      }
    }

    if (modalCounter) {
      modalCounter.textContent = `${padIndex(activeModalIndex + 1)} / ${padIndex(total)}`;
    }
  }

  function openModal(index) {
    if (!modalEl) return;
    populateModal(index);
    modalEl.hidden = false;
    document.body.classList.add("modal-open");
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeModal() {
    if (!modalEl || modalEl.hidden) return;
    modalEl.hidden = true;
    document.body.classList.remove("modal-open");
    // Unload iframe so audio/video playback stops immediately
    if (modalPlayerFrame) {
      modalPlayerFrame.innerHTML = "";
    }
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeModal);
  }

  if (modalEl) {
    modalEl.addEventListener("click", (event) => {
      if (event.target.hasAttribute("data-close-modal")) {
        closeModal();
      }
    });
  }

  if (modalPrevBtn) {
    modalPrevBtn.addEventListener("click", () => populateModal(activeModalIndex - 1));
  }

  if (modalNextBtn) {
    modalNextBtn.addEventListener("click", () => populateModal(activeModalIndex + 1));
  }

  document.addEventListener("keydown", (event) => {
    if (modalEl && !modalEl.hidden) {
      if (event.key === "Escape") {
        closeModal();
      } else if (event.key === "ArrowLeft") {
        populateModal(activeModalIndex - 1);
      } else if (event.key === "ArrowRight") {
        populateModal(activeModalIndex + 1);
      }
      return;
    }

    if (event.key === "Escape" && mobileNav && !mobileNav.hidden) {
      toggleMobileMenu(false);
    }
  });

  // Mobile Navigation Drawer
  function toggleMobileMenu(forceState) {
    if (!menuToggle || !mobileNav) return;
    const isExpanded =
      typeof forceState === "boolean"
        ? forceState
        : menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(isExpanded));
    mobileNav.hidden = !isExpanded;
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => toggleMobileMenu());
    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => toggleMobileMenu(false));
    });
  }

  // Services USD / COP Currency Switcher
  currencyButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const currency = btn.getAttribute("data-currency") || "USD";
      const key = currency.toLowerCase();

      currencyButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });

      document.querySelectorAll(".price-value, .price-alt").forEach((el) => {
        const nextVal = el.getAttribute(`data-${key}`);
        if (nextVal) el.textContent = nextVal;
      });
    });
  });

  // Formspree Progressive Submission
  if (contactForm && formStatus && formSubmitBtn) {
    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const originalText = formSubmitBtn.textContent;
      formSubmitBtn.disabled = true;
      formSubmitBtn.textContent = "Enviando...";
      formStatus.className = "form-status";
      formStatus.textContent = "";

      try {
        const response = await fetch(contactForm.action, {
          method: "POST",
          body: new FormData(contactForm),
          headers: { Accept: "application/json" }
        });

        if (response.ok) {
          contactForm.reset();
          formStatus.className = "form-status is-success";
          formStatus.textContent =
            "¡Mensaje enviado! Te responderé en menos de 24 horas.";
        } else {
          formStatus.className = "form-status is-error";
          formStatus.textContent =
            "No se pudo enviar el formulario. Intenta de nuevo o escríbeme por WhatsApp.";
        }
      } catch (_err) {
        formStatus.className = "form-status is-error";
        formStatus.textContent =
          "Error de conexión. Puedes escribirme directamente por WhatsApp o correo.";
      } finally {
        formSubmitBtn.disabled = false;
        formSubmitBtn.textContent = originalText;
      }
    });
  }

  // Scroll Reveal with IntersectionObserver
  function initScrollReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

  // Real Published Behance Projects (@highway43)
  const BEHANCE_PROJECTS = [
    {
      behanceId: "246797387",
      title: "Showreel 2026 — Video Editor para Marcas",
      tag: "Showreel Oficial · 4K",
      description:
        "Compilado de edición rítmica, dirección de pacing, corrección de color y diseño sonoro para marcas y creadores.",
      cover:
        "https://mir-s3-cdn-cf.behance.net/projects/max_808/6e67cc246797387.Y3JvcCw5MjAsNzIwLDAsMA.png",
      url: "https://www.behance.net/gallery/246797387/Showreel-2026-Video-Editor-para-Marcas-y-Social-Media"
    },
    {
      behanceId: "201723559",
      title: "Reels de Alto Impacto — IG & TikTok",
      tag: "9:16 Vertical · Retención",
      description:
        "Hooks dinámicos en los primeros 2 segundos, subtítulos cinéticos y B-roll contextual calibrado para alcance orgánico.",
      cover:
        "https://mir-s3-cdn-cf.behance.net/projects/max_808/b52bc2201723559.Y3JvcCwxODQxLDE0NDAsMzYwLDA.png",
      url: "https://www.behance.net/gallery/201723559/Reels-de-Alto-Impacto-Edicion-para-Instagram-y-TikTok"
    },
    {
      behanceId: "201723443",
      title: "Reel Publicitario — Marca y Alcance",
      tag: "Spot Comercial · Paid Ads",
      description:
        "Producción y corte enfocados en posicionamiento comercial, recordación visual y conversión para campañas de Meta Ads.",
      cover:
        "https://mir-s3-cdn-cf.behance.net/projects/max_808/d3dc17201723443.Y3JvcCwxODQxLDE0NDAsMzYwLDA.png",
      url: "https://www.behance.net/gallery/201723443/Reel-Publicitario-para-Redes-Sociales-Marca-y-Alcance"
    },
    {
      behanceId: "193091129",
      title: "Reel Promocional — Visibilidad de Marca",
      tag: "Promocional · Conversión",
      description:
        "Estructura narrativa ágil con llamado a la acción diseñada para maximizar retención orgánica y ventas.",
      cover:
        "https://mir-s3-cdn-cf.behance.net/projects/max_808/f82e42193091129.Y3JvcCwxODQxLDE0NDAsMzYwLDA.png",
      url: "https://www.behance.net/gallery/193091129/project"
    },
    {
      behanceId: "193086305",
      title: "Reel Highlights — Edición & VFX",
      tag: "VFX · Motion · Pacing",
      description:
        "Montaje cinemático con motion graphics integrados, corrección cromática y diseño sonoro envolvente.",
      cover:
        "https://mir-s3-cdn-cf.behance.net/projects/max_808/99b7dc193086305.Y3JvcCwxODQxLDE0NDAsMzYwLDA.png",
      url: "https://www.behance.net/gallery/193086305/project"
    },
    {
      behanceId: "193273925",
      title: "Diseño para Redes — Sistema de Marca",
      tag: "Branding · Social Media",
      description:
        "Identidad visual, carruseles editoriales y sistema gráfico coherente para feeds de marca de alto nivel.",
      cover:
        "https://mir-s3-cdn-cf.behance.net/projects/max_808/ae9088193273925.Y3JvcCwxODQxLDE0NDAsMzYwLDA.png",
      url: "https://www.behance.net/gallery/193273925/Diseno-para-Redes-Sociales-Piezas-Visuales-para-Marca"
    }
  ];

  const behanceGridEl = document.getElementById("behance-grid");
  const behanceModalEl = document.getElementById("behance-modal");
  const behanceModalFrame = document.getElementById("behance-modal-frame");
  const behanceModalTitle = document.getElementById("behance-modal-title");
  const behanceModalTag = document.getElementById("behance-modal-tag");
  const behanceModalExt = document.getElementById("behance-modal-ext");
  const behanceModalClose = document.getElementById("behance-modal-close");

  const BEHANCE_LOCAL_VIDEOS = {
    "246797387": "videos/behance/246797387.mp4",
    "201723559": "videos/behance/201723559.mp4",
    "201723443": "videos/behance/201723443.mp4"
  };

  function openBehanceModal(project) {
    if (!behanceModalEl || !behanceModalFrame) return;
    if (behanceModalTitle) behanceModalTitle.textContent = project.title;
    if (behanceModalTag) behanceModalTag.textContent = `BEHANCE · ${project.tag.toUpperCase()}`;
    if (behanceModalExt) behanceModalExt.href = project.url;

    behanceModalFrame.innerHTML = "";
    const localVideo = BEHANCE_LOCAL_VIDEOS[project.behanceId];
    if (localVideo) {
      behanceModalFrame.innerHTML = `
        <video
          class="native-reel-video"
          src="${localVideo}"
          poster="${project.cover}"
          controls
          autoplay
          playsinline
          preload="auto"
          style="width:100%;height:100%;object-fit:contain;background:#000;">
        </video>
      `;
    } else {
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.behance.net/embed/project/${project.behanceId}?ilo0=1`;
      iframe.title = project.title;
      iframe.allowFullscreen = true;
      iframe.loading = "eager";
      behanceModalFrame.appendChild(iframe);
    }

    behanceModalEl.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeBehanceModal() {
    if (!behanceModalEl || behanceModalEl.hidden) return;
    behanceModalEl.hidden = true;
    if (behanceModalFrame) behanceModalFrame.innerHTML = "";
    document.body.style.overflow = "";
  }

  function renderBehanceProjects() {
    if (!behanceGridEl) return;
    behanceGridEl.innerHTML = "";
    BEHANCE_PROJECTS.forEach((proj, idx) => {
      const card = document.createElement("article");
      card.className = "behance-card";
      card.innerHTML = `
        <button type="button" class="behance-cover-btn" data-open-behance="${idx}" aria-label="Ver proyecto ${proj.title}">
          <img src="${proj.cover}" alt="${proj.title}" class="behance-cover" loading="lazy">
          <div class="behance-cover-scrim" aria-hidden="true"></div>
          <span class="behance-tag">${proj.tag}</span>
          <span class="behance-open-pill">Ver caso aquí</span>
        </button>
        <div class="behance-card-body">
          <h3 class="behance-card-title">${proj.title}</h3>
          <p class="behance-card-desc">${proj.description}</p>
          <div class="behance-card-links">
            <button type="button" class="text-btn" data-open-behance="${idx}">Abrir vista previa</button>
            <a href="${proj.url}" target="_blank" rel="noopener noreferrer" class="text-btn">Behance ↗</a>
          </div>
        </div>
      `;
      behanceGridEl.appendChild(card);
    });

    behanceGridEl.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-open-behance]");
      if (!trigger) return;
      const idx = Number(trigger.getAttribute("data-open-behance"));
      if (BEHANCE_PROJECTS[idx]) openBehanceModal(BEHANCE_PROJECTS[idx]);
    });
  }

  if (behanceModalClose) behanceModalClose.addEventListener("click", closeBehanceModal);
  if (behanceModalEl) {
    behanceModalEl.addEventListener("click", (e) => {
      if (e.target.hasAttribute("data-close-behance")) closeBehanceModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeBehanceModal();
  });

  // Interactive Before vs. After Comparator
  const baRoot = document.getElementById("ba-root");
  const baBeforeVid = document.getElementById("ba-video-before");
  const baAfterVid = document.getElementById("ba-video-after");
  const baModeBtns = document.querySelectorAll("[data-ba-mode]");
  const baSyncPlayBtn = document.getElementById("ba-sync-play");
  const baInstantFlipBtn = document.getElementById("ba-instant-flip");

  if (baRoot && baBeforeVid && baAfterVid) {
    let baMode = "after";

    const setBaMode = (nextMode) => {
      const prevMode = baMode;
      const wasPlaying = !baAfterVid.paused || !baBeforeVid.paused;
      const syncTime = prevMode === "before" ? baBeforeVid.currentTime : baAfterVid.currentTime;
      baMode = nextMode;
      baRoot.setAttribute("data-mode", nextMode);
      baModeBtns.forEach((b) =>
        b.classList.toggle("is-active", b.getAttribute("data-ba-mode") === nextMode)
      );

      if (nextMode === "after") {
        baBeforeVid.pause();
        baAfterVid.currentTime = syncTime;
        baAfterVid.muted = false;
        if (wasPlaying) baAfterVid.play().catch(() => {});
      } else if (nextMode === "before") {
        baAfterVid.pause();
        baBeforeVid.currentTime = syncTime;
        baBeforeVid.muted = false;
        if (wasPlaying) baBeforeVid.play().catch(() => {});
      } else {
        baBeforeVid.currentTime = syncTime;
        baAfterVid.currentTime = syncTime;
        baBeforeVid.muted = true;
        baAfterVid.muted = false;
        if (wasPlaying) {
          baBeforeVid.play().catch(() => {});
          baAfterVid.play().catch(() => {});
        }
      }
    };

    baModeBtns.forEach((btn) => {
      btn.addEventListener("click", () => setBaMode(btn.getAttribute("data-ba-mode")));
    });

    if (baInstantFlipBtn) {
      baInstantFlipBtn.addEventListener("click", () => {
        setBaMode(baMode === "after" ? "before" : "after");
      });
    }

    if (baSyncPlayBtn) {
      baSyncPlayBtn.addEventListener("click", () => {
        const isPlaying = !baAfterVid.paused || !baBeforeVid.paused;
        if (isPlaying) {
          baBeforeVid.pause();
          baAfterVid.pause();
          baSyncPlayBtn.textContent = "▶ Reproducir / Pausar";
        } else {
          if (baMode === "after") {
            baAfterVid.muted = false;
            baAfterVid.play().catch(() => {});
          } else if (baMode === "before") {
            baBeforeVid.muted = false;
            baBeforeVid.play().catch(() => {});
          } else {
            const t = baAfterVid.currentTime;
            baBeforeVid.currentTime = t;
            baBeforeVid.muted = true;
            baAfterVid.muted = false;
            baBeforeVid.play().catch(() => {});
            baAfterVid.play().catch(() => {});
          }
          baSyncPlayBtn.textContent = "❚❚ Pausar comparación";
        }
      });
    }
  }

  // Interactive Quick Quote Calculator (USD / COP -> WhatsApp)
  const quoteRoot = document.getElementById("cotizador");
  if (quoteRoot) {
    const state = { qty: 8, tier: "premium", speed: "standard" };
    const UNIT_USD = { esencial: 40, premium: 65, collage: 95 };
    const TIER_LABELS = {
      esencial: "Esencial & Retención",
      premium: "Marca Personal Premium (Cobalt / UI)",
      collage: "Documentary Collage / Agencia"
    };
    const COP_RATE = 4200;

    const priceUsdEl = document.getElementById("quote-price-usd");
    const priceCopEl = document.getElementById("quote-price-cop");
    const breakdownEl = document.getElementById("quote-breakdown");
    const discountBadgeEl = document.getElementById("quote-discount-badge");
    const quoteWaBtn = document.getElementById("quote-wa-btn");

    const updateQuote = () => {
      const discount = state.qty >= 16 ? 0.22 : state.qty >= 12 ? 0.18 : state.qty >= 8 ? 0.14 : state.qty >= 4 ? 0.08 : 0;
      const speedMult = state.speed === "express" ? 1.25 : 1.0;
      const totalUsd = Math.round(state.qty * UNIT_USD[state.tier] * (1 - discount) * speedMult);
      const totalCop = Math.round((totalUsd * COP_RATE) / 10000) * 10000;

      if (priceUsdEl) priceUsdEl.textContent = `$${totalUsd.toLocaleString("en-US")} USD`;
      if (priceCopEl) priceCopEl.textContent = `≈ $${totalCop.toLocaleString("es-CO")} COP`;
      if (discountBadgeEl) {
        discountBadgeEl.textContent =
          discount > 0
            ? `AHORRO POR VOLUMEN: -${Math.round(discount * 100)}% APLICADO`
            : "PRECIO UNITARIO POR PIEZA";
      }
      const speedLabel = state.speed === "express" ? "Entrega Express 24h" : "Entrega 48–72h";
      const summary = `${state.qty} ${state.qty === 1 ? "Reel" : "Reels"} · ${TIER_LABELS[state.tier]} · ${speedLabel}`;
      if (breakdownEl) breakdownEl.textContent = summary;
      if (quoteWaBtn) {
        const msg = encodeURIComponent(
          `Hola Oscar, coticé en tu portafolio: ${summary}. Estimado: $${totalUsd} USD (~$${totalCop.toLocaleString("es-CO")} COP). ¿Agendamos un brief de 15 min?`
        );
        quoteWaBtn.href = `${WHATSAPP_BASE}?text=${msg}`;
      }
    };

    quoteRoot.querySelectorAll("[data-quote-group]").forEach((group) => {
      const key = group.getAttribute("data-quote-group");
      group.addEventListener("click", (e) => {
        const btn = e.target.closest(".quote-pill");
        if (!btn) return;
        group.querySelectorAll(".quote-pill").forEach((p) => p.classList.remove("is-active"));
        btn.classList.add("is-active");
        const val = btn.getAttribute("data-val");
        state[key] = key === "qty" ? Number(val) : val;
        updateQuote();
      });
    });

    updateQuote();
  }

  // Init
  renderBehanceProjects();
  syncFilterCounts();
  renderGallery("all");
  initScrollReveal();
})();
