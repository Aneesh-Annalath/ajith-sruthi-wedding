/**
 * =============================================================================
 * AJITH & SRUTHI — INTERACTIVE SCRATCH-TO-REVEAL CANVAS
 * Smooth pointer/touch scratching on a metallic gold-and-crimson foil cover.
 * Includes safe mobile scroll boundaries and an accessible tap-to-reveal fallback.
 * =============================================================================
 */

window.WeddingScratchCard = (function () {
  function init(config) {
    const cfg = config.scratchCard || {};
    const card = document.getElementById("scratch-card");
    const canvas = document.getElementById("scratch-canvas");
    const fallbackBtn = document.getElementById("scratch-fallback-btn");
    const progressEl = document.getElementById("scratch-progress-text");
    const helperEl = document.getElementById("scratch-helper");
    if (!card || !canvas) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    let isDrawing = false;
    let isRevealed = false;
    let lastPoint = null;
    let moveCounter = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let cssW = 0;
    let cssH = 0;

    function paintFoilCover() {
      const rect = card.getBoundingClientRect();
      cssW = Math.max(260, Math.round(rect.width));
      cssH = Math.max(200, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      canvas.style.width = cssW + "px";
      canvas.style.height = cssH + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";

      // Deep crimson & antique metallic gold royal foil gradient
      const bgGrad = ctx.createLinearGradient(0, 0, cssW, cssH);
      bgGrad.addColorStop(0, "#7D5819");
      bgGrad.addColorStop(0.22, "#D9B155");
      bgGrad.addColorStop(0.45, "#F6E0A2");
      bgGrad.addColorStop(0.68, "#C69537");
      bgGrad.addColorStop(1, "#6E4B15");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, cssW, cssH);

      // Subtle brushed metallic shimmer lines
      for (let i = 0; i < 65; i++) {
        const y = (i / 65) * cssH;
        ctx.fillStyle =
          i % 2 === 0 ? "rgba(255, 248, 224, 0.08)" : "rgba(70, 22, 12, 0.06)";
        ctx.fillRect(0, y, cssW, 2);
      }

      // Soft crimson velvet inner medallion frame
      const pad = 16;
      ctx.strokeStyle = "rgba(94, 10, 20, 0.65)";
      ctx.lineWidth = 2;
      ctx.strokeRect(pad, pad, cssW - pad * 2, cssH - pad * 2);

      ctx.strokeStyle = "rgba(255, 245, 214, 0.72)";
      ctx.lineWidth = 1;
      ctx.strokeRect(pad + 6, pad + 6, cssW - (pad + 6) * 2, cssH - (pad + 6) * 2);

      // Corner diamond ornaments
      const corners = [
        [pad + 14, pad + 14],
        [cssW - pad - 14, pad + 14],
        [pad + 14, cssH - pad - 14],
        [cssW - pad - 14, cssH - pad - 14],
      ];
      ctx.fillStyle = "#5E0A14";
      corners.forEach(([x, y]) => {
        ctx.beginPath();
        ctx.moveTo(x, y - 5);
        ctx.lineTo(x + 5, y);
        ctx.lineTo(x, y + 5);
        ctx.lineTo(x - 5, y);
        ctx.closePath();
        ctx.fill();
      });

      // Decorative crimson band for high-contrast crisp wording
      const bandH = Math.min(132, cssH * 0.54);
      const bandY = (cssH - bandH) / 2;
      const bandGrad = ctx.createLinearGradient(0, bandY, cssW, bandY + bandH);
      bandGrad.addColorStop(0, "rgba(78, 8, 17, 0.88)");
      bandGrad.addColorStop(0.5, "rgba(104, 14, 24, 0.92)");
      bandGrad.addColorStop(1, "rgba(62, 6, 13, 0.88)");
      ctx.fillStyle = bandGrad;
      ctx.fillRect(pad + 12, bandY, cssW - (pad + 12) * 2, bandH);

      ctx.strokeStyle = "rgba(243, 217, 152, 0.65)";
      ctx.lineWidth = 1;
      ctx.strokeRect(pad + 12, bandY, cssW - (pad + 12) * 2, bandH);

      // Prompt Text
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#F7E2A8";
      const titleSize = Math.max(16, Math.min(22, cssW * 0.052));
      ctx.font = `600 ${titleSize}px "Cormorant Garamond", Georgia, serif`;
      ctx.fillText(cfg.promptTitle || "Something Beautiful Is Coming", cssW / 2, cssH / 2 - 18);

      ctx.fillStyle = "#FAF3E6";
      const subSize = Math.max(11, Math.min(13, cssW * 0.032));
      ctx.font = `600 ${subSize}px "Inter", system-ui, sans-serif`;
      ctx.fillText(
        (cfg.promptSubtitle || "Scratch to Reveal Our Special Day").toUpperCase(),
        cssW / 2,
        cssH / 2 + 16
      );

      // Subtle sparkle glyph dots
      ctx.fillStyle = "#F3D998";
      ctx.beginPath();
      ctx.arc(cssW / 2, bandY + 14, 2.5, 0, Math.PI * 2);
      ctx.arc(cssW / 2, bandY + bandH - 14, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    function getPointerPos(evt) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: evt.clientX - rect.left,
        y: evt.clientY - rect.top,
      };
    }

    function scratchAt(pt) {
      ctx.save();
      ctx.globalCompositeOperation = "destination-out";
      const radius = Math.max(22, Math.min(34, cssW * 0.072));
      ctx.beginPath();
      if (lastPoint) {
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.lineWidth = radius * 2;
        ctx.moveTo(lastPoint.x, lastPoint.y);
        ctx.lineTo(pt.x, pt.y);
        ctx.stroke();
      }
      ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      lastPoint = pt;
    }

    function getClearedRatio() {
      // Sample every 10th pixel in device space for fast mobile performance
      const img = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      const step = 10 * 4;
      let transparent = 0;
      let total = 0;
      for (let i = 3; i < img.length; i += step) {
        total++;
        if (img[i] < 128) transparent++;
      }
      return total ? transparent / total : 0;
    }

    function completeReveal() {
      if (isRevealed) return;
      isRevealed = true;
      card.classList.add("is-revealed");
      card.setAttribute("aria-label", `Revealed: ${cfg.revealedDate}, ${cfg.revealedDay}`);

      if (helperEl) {
        helperEl.textContent = "We cannot wait to celebrate with you!";
      }
      if (progressEl) {
        progressEl.textContent = `${cfg.revealedDate} · ${cfg.revealedDay}`;
      }
      if (fallbackBtn) {
        fallbackBtn.textContent = "Revealed ✓";
        fallbackBtn.disabled = true;
        fallbackBtn.style.opacity = "0.7";
      }

      if (navigator.vibrate) {
        try {
          navigator.vibrate(35);
        } catch (_) {}
      }

      if (config.animations && config.animations.enablePetalBurstOnScratch !== false) {
        const rect = card.getBoundingClientRect();
        window.WeddingParticles?.triggerBurst(
          rect.left + rect.width / 2,
          rect.top + rect.height / 2,
          64
        );
      }
    }

    function checkProgress() {
      const ratio = getClearedRatio();
      const threshold = cfg.revealThreshold || 0.42;
      const pct = Math.min(100, Math.round((ratio / threshold) * 100));
      if (progressEl && !isRevealed && ratio > 0.04) {
        progressEl.textContent = `${Math.min(99, pct)}% revealed — keep scratching`;
      }
      if (ratio >= threshold) {
        completeReveal();
      }
    }

    // Pointer Events work seamlessly across iOS Safari, Android Chrome & Desktop
    canvas.addEventListener("pointerdown", (e) => {
      if (isRevealed) return;
      isDrawing = true;
      lastPoint = null;
      canvas.setPointerCapture?.(e.pointerId);
      scratchAt(getPointerPos(e));
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!isDrawing || isRevealed) return;
      e.preventDefault();
      scratchAt(getPointerPos(e));
      moveCounter++;
      if (moveCounter % 6 === 0) checkProgress();
    });

    const endDraw = () => {
      if (!isDrawing) return;
      isDrawing = false;
      lastPoint = null;
      if (!isRevealed) checkProgress();
    };

    canvas.addEventListener("pointerup", endDraw);
    canvas.addEventListener("pointercancel", endDraw);
    canvas.addEventListener("pointerleave", endDraw);

    if (fallbackBtn) {
      fallbackBtn.addEventListener("click", completeReveal);
    }

    paintFoilCover();

    let resizeTimer;
    window.addEventListener("resize", () => {
      if (isRevealed) return;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(paintFoilCover, 180);
    });
  }

  return { init };
})();
