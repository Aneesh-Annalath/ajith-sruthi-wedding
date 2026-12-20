/**
 * =============================================================================
 * AJITH & SRUTHI — LIVE IST COUNTDOWN MODULE
 * Supports completely independent countdowns for Reception and Thalikettu.
 * =============================================================================
 */

window.WeddingCountdown = (function () {
  function pad(num) {
    return String(Math.max(0, num)).padStart(2, "0");
  }

  function formatTargetInZone(dateObj, ianaZone) {
    try {
      return new Intl.DateTimeFormat("en-IN", {
        timeZone: ianaZone || "Asia/Kolkata",
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      }).format(dateObj);
    } catch (_) {
      return dateObj.toUTCString();
    }
  }

  function mountCountdown({ containerId, isoDateTime, timezone, endedMessage }) {
    const container = document.getElementById(containerId);
    if (!container) return null;

    const targetMs = isoDateTime ? Date.parse(isoDateTime) : NaN;
    if (!isoDateTime || Number.isNaN(targetMs)) {
      return null;
    }

    const keys = [
      ["days", "Days"],
      ["hours", "Hours"],
      ["minutes", "Minutes"],
      ["seconds", "Seconds"],
    ];

    container.innerHTML = `
      <div class="countdown-grid" role="timer" aria-live="off">
        ${keys
          .map(
            ([key, label]) => `
          <div class="countdown-box">
            <span class="countdown-value" data-unit="${key}">00</span>
            <span class="countdown-label">${label}</span>
          </div>`
          )
          .join("")}
      </div>
      <p class="countdown-meta">
        <span>${formatTargetInZone(new Date(targetMs), timezone?.iana)}</span><br/>
        <span class="countdown-tz-pill">${timezone?.label || "IST (UTC+5:30)"}</span>
      </p>
    `;

    const els = {};
    keys.forEach(([key]) => {
      els[key] = container.querySelector(`[data-unit="${key}"]`);
    });

    const prev = {};
    let timer = null;

    function tick() {
      const diff = targetMs - Date.now();
      if (diff <= 0) {
        container.innerHTML = `<div class="countdown-ended-banner">${
          endedMessage || "The auspicious moment has arrived."
        }</div>`;
        if (timer) clearInterval(timer);
        return;
      }

      const totalSec = Math.floor(diff / 1000);
      const vals = {
        days: Math.floor(totalSec / 86400),
        hours: Math.floor((totalSec % 86400) / 3600),
        minutes: Math.floor((totalSec % 3600) / 60),
        seconds: totalSec % 60,
      };

      keys.forEach(([key]) => {
        const formatted = key === "days" ? String(vals[key]).padStart(2, "0") : pad(vals[key]);
        if (els[key] && prev[key] !== formatted) {
          els[key].textContent = formatted;
          els[key].classList.remove("is-ticking");
          void els[key].offsetWidth; // trigger lightweight reflow for flip tick
          els[key].classList.add("is-ticking");
          prev[key] = formatted;
        }
      });
    }

    tick();
    timer = setInterval(tick, 1000);
    return timer;
  }

  function init(config) {
    // 1. Primary Reception Countdown
    mountCountdown({
      containerId: "reception-countdown",
      isoDateTime: config.reception?.isoDateTime,
      timezone: config.timezone,
      endedMessage: config.reception?.countdownEndedMessage,
    });

    // 2. Separate Thalikettu Muhurtham Countdown (only if configured separately!)
    const thWrap = document.getElementById("thalikettu-countdown-wrap");
    if (!thWrap) return;

    const th = config.thalikettu || {};
    const validTh = th.enableCountdown && th.isoDateTime && !Number.isNaN(Date.parse(th.isoDateTime));

    if (validTh) {
      thWrap.hidden = false;
      mountCountdown({
        containerId: "thalikettu-countdown",
        isoDateTime: th.isoDateTime,
        timezone: config.timezone,
        endedMessage: "The sacred Thalikettu Muhurtham has arrived.",
      });
    } else {
      thWrap.hidden = true;
    }
  }

  return { init };
})();
