/**
 * =============================================================================
 * AJITH & SRUTHI — WEDDING GALLERY & TOUCH/SWIPE FULLSCREEN LIGHTBOX
 * Lazy-loaded editorial layout supporting both portrait and landscape photos.
 * =============================================================================
 */

window.WeddingGallery = (function () {
  function placeholderIconSVG() {
    return `
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
        <rect x="6" y="10" width="36" height="28" rx="4"/>
        <circle cx="17" cy="20" r="3.5"/>
        <path d="M10 34 L20 24 L28 31 L34 25 L40 34" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `;
  }

  function init(config) {
    const grid = document.getElementById("gallery-grid");
    const lightbox = document.getElementById("lightbox");
    if (!grid || !lightbox) return;

    const items = (config.assets && config.assets.gallery) || [];
    if (!items.length) return;

    grid.classList.toggle("is-count-3", items.length === 3);

    grid.innerHTML = items
      .map((item, idx) => {
        const cls = item.orientation === "landscape" ? "is-landscape" : "is-portrait";
        if (item.isPlaceholder || !item.src) {
          return `
            <button type="button" class="gallery-item ${cls}" data-gallery-index="${idx}"
                    aria-label="Open placeholder slot: ${item.title || "Couple photo"}">
              <div class="photo-placeholder">
                ${placeholderIconSVG()}
                <p class="photo-placeholder-title">${item.title || "Couple Photo Slot"}</p>
                <p class="photo-placeholder-desc">${item.subtitle || "Add your real photograph"}</p>
              </div>
            </button>
          `;
        }
        return `
          <button type="button" class="gallery-item ${cls}" data-gallery-index="${idx}"
                  aria-label="View photo: ${item.title || item.alt || "Wedding album"}">
            <img src="${item.src}" alt="${item.alt || item.title || ""}" loading="lazy" decoding="async" />
            <div class="gallery-caption-overlay">
              <span class="gallery-item-title">${item.title || ""}</span>
              ${item.subtitle ? `<span class="gallery-item-sub">${item.subtitle}</span>` : ""}
            </div>
          </button>
        `;
      })
      .join("");

    // Lightbox Controls
    const stage = lightbox.querySelector(".lightbox-stage");
    const titleEl = lightbox.querySelector("#lightbox-title");
    const subEl = lightbox.querySelector("#lightbox-subtitle");
    const counterEl = lightbox.querySelector("#lightbox-counter");
    const closeBtn = lightbox.querySelector(".lightbox-close");
    const prevBtn = lightbox.querySelector(".lightbox-prev");
    const nextBtn = lightbox.querySelector(".lightbox-next");

    let currentIndex = 0;
    let lastFocused = null;
    let touchStartX = 0;

    function renderSlide(idx) {
      currentIndex = (idx + items.length) % items.length;
      const item = items[currentIndex];
      counterEl.textContent = `${currentIndex + 1} / ${items.length}`;
      titleEl.textContent = item.title || "";
      subEl.textContent = item.isPlaceholder
        ? `${item.subtitle || "Replace in config.js"} (${item.placeholderPath || "assets/"})`
        : item.subtitle || item.alt || "";

      if (item.isPlaceholder || !item.src) {
        stage.innerHTML = `
          <div class="photo-placeholder lightbox-placeholder-box">
            ${placeholderIconSVG()}
            <p class="photo-placeholder-title">${item.title || "Editable Photo Slot"}</p>
            <p class="photo-placeholder-desc">
              Drop your real couple photograph at<br/>
              <strong>${item.placeholderPath || "assets/gallery-couple.jpg"}</strong><br/>
              and update <code>assets.gallery</code> in <code>config.js</code>.
            </p>
          </div>
        `;
      } else {
        stage.innerHTML = `<img src="${item.src}" alt="${item.alt || item.title || ""}" />`;
      }
    }

    function open(idx) {
      lastFocused = document.activeElement;
      renderSlide(idx);
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      closeBtn?.focus();
    }

    function close() {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      lastFocused?.focus?.();
    }

    grid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-gallery-index]");
      if (!btn) return;
      open(Number(btn.dataset.galleryIndex));
    });

    closeBtn?.addEventListener("click", close);
    prevBtn?.addEventListener("click", () => renderSlide(currentIndex - 1));
    nextBtn?.addEventListener("click", () => renderSlide(currentIndex + 1));

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) close();
    });

    // Touch Swipe Support on Mobile
    stage.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );

    stage.addEventListener(
      "touchend",
      (e) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 45) {
          renderSlide(dx < 0 ? currentIndex + 1 : currentIndex - 1);
        }
      },
      { passive: true }
    );

    // Keyboard Navigation
    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") renderSlide(currentIndex - 1);
      if (e.key === "ArrowRight") renderSlide(currentIndex + 1);
    });
  }

  return { init };
})();
