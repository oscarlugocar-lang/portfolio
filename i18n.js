/* Bilingual ES / EN switcher for Highway 34 — Oscar Lugo Portfolio */
(function () {
  const TRANSLATIONS = {
    en: {
      "nav.projects": "Projects",
      "nav.reels": "9:16 Reels",
      "nav.beforeAfter": "Before / After",
      "nav.services": "Services",
      "nav.quote": "Quote",
      "nav.process": "Process",
      "nav.faq": "FAQ",
      "nav.about": "About",
      "nav.resources": "Resources",
      "nav.cta": "Book / Quote",
      "hero.stageKicker": "SHOWREEL 2026 · 14 STYLES",
      "hero.stageTitle": "Official Sizzle Reel",
      "hero.stageCaption": "Documentary Collage, Cobalt Glow, Liquid Glass, Vox & more in 28 seconds.",
      "hero.fullscreen": "Open fullscreen",
      "hero.jumpBa": "Watch Before vs. After ↓",
      "ba.eyebrow": "REAL TRANSFORMATION · BEFORE VS. AFTER",
      "ba.title": "From raw camera footage to high-retention motion",
      "ba.desc": "Switch live between the unedited raw talking-head clip and the final <strong>Cobalt Glow Premium</strong> edit at the exact same millisecond, or watch side by side.",
      "ba.btnAfter": "Final Edit",
      "ba.btnBefore": "Raw Original",
      "ba.btnSplit": "Side by Side",
      "ba.pillRaw": "BEFORE · RAW FOOTAGE",
      "ba.pillFinal": "AFTER · COBALT GLOW PREMIUM",
      "ba.playBtn": "▶ Play / Pause",
      "ba.flipBtn": "⇄ Flip Raw / Final Live",
      "ba.sideTag": "WHAT CHANGED IN 18.6 SECONDS",
      "ba.sideTitle": "Same speech. 10× visual authority.",
      "ba.li1": "<strong>Blur-to-Sharp Kinetic Captions:</strong> Word-by-word millisecond sync with cobalt neon power-word emphasis.",
      "ba.li2": "<strong>KPI Cards &amp; 3D B-Roll:</strong> Animated <code>+2,000,000</code> counter + 3-card interactive cobalt glass fan elevating on every spoken platform.",
      "ba.li3": "<strong>Whip-Pan Cuts &amp; Pacing:</strong> Directional motion-blur transitions and volumetric spotlight closing focus.",
      "ba.li4": "<strong>Broadcast Audio Master:</strong> Editorial voice EQ, ambient bed ducked at <code>-22 LUFS</code>, and organic Foley mastered to <code>-14 LUFS</code>.",
      "ba.cta": "I want this upgrade on my videos ↗",
      "stack.c1t": "Remotion 4 + HyperFrames",
      "stack.c1d": "Deterministic frame-accurate animation with spring physics, GSAP, and 3D CSS built to scale agency-grade styles.",
      "stack.c2t": "True -14 LUFS Broadcast Audio",
      "stack.c2d": "Editorial voice EQ, ducked instrumental beds, and EQ-shaped organic Foley with zero harsh clipping.",
      "stack.c3t": "Runway · Kling · ElevenLabs",
      "stack.c3d": "Hybrid generative asset workflows, clean rotoscoping, and visual direction for both US English and Spanish campaigns.",
      "stack.c4t": "48–72h Turnaround (US EST)",
      "stack.c4d": "Remote studio from Bogotá aligned with US EST/CST timezones with 3-gate visual QA before every delivery.",
      "quote.tag": "INSTANT ESTIMATOR · USD / COP",
      "quote.title": "Estimate your Reels pack in seconds",
      "quote.desc": "Pick volume, motion tier, and turnaround speed. Generates your instant estimate and opens a ready-to-send WhatsApp brief.",
      "quote.q1": "1. How many Reels do you need?",
      "quote.q2": "2. Editing &amp; Motion Tier",
      "quote.t1": "Essential &amp; Retention",
      "quote.t2": "Personal Brand Premium (Cobalt / UI)",
      "quote.t3": "Documentary Collage / Agency",
      "quote.q3": "3. Turnaround speed",
      "quote.s1": "Standard (48–72h)",
      "quote.s2": "Express 24h (+25%)",
      "quote.cta": "Send quote via WhatsApp ↗",
      "hero.status": "AVAILABLE FREELANCE · BOGOTÁ (EST) · REMOTE WORLDWIDE",
      "hero.title": 'Agency-grade Reels, Paid Ads &amp; AI Video that <span class="text-accent">retain</span> and convert.',
      "hero.lead": 'I\'m <strong>Oscar Lugo</strong> (Highway 34 / Dreamscape Productions). I turn raw footage and AI workflows (Runway, Kling, ElevenLabs, Remotion) into high-retention 9:16 Reels, Meta/TikTok Ads, and broadcast-ready motion graphics at <code>-14 LUFS</code>.',
      "hero.cta1": "Watch 9:16 Reels",
      "hero.cta2": "Email / Hire Me",
      "hero.cta3": "WhatsApp",
      "hero.cv_label": "Direct CV:",
      "proof.delivery": "Turnaround",
      "proof.exp": "Experience",
      "proof.exp_val": "6+ yrs",
      "proof.projects": "Projects",
      "proof.response": "Reply Time",
      "behance.eyebrow": "01 / PUBLISHED WORK · BEHANCE @HIGHWAY43",
      "behance.title": "Real Client Work, Showreel &amp; Campaigns",
      "behance.desc": "Selected commercial edits, paid social reels, audiovisual direction, and visual systems published on Behance. Preview every case right here without leaving the page.",
      "contact.eyebrow": "05 / DIRECT CONTACT",
      "contact.title": "Let's scale your video content",
      "contact.desc": "Tell me about your brand, agency, or open role. I reply in under 24 hours from Bogotá (US EST/CST timezone overlap) for clients across the US, Europe, and LATAM.",
      "contact.wa": "Direct WhatsApp",
      "contact.email": "Direct Email",
      "contact.name_label": "Your name",
      "contact.email_label": "Your email",
      "contact.service_label": "What do you need?",
      "contact.msg_label": "Tell me about your project or role",
      "contact.submit": "Send message",
      "footer.note": "Creative studio by Oscar Lugo. Short-form Reels 9:16, Paid Social Ads, AI Video Workflows &amp; Multimodal AI QA. Bogotá, Colombia · Remote Worldwide."
    }
  };

  const originals = {};

  function applyLang(lang) {
    const isEn = lang === "en";
    document.documentElement.lang = isEn ? "en" : "es";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!(key in originals)) {
        originals[key] = el.innerHTML;
      }
      if (isEn && TRANSLATIONS.en[key]) {
        el.innerHTML = TRANSLATIONS.en[key];
      } else if (!isEn && originals[key]) {
        el.innerHTML = originals[key];
      }
    });

    document.querySelectorAll(".lang-toggle-btn").forEach((btn) => {
      btn.setAttribute("data-lang", isEn ? "en" : "es");
      btn.innerHTML = isEn
        ? '<span class="lang-inactive">ES</span> / <span class="lang-active">EN</span>'
        : '<span class="lang-active">ES</span> / <span class="lang-inactive">EN</span>';
      btn.setAttribute("aria-label", isEn ? "Cambiar a Español" : "Switch to English");
    });

    try {
      localStorage.setItem("h43_lang", isEn ? "en" : "es");
    } catch (_) {}
  }

  function init() {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang");
    let saved = null;
    try {
      saved = localStorage.getItem("h43_lang");
    } catch (_) {}

    const browserIsEn = (navigator.language || "").toLowerCase().startsWith("en");
    const initialLang =
      urlLang === "en" || urlLang === "es"
        ? urlLang
        : saved || (browserIsEn ? "en" : "es");

    document.querySelectorAll(".lang-toggle-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const current = document.documentElement.lang === "en" ? "en" : "es";
        applyLang(current === "en" ? "es" : "en");
      });
    });

    applyLang(initialLang);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
