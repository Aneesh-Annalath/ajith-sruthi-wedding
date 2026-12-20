/**
 * =============================================================================
 * AJITH & SRUTHI — BESPOKE INLINE SVG ORNAMENTS
 * Crisp retina floral monogram crest, lotus dividers, corner filigree & icons.
 * =============================================================================
 */

window.WeddingOrnaments = (function () {
  function monogramSVG(left = "A", right = "S", sep = "&", uid = "mono") {
    return `
      <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="${uid}-gold" x1="15" y1="15" x2="185" y2="185" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#8C6220"/>
            <stop offset="28%" stop-color="#E8C670"/>
            <stop offset="52%" stop-color="#FFF0BF"/>
            <stop offset="76%" stop-color="#C99A3B"/>
            <stop offset="100%" stop-color="#7B581A"/>
          </linearGradient>
        </defs>
        <!-- Outer ornamental laurel wreath ring -->
        <circle cx="100" cy="100" r="88" stroke="url(#${uid}-gold)" stroke-width="1.2" opacity="0.55"/>
        <circle cx="100" cy="100" r="78" stroke="url(#${uid}-gold)" stroke-width="1.8"/>
        <circle cx="100" cy="100" r="71" stroke="url(#${uid}-gold)" stroke-width="0.9" stroke-dasharray="3 4" opacity="0.8"/>

        <!-- Top lotus crown -->
        <g transform="translate(100,20)" fill="url(#${uid}-gold)">
          <path d="M0 -13 C4 -6, 5 -1, 0 4 C-5 -1, -4 -6, 0 -13 Z"/>
          <path d="M0 3 C6 -2, 13 -2, 16 -8 C10 -7, 4 -3, 0 3 Z" opacity="0.9"/>
          <path d="M0 3 C-6 -2, -13 -2, -16 -8 C-10 -7, -4 -3, 0 3 Z" opacity="0.9"/>
          <circle cx="0" cy="6" r="2.2"/>
        </g>

        <!-- Bottom lotus finial -->
        <g transform="translate(100,180) rotate(180)" fill="url(#${uid}-gold)">
          <path d="M0 -11 C3.5 -5, 4 -1, 0 3 C-4 -1, -3.5 -5, 0 -11 Z"/>
          <path d="M0 2 C5 -2, 11 -2, 14 -7 C9 -6, 3.5 -2.5, 0 2 Z" opacity="0.88"/>
          <path d="M0 2 C-5 -2, -11 -2, -14 -7 C-9 -6, -3.5 -2.5, 0 2 Z" opacity="0.88"/>
        </g>

        <!-- Left & right floral arcs -->
        <g stroke="url(#${uid}-gold)" stroke-width="1.4" stroke-linecap="round" fill="none" opacity="0.9">
          <path d="M22 100 C22 72, 34 50, 50 38"/>
          <path d="M22 100 C22 128, 34 150, 50 162"/>
          <path d="M178 100 C178 72, 166 50, 150 38"/>
          <path d="M178 100 C178 128, 166 150, 150 162"/>
        </g>
        <g fill="url(#${uid}-gold)" opacity="0.9">
          <ellipse cx="14" cy="100" rx="5" ry="2.4"/>
          <ellipse cx="186" cy="100" rx="5" ry="2.4"/>
          <circle cx="29" cy="66" r="2.2"/>
          <circle cx="29" cy="134" r="2.2"/>
          <circle cx="171" cy="66" r="2.2"/>
          <circle cx="171" cy="134" r="2.2"/>
        </g>

        <!-- Inner diamond accents -->
        <path d="M100 40 L103 44 L100 48 L97 44 Z" fill="url(#${uid}-gold)"/>
        <path d="M100 152 L103 156 L100 160 L97 156 Z" fill="url(#${uid}-gold)"/>

        <!-- Couple Monogram Initials -->
        <text x="68" y="114" text-anchor="middle" fill="url(#${uid}-gold)"
              font-family="Cinzel Decorative, Cormorant Garamond, Georgia, serif"
              font-size="44" font-weight="500">${left}</text>
        <text x="100" y="110" text-anchor="middle" fill="url(#${uid}-gold)"
              font-family="Great Vibes, Cormorant Garamond, Georgia, serif"
              font-size="30" font-style="italic">${sep}</text>
        <text x="132" y="114" text-anchor="middle" fill="url(#${uid}-gold)"
              font-family="Cinzel Decorative, Cormorant Garamond, Georgia, serif"
              font-size="44" font-weight="500">${right}</text>
      </svg>
    `;
  }

  function dividerSVG(color = "currentColor") {
    return `
      <svg viewBox="0 0 280 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M6 14 H104" stroke="${color}" stroke-width="1" stroke-linecap="round" opacity="0.72"/>
        <path d="M176 14 H274" stroke="${color}" stroke-width="1" stroke-linecap="round" opacity="0.72"/>
        <circle cx="109" cy="14" r="2.2" fill="${color}" opacity="0.85"/>
        <circle cx="171" cy="14" r="2.2" fill="${color}" opacity="0.85"/>
        <path d="M140 4 C144 9, 145 14, 140 19 C135 14, 136 9, 140 4 Z" fill="${color}"/>
        <path d="M140 18 C146 11, 155 10, 160 14 C153 18, 146 19, 140 18 Z" fill="${color}" opacity="0.85"/>
        <path d="M140 18 C134 11, 125 10, 120 14 C127 18, 134 19, 140 18 Z" fill="${color}" opacity="0.85"/>
        <circle cx="140" cy="22" r="1.6" fill="${color}" opacity="0.7"/>
      </svg>
    `;
  }

  function cornerSVG() {
    return `
      <svg viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M2 52 V14 C2 7 7 2 14 2 H52" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
        <path d="M8 46 V18 C8 12.5 12.5 8 18 8 H46" stroke="currentColor" stroke-width="0.8" opacity="0.7"/>
        <path d="M8 8 C15 11, 20 17, 18 24 C14 19, 10 14, 8 8 Z" fill="currentColor" opacity="0.82"/>
        <path d="M8 8 C11 15, 17 20, 24 18 C19 14, 14 10, 8 8 Z" fill="currentColor" opacity="0.68"/>
        <circle cx="28" cy="8" r="1.8" fill="currentColor"/>
        <circle cx="8" cy="28" r="1.8" fill="currentColor"/>
      </svg>
    `;
  }

  function mandalaSVG(uid = "mandala") {
    const petals = Array.from({ length: 16 }, (_, i) => {
      const angle = (i * 360) / 16;
      return `<path d="M150 22 C158 46, 160 66, 150 86 C140 66, 142 46, 150 22 Z" transform="rotate(${angle} 150 150)" fill="url(#${uid}-g)" opacity="${i % 2 === 0 ? "0.28" : "0.16"}"/>`;
    }).join("");
    const inner = Array.from({ length: 12 }, (_, i) => {
      const angle = (i * 360) / 12 + 15;
      return `<path d="M150 78 C156 92, 156 106, 150 116 C144 106, 144 92, 150 78 Z" transform="rotate(${angle} 150 150)" stroke="url(#${uid}-g)" stroke-width="0.9" fill="none" opacity="0.45"/>`;
    }).join("");
    const dots = Array.from({ length: 24 }, (_, i) => {
      const angle = (i * 360) / 24;
      return `<circle cx="150" cy="14" r="2.2" transform="rotate(${angle} 150 150)" fill="url(#${uid}-g)" opacity="0.42"/>`;
    }).join("");
    return `
      <svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="${uid}-g" x1="0" y1="0" x2="300" y2="300" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#FFF0BF"/>
            <stop offset="50%" stop-color="#CFA034"/>
            <stop offset="100%" stop-color="#8C6220"/>
          </linearGradient>
        </defs>
        <circle cx="150" cy="150" r="142" stroke="url(#${uid}-g)" stroke-width="0.9" stroke-dasharray="3 5" opacity="0.5"/>
        <circle cx="150" cy="150" r="126" stroke="url(#${uid}-g)" stroke-width="0.8" opacity="0.35"/>
        <circle cx="150" cy="150" r="96" stroke="url(#${uid}-g)" stroke-width="1" opacity="0.4"/>
        <circle cx="150" cy="150" r="64" stroke="url(#${uid}-g)" stroke-width="0.8" stroke-dasharray="2 3" opacity="0.45"/>
        ${dots}
        ${petals}
        ${inner}
      </svg>
    `;
  }

  function nilavilakkuSVG(uid = "lamp") {
    return `
      <svg viewBox="0 0 90 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="${uid}-brass" x1="20" y1="20" x2="70" y2="140" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#FFF0B8"/>
            <stop offset="32%" stop-color="#DFB24D"/>
            <stop offset="68%" stop-color="#A6741D"/>
            <stop offset="100%" stop-color="#6B460E"/>
          </linearGradient>
          <radialGradient id="${uid}-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="rgba(255,232,140,0.85)"/>
            <stop offset="45%" stop-color="rgba(255,168,54,0.32)"/>
            <stop offset="100%" stop-color="rgba(255,140,30,0)"/>
          </radialGradient>
        </defs>
        <!-- Soft radial lamp aura -->
        <circle class="lamp-halo" cx="45" cy="48" r="36" fill="url(#${uid}-glow)"/>
        <!-- Animated dual flame tips -->
        <g class="lamp-flame">
          <path d="M45 18 C50 28, 52 35, 45 41 C38 35, 40 28, 45 18 Z" fill="#FFBE3B"/>
          <path d="M45 25 C47.5 31, 48 35, 45 39 C42 35, 42.5 31, 45 25 Z" fill="#FFF8D2"/>
        </g>
        <g class="lamp-flame-side">
          <path d="M22 44 C25 50, 26 54, 22 57 C18 54, 19 50, 22 44 Z" fill="#FFC84A"/>
          <path d="M68 44 C71 50, 72 54, 68 57 C64 54, 65 50, 68 44 Z" fill="#FFC84A"/>
        </g>
        <!-- Lamp finial & crown -->
        <path d="M45 36 L49 46 H41 Z" fill="url(#${uid}-brass)"/>
        <ellipse cx="45" cy="48" rx="6" ry="3.5" fill="url(#${uid}-brass)"/>
        <!-- Oil bowl (Thattu) with classic five-point flare -->
        <path d="M16 58 Q45 72 74 58 Q68 69 45 70 Q22 69 16 58 Z" fill="url(#${uid}-brass)"/>
        <ellipse cx="45" cy="58" rx="29" ry="4.2" fill="#8C5F16"/>
        <ellipse cx="45" cy="57.5" rx="25" ry="2.8" fill="url(#${uid}-brass)" opacity="0.65"/>
        <!-- Slender carved stem -->
        <rect x="41.5" y="68" width="7" height="58" rx="3" fill="url(#${uid}-brass)"/>
        <ellipse cx="45" cy="82" rx="9" ry="3.2" fill="url(#${uid}-brass)"/>
        <ellipse cx="45" cy="100" rx="10" ry="3.5" fill="url(#${uid}-brass)"/>
        <ellipse cx="45" cy="116" rx="8" ry="2.8" fill="url(#${uid}-brass)"/>
        <!-- Stepped circular pedestal base -->
        <path d="M24 134 Q45 122 66 134 Z" fill="url(#${uid}-brass)"/>
        <rect x="19" y="134" width="52" height="5" rx="2.5" fill="url(#${uid}-brass)"/>
        <rect x="15" y="139" width="60" height="4" rx="2" fill="#8C5F16"/>
      </svg>
    `;
  }

  function templeBellSVG(uid = "bell") {
    return `
      <svg viewBox="0 0 64 185" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="${uid}-gold" x1="12" y1="0" x2="52" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#FFF0B8"/>
            <stop offset="38%" stop-color="#D7A742"/>
            <stop offset="76%" stop-color="#9A6A18"/>
            <stop offset="100%" stop-color="#6B460E"/>
          </linearGradient>
        </defs>
        <!-- Beaded hanging chain -->
        <line x1="32" y1="0" x2="32" y2="112" stroke="url(#${uid}-gold)" stroke-width="2" stroke-dasharray="6 4"/>
        <circle cx="32" cy="22" r="3.4" fill="url(#${uid}-gold)"/>
        <circle cx="32" cy="52" r="3.4" fill="url(#${uid}-gold)"/>
        <circle cx="32" cy="82" r="4.2" fill="url(#${uid}-gold)"/>
        <circle cx="32" cy="108" r="5" fill="url(#${uid}-gold)"/>
        <!-- Traditional Bell Dome -->
        <path d="M23 114 C21 132, 11 146, 9 156 H55 C53 146, 43 132, 41 114 Z" fill="url(#${uid}-gold)"/>
        <rect x="7" y="154" width="50" height="5" rx="2.5" fill="url(#${uid}-gold)"/>
        <line x1="16" y1="142" x2="48" y2="142" stroke="#FFF0B8" stroke-width="1" opacity="0.65"/>
        <!-- Clapper -->
        <line x1="32" y1="158" x2="32" y2="169" stroke="#9A6A18" stroke-width="2"/>
        <circle cx="32" cy="171" r="4.8" fill="url(#${uid}-gold)"/>
      </svg>
    `;
  }

  function thoranamSVG(uid = "thoran") {
    const swags = [0, 1, 2, 3, 4].map((idx) => {
      const x = idx * 160;
      return `
        <g transform="translate(${x}, 0)">
          <!-- Lush jasmine garland curve -->
          <path d="M0 10 Q80 48 160 10" stroke="#FFF6DF" stroke-width="7" stroke-linecap="round" fill="none" opacity="0.92"/>
          <path d="M0 10 Q80 48 160 10" stroke="#E5C169" stroke-width="1.5" stroke-dasharray="2 7" fill="none" opacity="0.85"/>
          <!-- Marigold bloom accents -->
          <circle cx="40" cy="24" r="5.5" fill="#E89C24"/>
          <circle cx="40" cy="24" r="2.6" fill="#FFE28F"/>
          <circle cx="80" cy="30" r="7" fill="#D97B1E"/>
          <circle cx="80" cy="30" r="3.4" fill="#FFD97D"/>
          <circle cx="120" cy="24" r="5.5" fill="#E89C24"/>
          <circle cx="120" cy="24" r="2.6" fill="#FFE28F"/>
          <!-- Mango leaf hanging drops -->
          <path d="M22 18 C27 32, 26 42, 21 50 C17 42, 17 31, 22 18 Z" fill="url(#${uid}-leaf)" opacity="0.88"/>
          <path d="M80 37 C86 52, 85 62, 80 70 C75 62, 74 52, 80 37 Z" fill="url(#${uid}-leaf)" opacity="0.92"/>
          <path d="M138 18 C143 32, 142 42, 137 50 C133 42, 133 31, 138 18 Z" fill="url(#${uid}-leaf)" opacity="0.88"/>
          <!-- Hanging gold bead at swag peak -->
          <circle cx="0" cy="12" r="4.5" fill="#F5D97E"/>
          <circle cx="0" cy="21" r="2.6" fill="#CFA034"/>
        </g>
      `;
    }).join("");
    return `
      <svg viewBox="0 0 800 76" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="${uid}-leaf" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#4A7336"/>
            <stop offset="100%" stop-color="#25421A"/>
          </linearGradient>
        </defs>
        ${swags}
        <circle cx="800" cy="12" r="4.5" fill="#F5D97E"/>
      </svg>
    `;
  }

  function timelineIconSVG(type) {
    const icons = {
      temple: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 20h16M6 20v-7l6-4 6 4v7M9 20v-4h6v4M12 9V4m-2 2h4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      heart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10Z" stroke-linejoin="round"/></svg>`,
      lamp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3c1.6 2.2 1.8 3.6 0 5-1.8-1.4-1.6-2.8 0-5ZM6 11h12a6 4 0 0 1-12 0Zm6 4v5m-4 0h8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      sparkle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4L12 3Z" stroke-linejoin="round"/></svg>`,
      lotus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 5c2.2 3.2 2.4 6.5 0 10-2.4-3.5-2.2-6.8 0-10Zm0 10c3-1.4 5.5-4.4 6-8-2.6.8-4.7 2.8-6 8Zm0 0c-3-1.4-5.5-4.4-6-8 2.6.8 4.7 2.8 6 8Zm-8 1c3 2.5 13 2.5 16 0" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    };
    return icons[type] || icons.lotus;
  }

  function injectCorners(selector) {
    document.querySelectorAll(selector).forEach((el) => {
      if (el.dataset.cornersInjected) return;
      el.dataset.cornersInjected = "true";
      ["tl", "tr", "bl", "br"].forEach((pos) => {
        const span = document.createElement("span");
        span.className = `corner-svg ${pos}`;
        span.innerHTML = cornerSVG();
        el.appendChild(span);
      });
    });
  }

  return {
    monogramSVG,
    dividerSVG,
    cornerSVG,
    mandalaSVG,
    nilavilakkuSVG,
    templeBellSVG,
    thoranamSVG,
    timelineIconSVG,
    injectCorners,
  };
})();
