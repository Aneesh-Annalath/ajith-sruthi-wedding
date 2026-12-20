/**
 * =============================================================================
 * AJITH & SRUTHI — FLOATING BACKGROUND MUSIC PLAYER
 * Respects mobile autoplay rules: starts ONLY on explicit user interaction.
 * Gracefully handles missing audio files without throwing console noise.
 * =============================================================================
 */

window.WeddingMusicPlayer = (function () {
  function init(config, showToast) {
    const cfg = config.music || {};
    const playerBtn = document.getElementById("music-player");
    const statusEl = document.getElementById("music-status");
    if (!playerBtn) return null;

    if (cfg.enabled === false) {
      playerBtn.hidden = true;
      return null;
    }

    const audio = new Audio();
    audio.src = cfg.src || "";
    audio.loop = cfg.loop !== false;
    audio.preload = "none";
    audio.volume = 0;

    let isPlaying = false;
    let fadeTimer = null;
    const targetVol = typeof cfg.volume === "number" ? Math.max(0.05, Math.min(1, cfg.volume)) : 0.45;
    const fadeMs = cfg.fadeDurationMs || 1200;

    function clearFade() {
      if (fadeTimer) {
        clearInterval(fadeTimer);
        fadeTimer = null;
      }
    }

    function fadeVolume(toVol, onDone) {
      clearFade();
      const steps = 20;
      const stepTime = Math.max(25, fadeMs / steps);
      const startVol = audio.volume;
      let i = 0;
      fadeTimer = setInterval(() => {
        i++;
        const progress = i / steps;
        audio.volume = Math.max(0, Math.min(1, startVol + (toVol - startVol) * progress));
        if (i >= steps) {
          clearFade();
          if (onDone) onDone();
        }
      }, stepTime);
    }

    function setUIState(playing, label) {
      isPlaying = playing;
      playerBtn.classList.toggle("is-playing", playing);
      playerBtn.setAttribute("aria-pressed", String(playing));
      playerBtn.setAttribute("aria-label", playing ? "Pause wedding music" : "Play wedding music");
      if (statusEl) {
        statusEl.textContent = label || (playing ? "Playing" : "Tap to play");
      }
    }

    audio.addEventListener("error", () => {
      if (isPlaying) {
        setUIState(false, "Add audio file");
      }
    });

    async function toggle() {
      if (!cfg.src) {
        showToast?.(cfg.missingFileNotice || "Add your wedding music file in config.js.");
        return;
      }

      if (isPlaying) {
        fadeVolume(0, () => {
          audio.pause();
          setUIState(false, "Paused");
        });
        return;
      }

      try {
        await audio.play();
        setUIState(true, "Playing");
        fadeVolume(targetVol);
      } catch (_) {
        setUIState(false, "Audio unavailable");
        showToast?.(
          cfg.missingFileNotice ||
            "No audio file found yet. Place your song at assets/wedding-music.mp3."
        );
      }
    }

    playerBtn.addEventListener("click", toggle);
    setUIState(false, "Tap to play");

    return {
      reveal() {
        playerBtn.classList.remove("is-hidden");
      },
      toggle,
    };
  }

  return { init };
})();
