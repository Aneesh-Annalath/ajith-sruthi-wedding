/**
 * =============================================================================
 * AJITH & SRUTHI — MAIN APPLICATION ORCHESTRATOR
 * Reads every piece of content, styling, and asset path from config.js so
 * updating wedding details never requires editing UI components or HTML.
 * =============================================================================
 */

(function () {
  const cfg = window.WEDDING_CONFIG;
  if (!cfg) {
    console.error("WEDDING_CONFIG not found. Ensure config.js loads before js/app.js.");
    return;
  }

  /* -------------------------------------------------------------------------
   * HELPERS
   * ------------------------------------------------------------------------- */
  const $ = (id) => document.getElementById(id);

  function setText(id, value) {
    const el = $(id);
    if (el && value !== undefined && value !== null) {
      el.textContent = value;
    }
  }

  function setLines(id, lines) {
    const el = $(id);
    if (!el || !Array.isArray(lines)) return;
    el.innerHTML = lines
      .filter(Boolean)
      .map((line) => escapeHtml(line))
      .join("<br />");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  let toastTimer = null;
  function showToast(msg, duration = 3600) {
    const el = $("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove("is-visible");
    }, duration);
  }

  /* -------------------------------------------------------------------------
   * 1. APPLY THEME TOKENS & METADATA FROM CONFIG
   * ------------------------------------------------------------------------- */
  function applyTheme() {
    const root = document.documentElement;
    const colors = cfg.theme?.colors || {};
    const map = {
      crimsonDeep: "--crimson-deep",
      crimson: "--crimson",
      crimsonRich: "--crimson-rich",
      crimsonSoft: "--crimson-soft",
      ivory: "--ivory",
      ivoryWarm: "--ivory-warm",
      ivoryCream: "--ivory-cream",
      goldLight: "--gold-light",
      gold: "--gold",
      goldAntique: "--gold-antique",
      goldDark: "--gold-dark",
      inkDark: "--ink-dark",
      inkMuted: "--ink-muted",
    };
    Object.entries(map).forEach(([k, cssVar]) => {
      if (colors[k]) root.style.setProperty(cssVar, colors[k]);
    });

    const fonts = cfg.theme?.fonts || {};
    if (fonts.calligraphy) root.style.setProperty("--font-calligraphy", fonts.calligraphy);
    if (fonts.display) root.style.setProperty("--font-display", fonts.display);
    if (fonts.serif) root.style.setProperty("--font-serif", fonts.serif);
    if (fonts.body) root.style.setProperty("--font-body", fonts.body);
    if (fonts.sans) root.style.setProperty("--font-sans", fonts.sans);

    if (cfg.sharing?.siteTitle) {
      document.title = cfg.sharing.siteTitle;
    }
  }

  /* -------------------------------------------------------------------------
   * 2. HYDRATE ALL TEXT, FAMILY DETAILS & ASSETS
   * ------------------------------------------------------------------------- */
  function hydrateContent() {
    const {
      monogramSVG,
      dividerSVG,
      mandalaSVG,
      nilavilakkuSVG,
      templeBellSVG,
      thoranamSVG,
      timelineIconSVG,
      injectCorners,
    } = window.WeddingOrnaments;
    const [mL, mR] = cfg.couple?.monogramLetters || ["A", "S"];
    const mSep = cfg.couple?.monogramSeparator || "&";

    // Mandalas, Thoranam, Temple Bells & Glowing Nilavilakku Lamps
    const openMandala = $("opening-mandala");
    if (openMandala) openMandala.innerHTML = mandalaSVG("openMandala");

    const heroMandala = $("hero-mandala");
    if (heroMandala) heroMandala.innerHTML = mandalaSVG("heroMandala");

    const thoranam = $("hero-thoranam");
    if (thoranam) thoranam.innerHTML = thoranamSVG("heroThoran");

    const bellL = $("hero-bell-left");
    if (bellL) bellL.innerHTML = templeBellSVG("bellL");

    const bellR = $("hero-bell-right");
    if (bellR) bellR.innerHTML = templeBellSVG("bellR");

    document.querySelectorAll("[data-lamp]").forEach((el) => {
      el.innerHTML = nilavilakkuSVG(`lamp-${el.dataset.lamp}`);
    });

    // Ceremonial Visual Timeline (driven cleanly from config.js)
    const timelineWrap = $("ceremony-timeline");
    const items = Array.isArray(cfg.timeline) ? cfg.timeline : [];
    if (timelineWrap && items.length) {
      timelineWrap.insertAdjacentHTML(
        "beforeend",
        items
          .map(
            (item) => `
          <div class="timeline-item">
            <div class="timeline-node" aria-hidden="true">${timelineIconSVG(item.icon)}</div>
            <div class="timeline-card">
              <span class="timeline-time">${escapeHtml(item.time || "")}</span>
              <h3 class="timeline-title">${escapeHtml(item.title || "")}</h3>
              <p class="timeline-desc">${escapeHtml(item.desc || "")}</p>
            </div>
          </div>`
          )
          .join("")
      );
    }

    // Monograms — prefer the exact original gold floral "AS" emblem from the printed card
    const monoSrc = cfg.assets?.originalMonogram;
    const openMono = $("opening-monogram");
    if (openMono) {
      openMono.innerHTML = monoSrc
        ? `<img class="monogram-photo" src="${escapeHtml(monoSrc)}" alt="${escapeHtml(cfg.couple?.displayNames || "Couple")} floral gold monogram" />`
        : monogramSVG(mL, mR, mSep, "openMono");
    }

    const heroMono = $("hero-monogram");
    if (heroMono) {
      heroMono.innerHTML = monoSrc
        ? `<img class="monogram-photo" src="${escapeHtml(monoSrc)}" alt="${escapeHtml(cfg.couple?.displayNames || "Couple")} floral gold monogram" />`
        : monogramSVG(mL, mR, mSep, "heroMono");
    }

    document.querySelectorAll("[data-divider]").forEach((el) => {
      const color = el.dataset.divider === "crimson" ? "#7A111D" : "#E5C169";
      el.innerHTML = dividerSVG(color);
    });

    injectCorners("[data-ornament-corners]");

    // Opening Background Velvet
    const bgUrl = cfg.assets?.openingBackground;
    if (bgUrl) {
      document.querySelectorAll(".opening-door").forEach((door) => {
        door.style.backgroundImage = `url("${bgUrl}")`;
      });
      const heroBg = $("hero-bg-layer");
      if (heroBg) heroBg.style.backgroundImage = `url("${bgUrl}")`;
    }

    // Opening Copy
    setText("opening-invocation", cfg.invitation?.invocation);
    setText("opening-label", cfg.couple?.weddingHeadline);
    setText("opening-couple", cfg.couple?.displayNames);
    setText("opening-date", cfg.reception?.dateDisplay);

    // Couple Hero Reveal
    setText("hero-invocation", cfg.invitation?.invocation);
    const heroBlessing = $("hero-blessing");
    if (heroBlessing) {
      const blessingText = (cfg.couple?.subtitle || "").trim();
      heroBlessing.textContent = blessingText;
      heroBlessing.hidden = !blessingText;
    }
    setText("hero-groom", cfg.couple?.groomFirstName);
    setText("hero-connector", cfg.couple?.connectorWord);
    setText("hero-bride", cfg.couple?.brideFirstName);
    setText("hero-day", cfg.reception?.dayDisplay);
    setText("hero-date", cfg.reception?.dateDisplay);
    setText(
      "hero-malayalam-date",
      cfg.reception?.malayalamDate ? `(${cfg.reception.malayalamDate})` : ""
    );

    // Devotional Radha-Krishna artwork (strictly decorative)
    const dev = cfg.assets?.devotionalArtwork || {};
    const devImg = $("devotional-img");
    if (devImg && dev.image) {
      devImg.src = dev.image;
      devImg.alt = dev.alt || "Radha-Krishna devotional artwork";
    }
    setText("devotional-caption", dev.caption);
    const devNote = $("devotional-note");
    if (devNote) {
      devNote.hidden = !dev.isPlaceholderArtwork;
      if (dev.replaceNote) devNote.textContent = dev.replaceNote;
    }

    // Traditional Invitation Card
    const ganeshaEl = $("invitation-ganesha");
    if (ganeshaEl && cfg.assets?.originalGanesha) {
      ganeshaEl.src = cfg.assets.originalGanesha;
      ganeshaEl.hidden = false;
    }
    setText("invitation-invocation", cfg.invitation?.invocation);
    setText("invitation-salutation", cfg.invitation?.salutation);
    setText("invitation-body", cfg.invitation?.message);
    setText("invitation-closing", cfg.invitation?.closing);
    setText("invitation-signoff", cfg.invitation?.signOff);

    const shareHappy = $("sharing-happiness");
    if (shareHappy && cfg.invitation?.sharingHappinessNames) {
      shareHappy.hidden = false;
      setText("sharing-happiness-label", cfg.invitation.sharingHappinessLabel || "Sharing the Happiness");
      setText("sharing-happiness-names", cfg.invitation.sharingHappinessNames);
    }

    const ribbon = $("card-side-ribbon");
    const invCard = $("invitation-card");
    if (ribbon && cfg.invitation?.sideRibbonText) {
      ribbon.textContent = cfg.invitation.sideRibbonText;
    } else if (invCard && ribbon) {
      ribbon.hidden = true;
      invCard.classList.remove("has-ribbon");
    }

    // Family Details
    setText("hosts-role", cfg.hosts?.roleLabel);
    setText("hosts-names", cfg.hosts?.names);
    setLines("hosts-address", cfg.hosts?.addressLines);
    const hostPhone = $("hosts-phone");
    if (hostPhone && cfg.hosts?.mobileDisplay) {
      hostPhone.href = cfg.hosts.mobileHref || `tel:+91${cfg.hosts.mobileDisplay}`;
      hostPhone.textContent = `Mobile: ${cfg.hosts.mobileDisplay}`;
    }

    setText("partner-role", cfg.partnerParents?.roleLabel);
    const partnerPrefix = cfg.partnerParents?.relationPrefix
      ? `${cfg.partnerParents.relationPrefix} `
      : "";
    setText("partner-names", `${partnerPrefix}${cfg.partnerParents?.names || ""}`);
    setLines("partner-address", cfg.partnerParents?.addressLines);

    // Original Printed Invitation Reference Slot (graceful fallback if file missing)
    hydrateOriginalInvitation();

    // Scratch Card Copy
    setText("scratch-section-kicker", cfg.scratchCard?.sectionKicker);
    setText("scratch-section-title", cfg.scratchCard?.sectionTitle);
    setText("scratch-kicker", cfg.scratchCard?.revealedKicker);
    setText("scratch-date", cfg.scratchCard?.revealedDate);
    setText("scratch-day", cfg.scratchCard?.revealedDay);
    setText(
      "scratch-malayalam",
      cfg.scratchCard?.revealedMalayalam ? `(${cfg.scratchCard.revealedMalayalam})` : ""
    );
    setText("scratch-subtext", cfg.scratchCard?.revealedSubtext);
    setText("scratch-helper", cfg.scratchCard?.helperHint);
    const fallbackBtn = $("scratch-fallback-btn");
    if (fallbackBtn && cfg.scratchCard?.accessibleFallbackLabel) {
      fallbackBtn.textContent = cfg.scratchCard.accessibleFallbackLabel;
    }

    // Countdown Heading
    setText("countdown-heading", cfg.reception?.countdownHeading);
    setText("countdown-subheading", cfg.reception?.countdownSubheading);

    // Couple Portrait (real photo or clearly identifiable placeholder)
    hydrateCouplePortrait();

    const storyImg = $("ceremony-atmosphere-img");
    if (storyImg && cfg.assets?.ceremonyAtmosphere?.image) {
      storyImg.src = cfg.assets.ceremonyAtmosphere.image;
      storyImg.alt = cfg.assets.ceremonyAtmosphere.alt || "";
    }

    // Reception Ceremony
    setText("rec-badge", cfg.reception?.kicker);
    setText("rec-title", cfg.reception?.title);
    const recMal = cfg.reception?.malayalamDate ? ` (${cfg.reception.malayalamDate})` : "";
    setText("rec-date", `${cfg.reception?.dayDisplay}, ${cfg.reception?.dateDisplay}${recMal}`);
    setText("rec-time", cfg.reception?.timeRange);
    setText("rec-venue", cfg.reception?.venueName);
    setLines("rec-address", cfg.reception?.venueAddressLines);
    const recImg = $("rec-img");
    if (recImg && cfg.reception?.venueImage) {
      recImg.src = cfg.reception.venueImage;
      recImg.alt = cfg.reception.venueImageAlt || "";
    }
    bindMapsButton("rec-maps-btn", cfg.reception);

    // Thalikettu Ceremony
    setText("th-badge", cfg.thalikettu?.kicker);
    setText("th-title", cfg.thalikettu?.title);
    setText("th-date", cfg.thalikettu?.dateDisplay);
    setText("th-time-label", cfg.thalikettu?.muhurthamLabel || "Muhurtam");
    setText("th-time", cfg.thalikettu?.timeRange);
    setText("th-venue", cfg.thalikettu?.venueName);
    setLines("th-address", cfg.thalikettu?.venueAddressLines);
    const thImg = $("th-img");
    if (thImg && cfg.thalikettu?.venueImage) {
      thImg.src = cfg.thalikettu.venueImage;
      thImg.alt = cfg.thalikettu.venueImageAlt || "";
    }
    setText("thalikettu-countdown-heading", cfg.thalikettu?.countdownHeading);

    // Footer
    setText("footer-names", cfg.couple?.displayNames);
    setText(
      "footer-date",
      `${cfg.reception?.dayDisplay}, ${cfg.reception?.dateDisplay} · ${cfg.reception?.venueName}`
    );

    // Sharing Buttons
    hydrateSharing();
  }

  function hydrateEngagementFilm(musicPlayer) {
    const filmCfg = cfg.assets?.engagementFilm;
    const section = $("film");
    const video = $("couple-film-video");
    if (!section || !video || !filmCfg || filmCfg.enabled === false || !filmCfg.src) return;

    section.hidden = false;
    setText("film-kicker", filmCfg.sectionKicker);
    setText("film-title", filmCfg.sectionTitle);
    setText("film-subtitle", filmCfg.subtitle);
    setText("film-caption", filmCfg.caption);

    video.src = filmCfg.src;
    if (filmCfg.poster) video.poster = filmCfg.poster;

    // Avoid playing video audio and background music simultaneously
    video.addEventListener("play", () => {
      const musicBtn = $("music-player");
      if (musicBtn && musicBtn.classList.contains("is-playing")) {
        musicPlayer?.toggle?.();
      }
    });
  }

  function hydrateOriginalInvitation() {
    const wrap = $("original-card-wrap");
    const orig = cfg.assets?.originalInvitation;
    if (!wrap || !orig || orig.enabled === false) {
      if (wrap) wrap.hidden = true;
      return;
    }

    const img = new Image();
    img.onload = () => {
      wrap.innerHTML = `
        <div class="original-card-frame">
          <img src="${escapeHtml(orig.image)}" alt="${escapeHtml(orig.alt || "")}" loading="lazy" />
        </div>
        <p class="original-card-caption">${escapeHtml(orig.caption || "")}</p>
      `;
    };
    img.onerror = () => {
      wrap.innerHTML = `
        <div class="original-card-missing">
          <strong>Original Printed Invitation Slot</strong>
          Drop your original invitation image in the <code>assets/</code> folder to display it here intact without cropping:
          <br /><code>${escapeHtml(orig.image)}</code>
        </div>
      `;
    };
    img.src = orig.image;
  }

  function hydrateCouplePortrait() {
    const container = $("couple-portrait-inner");
    const cp = cfg.assets?.couplePortrait || {};
    if (!container) return;

    if (cp.hasRealPhoto && cp.image) {
      container.innerHTML = `
        <img src="${escapeHtml(cp.image)}" alt="${escapeHtml(cp.alt || "Couple portrait")}" loading="lazy" decoding="async" />
        <div class="couple-portrait-overlay"></div>
        <p class="couple-portrait-caption">${escapeHtml(cp.caption || "")}</p>
      `;
    } else {
      container.innerHTML = `
        <div class="photo-placeholder">
          <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
            <rect x="7" y="9" width="34" height="30" rx="5"/>
            <circle cx="19" cy="20" r="4"/>
            <circle cx="29" cy="20" r="4"/>
            <path d="M12 34 C14 27, 24 27, 24 31 C24 27, 34 27, 36 34" stroke-linecap="round"/>
          </svg>
          <p class="photo-placeholder-title">${escapeHtml(cp.placeholderLabel || "Couple Portrait Placeholder")}</p>
          <p class="photo-placeholder-desc">${escapeHtml(
            cp.placeholderSubtext || "Add your real photograph in assets/couple-portrait.jpg"
          )}</p>
        </div>
      `;
    }
  }

  function mapPinSVG() {
    return `<svg class="btn-pin-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0Z"/><circle cx="12" cy="10" r="3"/></svg>`;
  }

  function bindMapsButton(btnId, eventCfg) {
    const btn = $(btnId);
    if (!btn || !eventCfg) return;

    if (eventCfg.showDirectionsButton === false) {
      btn.hidden = true;
      btn.closest(".ceremony-actions")?.setAttribute("hidden", "");
      return;
    }

    btn.hidden = false;
    btn.closest(".ceremony-actions")?.removeAttribute("hidden");
    const label = escapeHtml(eventCfg.googleMapsButtonLabel || "Get Directions");
    btn.innerHTML = `${mapPinSVG()}<span>${label}</span>`;

    const url = (eventCfg.googleMapsUrl || "").trim();
    if (url) {
      btn.setAttribute("href", url);
      btn.setAttribute("target", "_blank");
      btn.setAttribute("rel", "noopener noreferrer");
    } else {
      btn.setAttribute("href", "#venue-note");
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        showToast(
          eventCfg.venueNote ||
            "Add the exact Google Maps URL in config.js before sharing with guests.",
          4400
        );
      });
    }
  }

  function getDynamicInvitationUrl() {
    if (window.location.protocol.startsWith("http")) {
      return window.location.href.split("#")[0];
    }
    return cfg.sharing?.canonicalUrl || window.location.href;
  }

  function buildWhatsAppMessage(shareUrl) {
    const sh = cfg.sharing || {};
    const coupleNames = cfg.couple?.displayNames || "Ajith & Sruthi";
    const hosts = cfg.hosts || {};
    const rec = cfg.reception || {};
    const th = cfg.thalikettu || {};
    const inv = cfg.invitation || {};

    const complimentsAddress = Array.isArray(sh.whatsappComplimentsAddress) && sh.whatsappComplimentsAddress.length
      ? sh.whatsappComplimentsAddress
      : hosts.addressLines || [];

    const recDate = [rec.dayDisplay, rec.dateDisplay].filter(Boolean).join(", ");
    const recTime = sh.whatsappReceptionTime || rec.timeRange || "";
    const recVenue = sh.whatsappReceptionVenue || [rec.venueName, ...(rec.venueAddressLines || [])].filter(Boolean).join(", ");
    const recMapsUrl = (rec.googleMapsUrl || "").trim();
    const includeMaps = sh.whatsappIncludeMapsLink !== false && Boolean(recMapsUrl);

    const thVenue = sh.whatsappThalikettuVenue || (th.venueName ? `At ${th.venueName}` : "");
    const thMuhurtham = sh.whatsappThalikettuMuhurtham || th.timeRange || "";

    const lines = [
      "💍 *Wedding Invitation* 💍",
      "",
      `*${coupleNames}*`,
      "",
      "✨ *View Wedding Invitation Card & Details:*",
      shareUrl,
      "",
      "💌 *With Best Compliments:*",
      hosts.names || "",
      ...complimentsAddress,
      hosts.mobileDisplay ? `Mob: ${hosts.mobileDisplay}` : "",
      "",
      "💐 *Wedding Reception Invitation*",
      "",
      `📅 *Date:* ${recDate}`,
      `⏰ *Time:* ${recTime}`,
      `📍 *Venue:* ${recVenue}`,
      ...(includeMaps ? [`🗺️ *Location Map:* ${recMapsUrl}`] : []),
      "",
      "💒 *Thalikettu Venue:*",
      thVenue,
      `🕔 *Muhurtham:* ${thMuhurtham}`,
      "",
      `❤️ *${inv.sharingHappinessLabel || "Sharing the Happiness"}*`,
      inv.sharingHappinessNames || "",
    ];

    return lines.filter((line, idx, arr) => {
      if (line !== "") return true;
      return idx > 0 && arr[idx - 1] !== "";
    }).join("\n");
  }

  function buildWhatsAppShareUrl(message) {
    return `https://wa.me/?text=${encodeURIComponent(message)}`;
  }

  function hydrateSharing() {
    const waBtn = $("share-whatsapp-btn");
    const waLabel = $("share-whatsapp-label");
    const copyBtn = $("share-copy-btn");
    const calBtn = $("save-calendar-btn");

    const shareUrl = getDynamicInvitationUrl();
    const waMessage = buildWhatsAppMessage(shareUrl);
    const waHref = buildWhatsAppShareUrl(waMessage);

    if (waBtn) {
      waBtn.href = waHref;
      waBtn.dataset.shareUrl = shareUrl;
      const btnText = cfg.sharing?.shareButtonText || "Share Wedding Invitation";
      if (waLabel) {
        waLabel.textContent = btnText;
      } else {
        waBtn.textContent = btnText;
      }
      waBtn.setAttribute("aria-label", `${btnText} on WhatsApp`);
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(shareUrl);
          showToast("Invitation link copied to clipboard.");
        } catch (_) {
          showToast("Copy the link from your browser address bar to share.");
        }
      });
    }

    if (calBtn) {
      calBtn.addEventListener("click", downloadReceptionICS);
    }
  }

  function downloadReceptionICS() {
    const rec = cfg.reception || {};
    const startMs = Date.parse(rec.isoDateTime);
    if (Number.isNaN(startMs)) {
      showToast("Reception date is not configured in config.js.");
      return;
    }
    const endMs = startMs + 3 * 60 * 60 * 1000; // 3 hours: 5:00 PM - 8:00 PM IST
    const fmt = (ms) => new Date(ms).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    const loc = [rec.venueName, ...(rec.venueAddressLines || [])].filter(Boolean).join(", ");
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Ajith & Sruthi Wedding//EN",
      "BEGIN:VEVENT",
      `UID:ajith-sruthi-reception-2027@invitation`,
      `DTSTAMP:${fmt(Date.now())}`,
      `DTSTART:${fmt(startMs)}`,
      `DTEND:${fmt(endMs)}`,
      `SUMMARY:${cfg.couple?.displayNames} — ${rec.title}`,
      `LOCATION:${loc}`,
      `DESCRIPTION:${cfg.invitation?.message || ""}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "ajith-sruthi-wedding-reception.ics";
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      URL.revokeObjectURL(a.href);
      a.remove();
    }, 300);
    showToast("Calendar invite downloaded.");
  }

  /* -------------------------------------------------------------------------
   * 3. CINEMATIC OPENING INVITATION FLOW
   * ------------------------------------------------------------------------- */
  function setupOpening(musicPlayer) {
    const overlay = $("opening-overlay");
    const openBtn = $("open-invitation-btn");
    const sweep = $("gold-sweep");
    if (!overlay || !openBtn) return;

    document.body.classList.add("invitation-locked");

    let opened = false;
    function openInvitation() {
      if (opened) return;
      opened = true;

      if (sweep && cfg.animations?.enableGoldSweep !== false) {
        sweep.classList.add("is-active");
        setTimeout(() => sweep.classList.remove("is-active"), 1500);
      }

      if (cfg.animations?.enablePetalBurstOnOpen !== false) {
        window.WeddingParticles?.triggerBurst(
          window.innerWidth / 2,
          window.innerHeight * 0.46,
          56
        );
      }

      overlay.classList.add("is-opening");
      document.body.classList.remove("invitation-locked");

      setTimeout(() => {
        overlay.classList.add("is-hidden");
        overlay.setAttribute("aria-hidden", "true");
        musicPlayer?.reveal();
        revealVisibleElements();
      }, 920);
    }

    openBtn.addEventListener("click", openInvitation);
  }

  /* -------------------------------------------------------------------------
   * 4. SCROLL REVEALS & FLOATING QUICK NAV
   * ------------------------------------------------------------------------- */
  let observer = null;
  function setupScrollReveals() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -30px 0px" }
    );

    els.forEach((el) => observer.observe(el));

    // Floating quick jump nav after hero
    const quickNav = $("quick-nav");
    const hero = $("couple");
    if (quickNav && hero && "IntersectionObserver" in window) {
      const navObs = new IntersectionObserver(
        (entries) => {
          quickNav.classList.toggle("is-visible", !entries[0].isIntersecting);
        },
        { threshold: 0.15 }
      );
      navObs.observe(hero);
    }
  }

  function revealVisibleElements() {
    document.querySelectorAll("#couple .reveal").forEach((el) => {
      el.classList.add("is-visible");
    });
  }

  function setupScrollProgress() {
    const bar = $("scroll-progress-fill");
    if (!bar) return;
    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0;
      bar.style.width = `${pct}%`;
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();
  }

  function setupBlessingsShower() {
    const btn = $("shower-blessings-btn");
    const out = $("blessings-count");
    if (!btn) return;

    let count = 0;
    try {
      count = parseInt(localStorage.getItem("ajith_sruthi_blessings") || "0", 10) || 0;
    } catch (_) {}

    const render = () => {
      if (!out) return;
      out.textContent =
        count > 0
          ? `Thank you for showering ${count} ${count === 1 ? "blessing" : "blessings"} on Ajith & Sruthi.`
          : "";
    };
    render();

    btn.addEventListener("click", () => {
      count += 1;
      try {
        localStorage.setItem("ajith_sruthi_blessings", String(count));
      } catch (_) {}
      render();

      const rect = btn.getBoundingClientRect();
      window.WeddingParticles?.triggerBurst(rect.left + rect.width / 2, rect.top, 68);
      setTimeout(() => {
        window.WeddingParticles?.triggerBurst(window.innerWidth * 0.28, window.innerHeight * 0.35, 34);
        window.WeddingParticles?.triggerBurst(window.innerWidth * 0.72, window.innerHeight * 0.35, 34);
      }, 220);

      if (navigator.vibrate) {
        try {
          navigator.vibrate([25, 30, 25]);
        } catch (_) {}
      }
      showToast("Thank you for your warm blessings & wishes!");
    });
  }

  /* -------------------------------------------------------------------------
   * BOOTSTRAP
   * ------------------------------------------------------------------------- */
  applyTheme();
  hydrateContent();
  window.WeddingParticles?.init(cfg);
  const musicPlayer = window.WeddingMusicPlayer?.init(cfg, showToast);
  hydrateEngagementFilm(musicPlayer);
  window.WeddingScratchCard?.init(cfg);
  window.WeddingCountdown?.init(cfg);
  window.WeddingGallery?.init(cfg);
  setupScrollReveals();
  setupScrollProgress();
  setupBlessingsShower();
  setupOpening(musicPlayer);
})();
