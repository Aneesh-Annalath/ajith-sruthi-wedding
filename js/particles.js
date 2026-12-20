/**
 * =============================================================================
 * AJITH & SRUTHI — LIGHTWEIGHT PETALS & GOLDEN DUST PARTICLES
 * Renders gentle falling jasmine/rose petals, ambient golden motes, and
 * celebratory petal/sparkle bursts without slowing down smartphones.
 * =============================================================================
 */

window.WeddingParticles = (function () {
  let ambientCanvas, ambientCtx;
  let burstCanvas, burstCtx;
  let petals = [];
  let sparkles = [];
  let burstItems = [];
  let rafAmbient = null;
  let rafBurst = null;
  let enabled = true;
  let width = 0;
  let height = 0;

  const PETAL_COLORS = [
    "rgba(255, 248, 232, 0.78)", // Jasmine white
    "rgba(246, 212, 162, 0.74)", // Warm gold-ivory
    "rgba(232, 164, 164, 0.68)", // Soft rose petal
    "rgba(214, 108, 92, 0.62)",  // Crimson-coral hint
  ];

  const GOLD_COLORS = [
    "rgba(255, 240, 194, 0.92)",
    "rgba(243, 217, 152, 0.85)",
    "rgba(209, 162, 66, 0.78)",
  ];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    [
      [ambientCanvas, ambientCtx],
      [burstCanvas, burstCtx],
    ].forEach(([canvas, ctx]) => {
      if (!canvas || !ctx) return;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    });
  }

  function createPetal(randomY = false) {
    const size = 5 + Math.random() * 6.5;
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -20 - Math.random() * 40,
      vx: -0.35 + Math.random() * 0.7,
      vy: 0.48 + Math.random() * 0.78,
      sway: Math.random() * Math.PI * 2,
      swaySpeed: 0.012 + Math.random() * 0.016,
      rot: Math.random() * Math.PI * 2,
      vrot: -0.018 + Math.random() * 0.036,
      size,
      color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
    };
  }

  function createSparkle() {
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.8 + Math.random() * 1.9,
      phase: Math.random() * Math.PI * 2,
      speed: 0.015 + Math.random() * 0.02,
      driftY: -0.08 - Math.random() * 0.14,
      color: GOLD_COLORS[Math.floor(Math.random() * GOLD_COLORS.length)],
    };
  }

  function drawPetalShape(ctx, size, color, rot) {
    ctx.save();
    ctx.rotate(rot);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.bezierCurveTo(size * 0.9, -size * 0.55, size * 0.85, size * 0.65, 0, size);
    ctx.bezierCurveTo(-size * 0.85, size * 0.65, -size * 0.9, -size * 0.55, 0, -size);
    ctx.fill();
    ctx.restore();
  }

  function renderAmbient() {
    if (!enabled || !ambientCtx) return;
    ambientCtx.clearRect(0, 0, width, height);

    // Subtle golden dust motes
    for (const s of sparkles) {
      s.phase += s.speed;
      s.y += s.driftY;
      if (s.y < -10) {
        s.y = height + 10;
        s.x = Math.random() * width;
      }
      const alpha = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(s.phase));
      ambientCtx.globalAlpha = alpha;
      ambientCtx.fillStyle = s.color;
      ambientCtx.beginPath();
      ambientCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ambientCtx.fill();
    }

    // Gentle falling flower petals
    ambientCtx.globalAlpha = 1;
    for (const p of petals) {
      p.sway += p.swaySpeed;
      p.x += p.vx + Math.sin(p.sway) * 0.45;
      p.y += p.vy;
      p.rot += p.vrot;

      if (p.y > height + 26 || p.x < -30 || p.x > width + 30) {
        Object.assign(p, createPetal(false));
      }

      ambientCtx.save();
      ambientCtx.translate(p.x, p.y);
      drawPetalShape(ambientCtx, p.size, p.color, p.rot);
      ambientCtx.restore();
    }

    rafAmbient = requestAnimationFrame(renderAmbient);
  }

  function renderBurst() {
    if (!burstCtx) return;
    burstCtx.clearRect(0, 0, width, height);

    burstItems = burstItems.filter((item) => item.life > 0);
    for (const item of burstItems) {
      item.life -= item.decay;
      item.x += item.vx;
      item.y += item.vy;
      item.vy += item.gravity;
      item.vx *= 0.992;
      item.rot += item.vrot;

      burstCtx.save();
      burstCtx.globalAlpha = Math.max(0, Math.min(1, item.life));
      burstCtx.translate(item.x, item.y);
      if (item.kind === "petal") {
        drawPetalShape(burstCtx, item.size, item.color, item.rot);
      } else {
        burstCtx.fillStyle = item.color;
        burstCtx.beginPath();
        burstCtx.arc(0, 0, item.size, 0, Math.PI * 2);
        burstCtx.fill();
      }
      burstCtx.restore();
    }

    if (burstItems.length > 0) {
      rafBurst = requestAnimationFrame(renderBurst);
    } else {
      burstCtx.clearRect(0, 0, width, height);
      rafBurst = null;
    }
  }

  function triggerBurst(originX, originY, count = 48) {
    if (!enabled || !burstCtx) return;
    const cx = originX ?? width / 2;
    const cy = originY ?? height / 2;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.1 + Math.random() * 6.2;
      const isSparkle = i % 3 === 0;
      burstItems.push({
        kind: isSparkle ? "sparkle" : "petal",
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (isSparkle ? 1.5 : 2.8),
        gravity: isSparkle ? 0.04 : 0.09,
        rot: Math.random() * Math.PI * 2,
        vrot: -0.08 + Math.random() * 0.16,
        size: isSparkle ? 1.8 + Math.random() * 2.5 : 5 + Math.random() * 7,
        color: isSparkle
          ? GOLD_COLORS[Math.floor(Math.random() * GOLD_COLORS.length)]
          : PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
        life: 0.95 + Math.random() * 0.45,
        decay: 0.008 + Math.random() * 0.01,
      });
    }

    if (!rafBurst) {
      rafBurst = requestAnimationFrame(renderBurst);
    }
  }

  function init(config) {
    const prefs = config.animations || {};
    const reduceMotion =
      prefs.respectReducedMotion !== false &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    ambientCanvas = document.getElementById("ambient-canvas");
    burstCanvas = document.getElementById("scratch-burst-canvas");
    if (!ambientCanvas || !burstCanvas) return;

    ambientCtx = ambientCanvas.getContext("2d");
    burstCtx = burstCanvas.getContext("2d");
    enabled = !reduceMotion && (prefs.enableFallingPetals || prefs.enableGoldDust);

    resize();
    window.addEventListener("resize", resize, { passive: true });

    if (!enabled) return;

    const petalCount = prefs.enableFallingPetals ? Math.min(prefs.petalCount || 14, 28) : 0;
    const dustCount = prefs.enableGoldDust ? Math.min(prefs.goldDustCount || 16, 30) : 0;

    petals = Array.from({ length: petalCount }, () => createPetal(true));
    sparkles = Array.from({ length: dustCount }, () => createSparkle());

    if (rafAmbient) cancelAnimationFrame(rafAmbient);
    rafAmbient = requestAnimationFrame(renderAmbient);
  }

  return { init, triggerBurst };
})();
