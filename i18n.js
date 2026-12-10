/* Bilingual ES / EN switcher for Highway 43 — Oscar Lugo Portfolio */
(function () {
  const TRANSLATIONS = {
    en: {
      "nav.projects": "Projects",
      "nav.reels": "9:16 Reels",
      "nav.services": "Services",
      "nav.process": "Process",
      "nav.faq": "FAQ",
      "nav.about": "About",
      "nav.resources": "Resources",
      "nav.cta": "Book / Quote",
      "hero.status": "AVAILABLE FREELANCE · BOGOTÁ (EST) · REMOTE WORLDWIDE",
      "hero.title": 'Agency-grade Reels, Paid Ads &amp; AI Video that <span class="text-accent">retain</span> and convert.',
      "hero.lead": 'I\'m <strong>Oscar Lugo</strong> (Highway 43 / Dreamscape Productions). I turn raw footage and AI workflows (Runway, Kling, ElevenLabs, Remotion) into high-retention 9:16 Reels, Meta/TikTok Ads, and broadcast-ready motion graphics at <code>-14 LUFS</code>.',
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
