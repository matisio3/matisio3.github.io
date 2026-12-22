(() => {
  const cfg = window.PROFILE_CONFIG || {};

  // ============================================================
  // 0. Wykrywanie języka przeglądarki / systemu (PL vs EN)
  // ============================================================
  function detectPolish() {
    const langs = Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language || navigator.userLanguage || "en"];
    return langs.some((l) => String(l).toLowerCase().startsWith("pl"));
  }

  const IS_PL = detectPolish();
  document.documentElement.lang = IS_PL ? "pl" : "en";

  const I18N = IS_PL
    ? {
        enterText: "kliknij, aby wejść...",
        subtitle: "fan IT · gracz · trochę dev",
        badges: {
          it: "Fan IT",
          gamer: "Gracz",
          dev: "Podstawy dev",
          heart: "<3",
        },
        discordCopyTooltip: (u) => `Discord: ${u} (kliknij, aby skopiować)`,
        discordCopied: (u) => `Skopiowano nick: ${u}`,
        scrollMore: "Przewiń niżej",
        muteAria: "Wycisz / Odcisz dźwięk",
        volumeAria: "Głośność",
        prevAria: "Poprzedni utwór",
        playAria: "Odtwórz lub wstrzymaj",
        nextAria: "Następny utwór",
        loadingTrack: "Ładowanie utworu...",
        playingFromYt: "♪ Odtwarzanie z playlisty YouTube",
        connectingDiscord: "Łączenie z Discord...",
        loadingDiscord: "Ładowanie...",
        listeningTo: "Słucha:",
        playingGame: "Gra w:",
        watching: "Ogląda:",
        byArtist: "przez",
        timezoneLabel: "Strefa czasowa",
        yourTime: "Twój czas",
        sameTime: "ten sam czas",
        dateLocale: "pl-PL",
        endTitle: "Dotarłeś na koniec mojej strony",
        endDesc: "znajdziesz mnie na Discordzie:",
        endDiscordBtn: (u) => `${u} (kliknij, aby skopiować)`,
        endDiscordCopied: (u) => `Skopiowano: ${u}`,
        viewsTitle: "Unikalni odwiedzający",
        dots: ["Sekcja 1: Profil", "Sekcja 2: Muzyka i Discord", "Sekcja 3: Informacje"],
      }
    : {
        enterText: "click to enter...",
        subtitle: "IT fan · gamer · a bit of dev",
        badges: {
          it: "IT Fan",
          gamer: "Gamer",
          dev: "Casual Dev",
          heart: "<3",
        },
        discordCopyTooltip: (u) => `Discord: ${u} (click to copy)`,
        discordCopied: (u) => `Copied: ${u}`,
        scrollMore: "Scroll for more",
        muteAria: "Mute / Unmute",
        volumeAria: "Volume",
        prevAria: "Previous track",
        playAria: "Play or pause",
        nextAria: "Next track",
        loadingTrack: "Loading track...",
        playingFromYt: "♪ Playing from YouTube playlist",
        connectingDiscord: "Connecting to Discord...",
        loadingDiscord: "Loading...",
        listeningTo: "Listening to",
        playingGame: "Playing",
        watching: "Watching",
        byArtist: "by",
        timezoneLabel: "Timezone",
        yourTime: "Your time",
        sameTime: "same time",
        dateLocale: "en-US",
        endTitle: "You have reached the end of my page",
        endDesc: "find me on Discord:",
        endDiscordBtn: (u) => `${u} (click to copy)`,
        endDiscordCopied: (u) => `Copied: ${u}`,
        viewsTitle: "Unique visitors",
        dots: ["Section 1: Profile", "Section 2: Music & Discord", "Section 3: Info"],
      };

  // ============================================================
  // 1. Ikony & inicjalizacja danych profilu
  // ============================================================
  const SOCIAL_SVGS = {
    bluesky: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.995C2.566.944 1.561 1.266.902 1.565.139 1.908 0 3.08 0 3.768c0 .69.378 5.65.624 6.479.815 2.736 3.713 3.66 6.383 3.364.136-.02.275-.039.415-.056-.138.022-.276.04-.415.056-3.912.58-7.387 2.005-2.83 7.078 5.013 5.19 6.87-1.113 7.823-4.308.953 3.195 2.05 9.271 7.733 4.308 4.267-4.308 1.172-6.498-2.74-7.078a8.741 8.741 0 0 1-.415-.056c.14.017.279.036.415.056 2.67.297 5.568-.628 6.383-3.364.246-.828.624-5.79.624-6.478 0-.69-.139-1.861-.902-2.206-.659-.298-1.664-.62-4.3 1.24C16.046 4.748 13.087 8.687 12 10.8Z"/></svg>`,
    discord: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/></svg>`,
    steam: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 1 10 10 10 10 0 0 1-10 10c-4.6 0-8.45-3.08-9.64-7.27l3.83 1.58a2.84 2.84 0 0 0 2.78 2.27c1.56 0 2.83-1.27 2.83-2.83v-.13l3.4-2.43h.08c2.08 0 3.77-1.69 3.77-3.77s-1.69-3.77-3.77-3.77-3.77 1.69-3.77 3.77v.05l-2.37 3.46-.16-.01c-.55 0-1.07.16-1.5.44L2.02 11.1C2.46 5.99 6.76 2 12 2m3.28 5.26a2.14 2.14 0 0 1 2.14 2.14 2.14 2.14 0 0 1-2.14 2.14 2.14 2.14 0 0 1-2.14-2.14 2.14 2.14 0 0 1 2.14-2.14m-6.31 8.41a1.78 1.78 0 0 1-1.78 1.78c-.8 0-1.48-.53-1.71-1.26l1.02.42c.92.38 1.97-.06 2.35-.98.06-.15.1-.3.12-.45z"/></svg>`,
    telegram: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z"/></svg>`,
    youtube: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>`,
    spotify: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.59 14.42c-.18.3-.56.39-.85.21-2.34-1.43-5.28-1.75-8.75-.96-.33.08-.67-.13-.74-.46-.08-.34.13-.67.46-.75 3.8-.87 7.05-.5 9.67 1.11.3.18.39.56.21.85zm1.22-2.72c-.23.37-.71.49-1.08.26-2.68-1.65-6.77-2.13-9.94-1.16-.42.13-.86-.11-.99-.52-.13-.42.11-.86.52-.99 3.62-1.1 8.12-.57 11.22 1.33.37.23.49.71.27 1.08zm.11-2.83C14.7 8.96 9.39 8.78 6.32 9.71c-.49.15-1.01-.13-1.16-.62-.15-.49.13-1.01.62-1.16 3.52-1.07 9.39-.86 13.09 1.34.44.26.59.84.33 1.28-.26.44-.83.59-1.28.32z"/></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .3a12 12 0 0 0-3.79 23.4c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.21.7.82.58A12 12 0 0 0 12 .3z"/></svg>`,
    x: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
    twitch: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z"/></svg>`,
    email: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg>`,
  };

  const BADGE_SVGS = {
    cpu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>`,
    gamepad: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><line x1="15" y1="13" x2="15.01" y2="13"/><line x1="18" y1="11" x2="18.01" y2="11"/><rect x="2" y="6" width="20" height="12" rx="4"/></svg>`,
    code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    verified: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 12l-2.44-2.79.34-3.69-3.61-.82-1.89-3.2L12 2.96 8.6 1.5 6.71 4.69 3.1 5.5l.34 3.7L1 12l2.44 2.79-.34 3.7 3.61.82 1.89 3.2L12 21.03l3.4 1.46 1.89-3.2 3.61-.82-.34-3.69L23 12zm-12.91 4.72l-3.8-3.81 1.48-1.48 2.32 2.33 5.85-5.87 1.48 1.48-7.33 7.35z"/></svg>`,
    heart: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`,
    star: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`,
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/'/g, "&#39;");
  }

  function copyText(value) {
    if (navigator.clipboard?.writeText) {
      return navigator.clipboard.writeText(value).catch(() => {});
    }
    const ta = document.createElement("textarea");
    ta.value = value;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch {
      // ignore
    }
    ta.remove();
    return Promise.resolve();
  }

  async function initRealViewCounter() {
    const viewsEl = document.getElementById("views-count");
    if (!viewsEl) return;

    const vc = cfg.viewsCounter || {};
    const ns = encodeURIComponent(vc.namespace || "matisio-profile-361097606396641291");
    const key = encodeURIComponent(vc.key || "unique-visitors");
    const uniqueMode = vc.uniquePerBrowser !== false;
    const storageFlag = `visited_${ns}_${key}`;
    const cacheKey = `cached_views_${ns}_${key}`;

    const cached = localStorage.getItem(cacheKey);
    if (cached && /^\d+$/.test(cached)) {
      viewsEl.textContent = Number(cached).toLocaleString("en-US");
    }

    const alreadyVisited = uniqueMode && localStorage.getItem(storageFlag) === "1";
    const endpoint = alreadyVisited
      ? `https://abacus.jasoncameron.dev/get/${ns}/${key}`
      : `https://abacus.jasoncameron.dev/hit/${ns}/${key}`;

    try {
      let res = await fetch(endpoint);
      if (!res.ok && alreadyVisited) {
        res = await fetch(`https://abacus.jasoncameron.dev/hit/${ns}/${key}`);
      }
      if (res.ok) {
        const data = await res.json();
        if (typeof data?.value === "number") {
          if (uniqueMode) localStorage.setItem(storageFlag, "1");
          localStorage.setItem(cacheKey, String(data.value));
          viewsEl.textContent = data.value.toLocaleString("en-US");
          return;
        }
      }
    } catch {
      // Fallback poniżej jeśli brak sieci lub blokada API
    }

    if (!viewsEl.textContent || viewsEl.textContent === "...") {
      viewsEl.textContent = "1";
    }
  }

  function applyStaticI18n() {
    const enterText = document.getElementById("enter-text");
    if (enterText) enterText.textContent = I18N.enterText;

    const scrollText = document.getElementById("scroll-more-text");
    if (scrollText) scrollText.textContent = I18N.scrollMore;

    const muteBtn = document.getElementById("mute-toggle-btn");
    if (muteBtn) {
      muteBtn.title = I18N.muteAria;
      muteBtn.setAttribute("aria-label", I18N.muteAria);
    }

    const volSlider = document.getElementById("global-volume-slider");
    if (volSlider) volSlider.setAttribute("aria-label", I18N.volumeAria);

    document.getElementById("music-prev-btn")?.setAttribute("aria-label", I18N.prevAria);
    document.getElementById("music-play-btn")?.setAttribute("aria-label", I18N.playAria);
    document.getElementById("music-next-btn")?.setAttribute("aria-label", I18N.nextAria);

    const tzLabel = document.getElementById("tz-label-badge");
    if (tzLabel) tzLabel.textContent = I18N.timezoneLabel;

    const viewsMeta = document.querySelector(".meta-views");
    if (viewsMeta) viewsMeta.title = I18N.viewsTitle;

    document.querySelectorAll(".section-dot").forEach((dot, i) => {
      if (I18N.dots[i]) dot.setAttribute("aria-label", I18N.dots[i]);
    });
  }

  function initProfile() {
    applyStaticI18n();

    const usernameEl = document.getElementById("profile-username");
    if (usernameEl) usernameEl.textContent = cfg.username || "Matisio";

    const subtitleEl = document.getElementById("profile-subtitle");
    if (subtitleEl) subtitleEl.textContent = I18N.subtitle;

    const avatarEl = document.getElementById("profile-avatar");
    if (avatarEl) {
      avatarEl.addEventListener("error", () => {
        if (!avatarEl.src.includes("cdn.discordapp.com/embed/avatars/")) {
          avatarEl.src = "https://cdn.discordapp.com/embed/avatars/0.png";
        }
      });
      if (cfg.avatarUrl) avatarEl.src = cfg.avatarUrl;
    }

    const locEl = document.getElementById("meta-location-text");
    if (locEl) locEl.textContent = cfg.location || "Poland";

    initRealViewCounter();

    // Odznaki z tłumaczonymi podpowiedziami
    const badgesPill = document.getElementById("badges-pill");
    if (badgesPill) {
      const badges = Array.isArray(cfg.badges) ? cfg.badges : [];
      if (!badges.length) {
        badgesPill.classList.add("hidden");
      } else {
        badgesPill.innerHTML = badges
          .map((b) => {
            const label = (b.key && I18N.badges[b.key]) || b.label || "";
            return `
            <span class="badge-item" tabindex="0">
              ${BADGE_SVGS[b.icon] || BADGE_SVGS.star}
              <span class="badge-tooltip">${escapeHtml(label)}</span>
            </span>`;
          })
          .join("");
      }
    }

    // Linki społecznościowe + Discord bez linku (wyświetla nick i kopiuje po kliknięciu)
    const socialsRow = document.getElementById("socials-row");
    if (socialsRow) {
      const socials = Array.isArray(cfg.socials) ? cfg.socials : [];
      socialsRow.innerHTML = socials
        .map((s) => {
          const svg = SOCIAL_SVGS[s.icon] || SOCIAL_SVGS.email;
          if (s.copyValue) {
            const tip = I18N.discordCopyTooltip(s.copyValue);
            return `
              <button
                type="button"
                class="social-icon-link social-copy-btn"
                data-copy="${escapeAttr(s.copyValue)}"
                aria-label="${escapeAttr(tip)}"
              >
                ${svg}
                <span class="social-tooltip">${escapeHtml(tip)}</span>
              </button>`;
          }
          const tip = s.tooltip || s.name || s.icon;
          return `
            <a
              class="social-icon-link"
              href="${escapeAttr(s.url || "#")}"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="${escapeAttr(tip)}"
            >
              ${svg}
              <span class="social-tooltip">${escapeHtml(tip)}</span>
            </a>`;
        })
        .join("");

      socialsRow.querySelectorAll(".social-copy-btn").forEach((btn) => {
        let copyTimer = null;
        btn.addEventListener("click", () => {
          const val = btn.dataset.copy || "matisio";
          copyText(val);
          const tipEl = btn.querySelector(".social-tooltip");
          if (tipEl) tipEl.textContent = I18N.discordCopied(val);
          btn.classList.add("is-copied");
          clearTimeout(copyTimer);
          copyTimer = setTimeout(() => {
            btn.classList.remove("is-copied");
            if (tipEl) tipEl.textContent = I18N.discordCopyTooltip(val);
          }, 1800);
        });
      });
    }

    // Sekcja 3: Karta końcowa z nickiem Discord do skopiowania (bez linku)
    const dcHandle = cfg.discord?.usernameHandle || "matisio";
    const endTitle = document.getElementById("end-title");
    const endPrefix = document.getElementById("end-desc-prefix");
    const endBtn = document.getElementById("end-highlight-btn");
    if (endTitle) endTitle.textContent = I18N.endTitle;
    if (endPrefix) endPrefix.textContent = I18N.endDesc;
    if (endBtn) {
      endBtn.textContent = I18N.endDiscordBtn(dcHandle);
      let endTimer = null;
      endBtn.addEventListener("click", () => {
        copyText(dcHandle);
        endBtn.textContent = I18N.endDiscordCopied(dcHandle);
        clearTimeout(endTimer);
        endTimer = setTimeout(() => {
          endBtn.textContent = I18N.endDiscordBtn(dcHandle);
        }, 1800);
      });
    }
  }

  // ============================================================
  // 2. Animowany tytuł karty (typewriter wyłącznie dla "Matisio") + Favicon z Discorda
  // ============================================================
  function startMatisioTitleAnimation() {
    const target = cfg.username || "Matisio";
    let len = target.length;
    let deleting = true;
    let pauseTicks = 4;

    document.title = target;

    setInterval(() => {
      if (pauseTicks > 0) {
        pauseTicks--;
        return;
      }
      if (!deleting) {
        len++;
        if (len >= target.length) {
          len = target.length;
          deleting = true;
          pauseTicks = 5;
        }
      } else {
        len--;
        if (len <= 1) {
          len = 1;
          deleting = false;
          pauseTicks = 1;
        }
      }
      document.title = target.slice(0, len);
    }, 300);
  }

  function updateDiscordFavicon(imageUrl) {
    const fav = document.getElementById("page-favicon");
    if (!fav || !imageUrl) return;

    const pngUrl = imageUrl.replace(/\.webp(\?|$)/i, ".png$1");
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = 64;
        canvas.height = 64;
        const ctx = canvas.getContext("2d");
        ctx.beginPath();
        ctx.arc(32, 32, 32, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();
        ctx.drawImage(img, 0, 0, 64, 64);
        fav.href = canvas.toDataURL("image/png");
      } catch {
        fav.href = pngUrl;
      }
    };
    img.onerror = () => {
      fav.href = pngUrl;
    };
    img.src = pngUrl;
  }

  // ============================================================
  // 3. Oryginalne tło: Interaktywna sieć konstelacji (canvas)
  // ============================================================
  function initConstellationBackground() {
    const canvas = document.getElementById("bg-constellation-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let w = 0;
    let h = 0;
    let dpr = 1;
    let nodes = [];
    const pointer = { x: -9999, y: -9999 };

    window.addEventListener("mousemove", (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    });
    document.addEventListener("mouseleave", () => {
      pointer.x = -9999;
      pointer.y = -9999;
    });

    function buildNodes() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth || window.innerWidth;
      h = canvas.clientHeight || window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(95, Math.max(48, Math.floor((w * h) / 17000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.38,
        vy: (Math.random() - 0.5) * 0.38,
        r: 1.1 + Math.random() * 1.8,
        depth: 0.4 + Math.random() * 0.8,
        tint: Math.random() > 0.35 ? "255,255,255" : "56,189,248",
      }));
    }

    buildNodes();
    window.addEventListener("resize", buildNodes);

    function step() {
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx * n.depth;
        n.y += n.vy * n.depth;

        if (n.x < -20) n.x = w + 20;
        if (n.x > w + 20) n.x = -20;
        if (n.y < -20) n.y = h + 20;
        if (n.y > h + 20) n.y = -20;

        const dxp = pointer.x - n.x;
        const dyp = pointer.y - n.y;
        const distP = Math.hypot(dxp, dyp);
        const nearBoost = distP < 180 ? (1 - distP / 180) * 0.55 : 0;

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + nearBoost * 1.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${n.tint}, ${(0.25 + nearBoost).toFixed(2)})`;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const d = Math.hypot(dx, dy);
          if (d < 135) {
            const alpha = (1 - d / 135) * 0.14;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(148, 197, 255, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        if (distP < 175) {
          const pAlpha = (1 - distP / 175) * 0.28;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = `rgba(56, 189, 248, ${pAlpha.toFixed(3)})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }
      }

      requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  // ============================================================
  // 4. Cyber-kursor + /21 3D tilt i ruch avatara oraz ikonek
  // ============================================================
  function initCursorAndParallax() {
    const cursorEl = document.getElementById("custom-cursor");
    const pointerEl = cursorEl?.querySelector(".cursor-pointer");
    const auraEl = cursorEl?.querySelector(".cursor-aura");
    const bgLayer = document.getElementById("bg-layer");
    const heroTilt = document.getElementById("hero-tilt");
    const avatarWrap = document.getElementById("avatar-parallax");
    const heroInfo = document.getElementById("hero-info-parallax");

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ptrX = mouseX;
    let ptrY = mouseY;
    let auraX = mouseX;
    let auraY = mouseY;
    let pointerActive = false;

    const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
    if (isTouch) return;

    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!pointerActive && cursorEl && !isTouch) {
        pointerActive = true;
        cursorEl.classList.add("visible");
      }

      const interactive = e.target.closest("a, button, input, [role='slider'], .hero-avatar-wrap, .badge-item");
      if (cursorEl) {
        cursorEl.classList.toggle("is-hovering", Boolean(interactive));
      }
    });

    window.addEventListener("mousedown", () => cursorEl?.classList.add("is-pressed"));
    window.addEventListener("mouseup", () => cursorEl?.classList.remove("is-pressed"));
    document.addEventListener("mouseleave", () => {
      pointerActive = false;
      cursorEl?.classList.remove("visible");
    });

    document.querySelectorAll("[data-tilt-subtle]").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(1100px) rotateX(${(-ny * 3.5).toFixed(2)}deg) rotateY(${(nx * 3.5).toFixed(2)}deg)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(1100px) rotateX(0deg) rotateY(0deg)";
      });
    });

    let tiltRotX = 0;
    let tiltRotY = 0;
    let avatarTx = 0;
    let avatarTy = 0;
    let infoTx = 0;
    let infoTy = 0;
    const iconState = new WeakMap();

    function animate() {
      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      const normX = (mouseX / vw - 0.5) * 2;
      const normY = (mouseY / vh - 0.5) * 2;

      if (!isTouch && pointerEl && auraEl) {
        ptrX += (mouseX - ptrX) * 0.72;
        ptrY += (mouseY - ptrY) * 0.72;
        auraX += (mouseX - auraX) * 0.16;
        auraY += (mouseY - auraY) * 0.16;

        pointerEl.style.left = `${ptrX}px`;
        pointerEl.style.top = `${ptrY}px`;
        auraEl.style.left = `${auraX}px`;
        auraEl.style.top = `${auraY}px`;
      }

      if (bgLayer) {
        bgLayer.style.transform = `translate3d(${(-normX * 14).toFixed(2)}px, ${(-normY * 10).toFixed(2)}px, 0)`;
      }

      if (heroTilt) {
        const targetRotY = normX * 13.5;
        const targetRotX = -normY * 11.5;
        tiltRotX += (targetRotX - tiltRotX) * 0.1;
        tiltRotY += (targetRotY - tiltRotY) * 0.1;
        heroTilt.style.transform = `perspective(1000px) rotateX(${tiltRotX.toFixed(2)}deg) rotateY(${tiltRotY.toFixed(2)}deg)`;
      }

      if (avatarWrap) {
        const rect = avatarWrap.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const distX = mouseX - cx;
        const distY = mouseY - cy;
        const dist = Math.hypot(distX, distY);

        let targetX = normX * 18;
        let targetY = normY * 15;
        if (dist < 260) {
          const pull = (1 - dist / 260) * 0.24;
          targetX += distX * pull;
          targetY += distY * pull;
        }
        avatarTx += (targetX - avatarTx) * 0.12;
        avatarTy += (targetY - avatarTy) * 0.12;
        avatarWrap.style.transform = `translate3d(${avatarTx.toFixed(2)}px, ${avatarTy.toFixed(2)}px, 44px)`;
      }

      if (heroInfo) {
        const targetInfoX = normX * 10;
        const targetInfoY = normY * 8;
        infoTx += (targetInfoX - infoTx) * 0.11;
        infoTy += (targetInfoY - infoTy) * 0.11;
        heroInfo.style.transform = `translate3d(${infoTx.toFixed(2)}px, ${infoTy.toFixed(2)}px, 28px)`;
      }

      const icons = document.querySelectorAll(".social-icon-link");
      icons.forEach((icon, index) => {
        let st = iconState.get(icon);
        if (!st) {
          st = { x: 0, y: 0, s: 1 };
          iconState.set(icon, st);
        }
        const rect = icon.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const distX = mouseX - cx;
        const distY = mouseY - cy;
        const dist = Math.hypot(distX, distY);

        const depthFactor = 9 + (index % 3) * 3;
        let targetX = normX * depthFactor;
        let targetY = normY * depthFactor;
        let targetScale = 1;

        if (dist < 140) {
          const strength = 1 - dist / 140;
          targetX += distX * strength * 0.36;
          targetY += distY * strength * 0.36;
          targetScale = 1 + strength * 0.22;
        }

        st.x += (targetX - st.x) * 0.16;
        st.y += (targetY - st.y) * 0.16;
        st.s += (targetScale - st.s) * 0.16;

        icon.style.transform = `translate3d(${st.x.toFixed(2)}px, ${st.y.toFixed(2)}px, 34px) scale(${st.s.toFixed(3)})`;
      });

      requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
  }

  // ============================================================
  // 5. Płynny scroll między sekcjami
  // ============================================================
  function initSectionNavigation() {
    const container = document.getElementById("scroll-container");
    const dots = Array.from(document.querySelectorAll(".section-dot"));
    const sections = dots.map((d) => document.getElementById(d.dataset.target)).filter(Boolean);
    if (!container || !sections.length) return;

    let currentSection = 0;
    let isAnimating = false;
    let animFrame = null;

    function updateDots(idx) {
      dots.forEach((d, i) => d.classList.toggle("active", i === idx));
    }

    function smoothScrollTo(targetY, duration = 620) {
      if (animFrame) cancelAnimationFrame(animFrame);
      const startY = container.scrollTop;
      const diff = targetY - startY;
      if (Math.abs(diff) < 2) {
        isAnimating = false;
        return;
      }

      isAnimating = true;
      const startTime = performance.now();

      function easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      }

      function tick(now) {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        container.scrollTop = startY + diff * easeInOutCubic(progress);
        if (progress < 1) {
          animFrame = requestAnimationFrame(tick);
        } else {
          isAnimating = false;
        }
      }

      animFrame = requestAnimationFrame(tick);
    }

    function goToSection(idx) {
      const clamped = Math.max(0, Math.min(sections.length - 1, idx));
      currentSection = clamped;
      updateDots(clamped);
      smoothScrollTo(sections[clamped].offsetTop);
    }

    dots.forEach((dot, idx) => {
      dot.addEventListener("click", () => goToSection(idx));
    });

    const scrollBtn = document.getElementById("scroll-down-btn");
    scrollBtn?.addEventListener("click", () => goToSection(1));

    let wheelLockUntil = 0;
    container.addEventListener(
      "wheel",
      (e) => {
        if (Math.abs(e.deltaY) < 8) return;
        e.preventDefault();
        const now = performance.now();
        if (isAnimating || now < wheelLockUntil) return;
        wheelLockUntil = now + 450;
        goToSection(currentSection + (e.deltaY > 0 ? 1 : -1));
      },
      { passive: false }
    );

    window.addEventListener("keydown", (e) => {
      if (document.activeElement?.tagName === "INPUT") return;
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        goToSection(currentSection + 1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        goToSection(currentSection - 1);
      }
    });

    // Obsługa dotyku: naturalne przewijanie na telefonie, gdy sekcja jest wyższa niż ekran
    let touchStartY = 0;
    container.addEventListener(
      "touchstart",
      (e) => {
        touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );
    container.addEventListener(
      "touchend",
      (e) => {
        const dy = touchStartY - e.changedTouches[0].clientY;
        const sec = sections[currentSection];
        if (!sec || Math.abs(dy) < 55) return;
        const secBottom = sec.offsetTop + sec.offsetHeight;
        const viewBottom = container.scrollTop + container.clientHeight;
        if (dy > 0 && viewBottom >= secBottom - 16) {
          goToSection(currentSection + 1);
        } else if (dy < 0 && container.scrollTop <= sec.offsetTop + 16) {
          goToSection(currentSection - 1);
        }
      },
      { passive: true }
    );

    container.addEventListener("scroll", () => {
      if (isAnimating) return;
      const mid = container.scrollTop + container.clientHeight * 0.45;
      let nearest = 0;
      sections.forEach((sec, i) => {
        if (mid >= sec.offsetTop) nearest = i;
      });
      if (nearest !== currentSection) {
        currentSection = nearest;
        updateDots(nearest);
      }
    });
  }

  // ============================================================
  // 6. Zegar / Strefa czasowa (PL / EN)
  // ============================================================
  function initTimezoneWidget() {
    const tzCfg = cfg.timezone || { iana: "Europe/Warsaw", shortLabel: "CET" };
    const hourHand = document.getElementById("clock-hour");
    const minHand = document.getElementById("clock-minute");
    const secHand = document.getElementById("clock-second");
    const timeEl = document.getElementById("tz-time");
    const dateEl = document.getElementById("tz-date");
    const offsetEl = document.getElementById("tz-offset");

    function updateClock() {
      const now = new Date();
      let targetDate = now;
      try {
        const localStr = now.toLocaleString("en-US", { timeZone: tzCfg.iana });
        targetDate = new Date(localStr);
      } catch {
        targetDate = now;
      }

      const h = targetDate.getHours();
      const m = targetDate.getMinutes();
      const s = targetDate.getSeconds();

      if (hourHand) hourHand.style.transform = `rotate(${((h % 12) + m / 60) * 30}deg)`;
      if (minHand) minHand.style.transform = `rotate(${(m + s / 60) * 6}deg)`;
      if (secHand) secHand.style.transform = `rotate(${s * 6}deg)`;

      if (timeEl) {
        timeEl.textContent = now.toLocaleTimeString(I18N.dateLocale, {
          timeZone: tzCfg.iana,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        });
      }

      if (dateEl) {
        const dateStr = now.toLocaleDateString(I18N.dateLocale, {
          timeZone: tzCfg.iana,
          weekday: "short",
          month: "short",
          day: "numeric",
        });
        dateEl.textContent = `${dateStr} · ${tzCfg.shortLabel || ""}`.trim();
      }

      if (offsetEl) {
        const viewerTime = now.toLocaleTimeString(I18N.dateLocale, {
          hour: "2-digit",
          minute: "2-digit",
        });
        const diffHours = Math.round((targetDate.getTime() - now.getTime()) / 3600000);
        const diffStr = diffHours === 0 ? I18N.sameTime : `${diffHours > 0 ? "+" : ""}${diffHours}h`;
        offsetEl.textContent = `${I18N.yourTime}: ${viewerTime} (${diffStr})`;
      }
    }

    updateClock();
    setInterval(updateClock, 1000);
  }

  // ============================================================
  // 7. Odtwarzacz YouTube (/i2w) — losowanie z playlisty + pętla po całości
  // ============================================================
  function parseLrc(lrcText) {
    if (!lrcText || typeof lrcText !== "string") return [];
    const lines = [];
    const regex = /\[(\d{1,2}):(\d{2})(?:\.(\d{1,3}))?\]\s*(.*)/;
    lrcText.split(/\r?\n/).forEach((raw) => {
      const m = raw.match(regex);
      if (!m) return;
      const min = Number(m[1]);
      const sec = Number(m[2]);
      const ms = m[3] ? Number(m[3].padEnd(3, "0")) / 1000 : 0;
      const text = m[4].trim();
      if (text) lines.push({ time: min * 60 + sec + ms, text });
    });
    return lines.sort((a, b) => a.time - b.time);
  }

  function formatDuration(sec) {
    if (!Number.isFinite(sec) || sec <= 0) return "0:00";
    const total = Math.floor(sec);
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  function shuffleIndices(length, avoidFirstIdx = -1) {
    const arr = Array.from({ length }, (_, i) => i);
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    if (length > 1 && arr[0] === avoidFirstIdx) {
      const swapWith = 1 + Math.floor(Math.random() * (length - 1));
      [arr[0], arr[swapWith]] = [arr[swapWith], arr[0]];
    }
    return arr;
  }

  function initYouTubeMusicPlayer() {
    const musicCfg = cfg.music || {};
    const tracks = Array.isArray(musicCfg.tracks) && musicCfg.tracks.length
      ? [...musicCfg.tracks]
      : [{ youtubeId: "Kdm1P27dVBQ", playlistId: "PLcWOVmaVqKh4", title: I18N.loadingTrack, artist: "YouTube", lrc: "" }];

    let configPlaylistId = tracks[0]?.playlistId || "";
    if (!configPlaylistId && musicCfg.playlistUrl) {
      try {
        const u = new URL(musicCfg.playlistUrl);
        configPlaylistId = u.searchParams.get("list") || "";
      } catch {
        // ignore
      }
    }

    let ytPlayer = null;
    let ytReady = false;
    let pendingEnterPlay = false;
    let isMuted = false;
    let volume = Number.isFinite(musicCfg.defaultVolume) ? musicCfg.defaultVolume : 45;
    let activeLyrics = [];
    let currentLyricIdx = -1;
    let lastVideoIdLoaded = "";
    let playlistActive = Boolean(configPlaylistId);

    // Stan losowej kolejki (każdy utwór raz na cykl, po zakończeniu cyklu ponowne losowanie = loop)
    let shuffleQueue = [];
    let queueCursor = 0;
    let startedRandomFirst = false;

    const titleEl = document.getElementById("music-title");
    const artistEl = document.getElementById("music-artist");
    const coverImg = document.getElementById("music-cover-img");
    const fallbackIcon = document.getElementById("music-fallback-icon");
    const curTimeEl = document.getElementById("music-current-time");
    const durTimeEl = document.getElementById("music-duration");
    const progressBar = document.getElementById("music-progress-bar");
    const progressFill = document.getElementById("music-progress-fill");
    const playBtn = document.getElementById("music-play-btn");
    const prevBtn = document.getElementById("music-prev-btn");
    const nextBtn = document.getElementById("music-next-btn");
    const playSvg = document.getElementById("play-svg");
    const pauseSvg = document.getElementById("pause-svg");
    const lyricsList = document.getElementById("lyrics-list");
    const lyricsViewport = document.getElementById("lyrics-viewport");
    const muteBtn = document.getElementById("mute-toggle-btn");
    const volSlider = document.getElementById("global-volume-slider");
    const volOnSvg = document.getElementById("vol-icon-on");
    const volOffSvg = document.getElementById("vol-icon-off");

    if (volSlider) volSlider.value = String(volume);

    function renderLyrics(lines) {
      activeLyrics = lines;
      currentLyricIdx = -1;
      if (!lyricsList) return;
      if (!lines.length) {
        lyricsList.innerHTML = `<p class="lyrics-line" data-offset="0">${escapeHtml(I18N.playingFromYt)}</p>`;
        lyricsList.style.transform = "translateY(48px)";
        return;
      }
      lyricsList.innerHTML = lines
        .map((l, idx) => `<p class="lyrics-line" data-idx="${idx}" data-offset="${idx}">${escapeHtml(l.text)}</p>`)
        .join("");
      updateLyricHighlight(0);
    }

    function updateLyricHighlight(timeSec) {
      if (!lyricsList || !activeLyrics.length) return;
      let idx = 0;
      for (let i = 0; i < activeLyrics.length; i++) {
        if (timeSec >= activeLyrics[i].time) idx = i;
        else break;
      }
      if (idx === currentLyricIdx) return;
      currentLyricIdx = idx;

      const children = Array.from(lyricsList.children);
      children.forEach((p, i) => {
        const offset = i - idx;
        p.setAttribute("data-offset", String(offset));
        if (Math.abs(offset) > 2) p.setAttribute("data-far", "true");
        else p.removeAttribute("data-far");
      });

      const activeNode = children[idx];
      if (activeNode && lyricsViewport) {
        const centerOffset = lyricsViewport.clientHeight * 0.36 - activeNode.offsetTop;
        lyricsList.style.transform = `translateY(${centerOffset}px)`;
      }
    }

    async function fetchSyncedLyricsForTitle(queryTitle) {
      if (!musicCfg.autoSearchLyrics || !queryTitle) return;
      try {
        const cleanQuery = queryTitle.replace(/\(.*?\)|\[.*?\]|official|video|audio|lyrics|hd|4k/gi, "").trim();
        if (!cleanQuery) return;
        const res = await fetch(`https://lrclib.net/api/search?q=${encodeURIComponent(cleanQuery)}`);
        if (!res.ok) return;
        const results = await res.json();
        const match = Array.isArray(results) && results.find((r) => r.syncedLyrics);
        if (match?.syncedLyrics) {
          const parsed = parseLrc(match.syncedLyrics);
          if (parsed.length) renderLyrics(parsed);
        }
      } catch {
        // Ignoruj błędy sieci
      }
    }

    function setCoverByVideoId(vid) {
      if (!coverImg || !fallbackIcon || !vid) return;
      const thumbUrl = `https://i.ytimg.com/vi/${vid}/hqdefault.jpg`;
      coverImg.onload = () => {
        if (coverImg.naturalWidth <= 120) {
          coverImg.classList.add("hidden");
          fallbackIcon.classList.remove("hidden");
        } else {
          coverImg.classList.remove("hidden");
          fallbackIcon.classList.add("hidden");
        }
      };
      coverImg.onerror = () => {
        coverImg.classList.add("hidden");
        fallbackIcon.classList.remove("hidden");
      };
      coverImg.src = thumbUrl;
    }

    async function prefetchOembedMeta(vid) {
      if (!vid) return;
      try {
        const res = await fetch(
          `https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${vid}`)}&format=json`
        );
        if (!res.ok) return;
        const meta = await res.json();
        if (meta?.title && titleEl) titleEl.textContent = meta.title;
        if (meta?.author_name && artistEl) artistEl.textContent = meta.author_name;
        if (meta?.title && !activeLyrics.length) {
          fetchSyncedLyricsForTitle(meta.title);
        }
      } catch {
        // ignore
      }
    }

    function updateTrackUI(track) {
      if (titleEl) titleEl.textContent = track.title || I18N.loadingTrack;
      if (artistEl) artistEl.textContent = track.artist || "YouTube";
      if (track.youtubeId) {
        lastVideoIdLoaded = track.youtubeId;
        setCoverByVideoId(track.youtubeId);
        prefetchOembedMeta(track.youtubeId);
      }

      const parsed = parseLrc(track.lrc);
      renderLyrics(parsed);
      if (!parsed.length && track.title && track.title !== I18N.loadingTrack) {
        fetchSyncedLyricsForTitle(track.title);
      }
    }

    function setPlayButtonState(isPlaying) {
      if (!playSvg || !pauseSvg) return;
      playSvg.classList.toggle("hidden", isPlaying);
      pauseSvg.classList.toggle("hidden", !isPlaying);
    }

    function setMuteState(muted) {
      isMuted = muted;
      volOnSvg?.classList.toggle("hidden", muted);
      volOffSvg?.classList.toggle("hidden", !muted);
      if (ytPlayer && ytReady) {
        if (muted) ytPlayer.mute();
        else {
          ytPlayer.unMute();
          ytPlayer.setVolume(volume);
        }
      }
    }

    function syncActiveVideoFromPlayer() {
      const data = ytPlayer?.getVideoData?.();
      if (!data) return;
      if (data.video_id && data.video_id !== lastVideoIdLoaded) {
        lastVideoIdLoaded = data.video_id;
        setCoverByVideoId(data.video_id);
        renderLyrics([]);
        if (data.title) fetchSyncedLyricsForTitle(data.title);
      }
      if (data.title && titleEl) titleEl.textContent = data.title;
      if (data.author && artistEl) artistEl.textContent = data.author;
    }

    function ensureShuffleQueue() {
      const list = ytPlayer?.getPlaylist?.();
      const total = Array.isArray(list) && list.length > 1 ? list.length : tracks.length;
      if (total <= 1) return 1;
      if (shuffleQueue.length !== total) {
        shuffleQueue = shuffleIndices(total);
        queueCursor = 0;
      }
      return total;
    }

    function playFromQueue(stepDir = 1) {
      if (!ytPlayer || !ytReady) return;
      const list = ytPlayer.getPlaylist?.();
      const hasYtPlaylist = Array.isArray(list) && list.length > 1;
      const total = hasYtPlaylist ? list.length : tracks.length;

      if (total <= 1) {
        ytPlayer.seekTo(0, true);
        ytPlayer.playVideo();
        return;
      }

      if (shuffleQueue.length !== total) {
        shuffleQueue = shuffleIndices(total);
        queueCursor = 0;
      } else {
        queueCursor += stepDir;
        if (queueCursor >= shuffleQueue.length) {
          // Cała playlista została przesłuchana — losujemy nową kolejkę i zapętlamy!
          const lastIdx = shuffleQueue[shuffleQueue.length - 1];
          shuffleQueue = shuffleIndices(total, lastIdx);
          queueCursor = 0;
        } else if (queueCursor < 0) {
          queueCursor = shuffleQueue.length - 1;
        }
      }

      const targetIdx = shuffleQueue[queueCursor];
      if (hasYtPlaylist) {
        ytPlayer.playVideoAt(targetIdx);
      } else {
        const nextTrack = tracks[targetIdx];
        updateTrackUI(nextTrack);
        ytPlayer.loadVideoById(nextTrack.youtubeId);
      }
    }

    window.onYouTubeIframeAPIReady = () => {
      const initial = tracks[0];
      const playerVars = {
        autoplay: 0,
        controls: 0,
        disablekb: 1,
        fs: 0,
        modestbranding: 1,
        rel: 0,
        playsinline: 1,
        enablejsapi: 1,
      };
      if (configPlaylistId) {
        playerVars.listType = "playlist";
        playerVars.list = configPlaylistId;
      }
      if (window.location.protocol.startsWith("http")) {
        playerVars.origin = window.location.origin;
      }

      ytPlayer = new window.YT.Player("yt-player", {
        height: "180",
        width: "320",
        videoId: initial.youtubeId,
        playerVars,
        events: {
          onReady: () => {
            ytReady = true;
            ytPlayer.setVolume(volume);
            if (isMuted) ytPlayer.mute();

            const total = ensureShuffleQueue();
            if (pendingEnterPlay) {
              ytPlayer.unMute();
              ytPlayer.setVolume(volume);
              if (total > 1 && musicCfg.shufflePlaylist && !startedRandomFirst) {
                startedRandomFirst = true;
                playFromQueue(0);
              } else {
                ytPlayer.playVideo();
              }
            }
          },
          onStateChange: (e) => {
            const YTState = window.YT?.PlayerState;
            if (!YTState) return;
            const playing = e.data === YTState.PLAYING;
            setPlayButtonState(playing);

            if (playing || e.data === YTState.CUED) {
              syncActiveVideoFromPlayer();
            }

            if (e.data === YTState.ENDED) {
              playFromQueue(1);
            }
          },
          onError: (e) => {
            if (playlistActive && initial.youtubeId) {
              playlistActive = false;
              ytPlayer.loadVideoById(initial.youtubeId);
              return;
            }
            if (artistEl) {
              artistEl.textContent = `YouTube embed error (${e?.data ?? "?"})`;
            }
          },
        },
      });
    };

    const ytScript = document.createElement("script");
    ytScript.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(ytScript);

    updateTrackUI(tracks[0]);

    setInterval(() => {
      if (!ytPlayer || !ytReady || typeof ytPlayer.getCurrentTime !== "function") return;
      const cur = ytPlayer.getCurrentTime() || 0;
      const dur = ytPlayer.getDuration() || 0;

      if (curTimeEl) curTimeEl.textContent = formatDuration(cur);
      if (durTimeEl) durTimeEl.textContent = dur > 0 ? formatDuration(dur) : "0:00";
      if (progressFill) {
        const pct = dur > 0 ? Math.min(100, (cur / dur) * 100) : 0;
        progressFill.style.width = `${pct.toFixed(2)}%`;
        progressBar?.setAttribute("aria-valuenow", String(Math.round(pct)));
      }

      if (activeLyrics.length) {
        updateLyricHighlight(cur);
      }
    }, 250);

    playBtn?.addEventListener("click", () => {
      if (!ytPlayer || !ytReady) return;
      const state = ytPlayer.getPlayerState?.();
      if (state === window.YT?.PlayerState?.PLAYING) {
        ytPlayer.pauseVideo();
      } else {
        if (!isMuted) ytPlayer.unMute();
        ytPlayer.playVideo();
      }
    });

    prevBtn?.addEventListener("click", () => playFromQueue(-1));
    nextBtn?.addEventListener("click", () => playFromQueue(1));

    progressBar?.addEventListener("click", (e) => {
      if (!ytPlayer || !ytReady) return;
      const dur = ytPlayer.getDuration?.() || 0;
      if (dur <= 0) return;
      const rect = progressBar.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      ytPlayer.seekTo(ratio * dur, true);
    });

    muteBtn?.addEventListener("click", () => setMuteState(!isMuted));

    volSlider?.addEventListener("input", (e) => {
      volume = Number(e.target.value);
      if (volume === 0) {
        setMuteState(true);
      } else {
        setMuteState(false);
        if (ytPlayer && ytReady) ytPlayer.setVolume(volume);
      }
    });

    const enterOverlay = document.getElementById("enter-overlay");
    function dismissOverlayAndPlay() {
      if (!enterOverlay || enterOverlay.classList.contains("dismissed")) return;
      enterOverlay.classList.add("dismissed");
      pendingEnterPlay = true;
      if (ytPlayer && ytReady) {
        ytPlayer.unMute();
        ytPlayer.setVolume(volume);
        const total = ensureShuffleQueue();
        if (total > 1 && musicCfg.shufflePlaylist && !startedRandomFirst) {
          startedRandomFirst = true;
          playFromQueue(0);
        } else {
          ytPlayer.playVideo();
        }
      }
    }

    enterOverlay?.addEventListener("click", dismissOverlayAndPlay);
    enterOverlay?.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        dismissOverlayAndPlay();
      }
    });
  }

  // ============================================================
  // 8. Integracja z Discordem (ID: 361097606396641291)
  // ============================================================
  function initDiscordPresence() {
    const dcCfg = cfg.discord || {};
    const userId = String(dcCfg.userId || "361097606396641291").trim();

    const avatarImg = document.getElementById("discord-avatar");
    const heroAvatarImg = document.getElementById("profile-avatar");
    if (avatarImg) {
      avatarImg.addEventListener("error", () => {
        if (!avatarImg.src.includes("cdn.discordapp.com/embed/avatars/")) {
          avatarImg.src = "https://cdn.discordapp.com/embed/avatars/0.png";
        }
      });
    }
    const statusDot = document.getElementById("discord-status-dot");
    const usernameEl = document.getElementById("discord-username");
    const clanPill = document.getElementById("discord-clan-pill");
    const clanBadge = document.getElementById("discord-clan-badge");
    const clanTag = document.getElementById("discord-clan-tag");
    const statusLine = document.getElementById("discord-status-line");
    const activitySub = document.getElementById("discord-activity-sub");
    const activityArtWrap = document.getElementById("discord-activity-art-wrap");
    const activityArt = document.getElementById("discord-activity-art");
    const bannerFade = document.getElementById("discord-banner-fade");

    if (usernameEl) usernameEl.textContent = I18N.loadingDiscord;
    if (statusLine) statusLine.textContent = I18N.connectingDiscord;

    function buildDiscordAvatarUrl(uid, hash) {
      if (!hash) {
        const defaultIdx = Number(BigInt(uid) >> 22n) % 6;
        return `https://cdn.discordapp.com/embed/avatars/${defaultIdx}.png`;
      }
      const ext = hash.startsWith("a_") ? "gif" : "webp";
      return `https://cdn.discordapp.com/avatars/${uid}/${hash}.${ext}?size=512`;
    }

    function applyStatusDot(status) {
      if (!statusDot) return;
      statusDot.classList.remove("status-online", "status-idle", "status-dnd", "status-offline");
      const map = {
        online: ["status-online", "Online"],
        idle: ["status-idle", "Idle"],
        dnd: ["status-dnd", "Do Not Disturb"],
        offline: ["status-offline", "Offline"],
      };
      const [cls, label] = map[status] || map.offline;
      statusDot.classList.add(cls);
      statusDot.title = label;
    }

    function applyClanBadge(clanObj) {
      if (!clanPill || !clanTag) return;
      const tag = clanObj?.tag;
      if (!tag) {
        clanPill.classList.add("hidden");
        return;
      }
      clanTag.textContent = tag;
      if (clanBadge && clanObj.identity_guild_id && clanObj.badge) {
        clanBadge.src = `https://cdn.discordapp.com/clan-badges/${clanObj.identity_guild_id}/${clanObj.badge}.png?size=64`;
        clanBadge.classList.remove("hidden");
      } else if (clanBadge) {
        clanBadge.classList.add("hidden");
      }
      clanPill.classList.remove("hidden");
    }

    function renderLanyardData(data) {
      const user = data.discord_user || {};
      const avatarUrl = buildDiscordAvatarUrl(user.id || userId, user.avatar);
      if (avatarImg) avatarImg.src = avatarUrl;
      if (heroAvatarImg && !cfg.avatarUrl) heroAvatarImg.src = avatarUrl;
      updateDiscordFavicon(avatarUrl);

      if (usernameEl) {
        usernameEl.textContent = user.global_name || user.username || dcCfg.fallbackName || userId;
      }

      applyClanBadge(user.primary_guild || user.clan);
      applyStatusDot(data.discord_status || "offline");

      const activities = Array.isArray(data.activities) ? data.activities : [];
      const custom = activities.find((a) => a.type === 4);
      const rich = activities.find((a) => a.type !== 4);

      if (data.listening_to_spotify && data.spotify) {
        if (statusLine) statusLine.textContent = `${I18N.listeningTo} ${data.spotify.song}`;
        if (activitySub) {
          activitySub.textContent = `${I18N.byArtist} ${data.spotify.artist}`;
          activitySub.classList.remove("hidden");
        }
        if (activityArt && activityArtWrap && data.spotify.album_art_url) {
          activityArt.src = data.spotify.album_art_url;
          activityArtWrap.classList.remove("hidden");
        }
      } else if (rich) {
        const prefix = rich.type === 2 ? I18N.listeningTo : rich.type === 3 ? I18N.watching : I18N.playingGame;
        if (statusLine) statusLine.textContent = `${prefix} ${rich.name}`;
        const subText = [rich.details, rich.state].filter(Boolean).join(" · ");
        if (activitySub) {
          activitySub.textContent = subText;
          activitySub.classList.toggle("hidden", !subText);
        }
        const largeImg = rich.assets?.large_image;
        if (activityArt && activityArtWrap && largeImg) {
          if (largeImg.startsWith("mp:external/")) {
            activityArt.src = `https://media.discordapp.net/${largeImg.replace("mp:", "")}`;
          } else if (rich.application_id) {
            activityArt.src = `https://cdn.discordapp.com/app-assets/${rich.application_id}/${largeImg}.png`;
          }
          activityArtWrap.classList.remove("hidden");
        } else {
          activityArtWrap?.classList.add("hidden");
        }
      } else if (custom?.state) {
        if (statusLine) statusLine.textContent = custom.state;
        activitySub?.classList.add("hidden");
        activityArtWrap?.classList.add("hidden");
      } else {
        const st = data.discord_status || "offline";
        if (statusLine) {
          statusLine.textContent = st === "offline" ? dcCfg.fallbackStatusText || "offline" : st;
        }
        activitySub?.classList.add("hidden");
        activityArtWrap?.classList.add("hidden");
      }
    }

    async function fetchFallbackProfile() {
      const endpoints = [
        `https://discordlookup.mesalytic.moe/v1/user/${userId}`,
        `https://japi.rest/discord/v1/user/${userId}`,
      ];

      for (const url of endpoints) {
        try {
          const res = await fetch(url);
          if (!res.ok) continue;
          const json = await res.json();
          const u = json.data || json;
          if (!u) continue;

          const avatarObj = u.avatar && typeof u.avatar === "object" ? u.avatar : null;
          const avatarHash = avatarObj?.id || (typeof u.avatar === "string" ? u.avatar : null);
          const avatarUrl =
            (typeof avatarObj?.link === "string" ? avatarObj.link : null) ||
            buildDiscordAvatarUrl(userId, avatarHash);
          if (avatarImg && avatarUrl) avatarImg.src = avatarUrl;
          if (heroAvatarImg && !cfg.avatarUrl && avatarUrl) heroAvatarImg.src = avatarUrl;
          if (avatarUrl) updateDiscordFavicon(avatarUrl);

          if (usernameEl) {
            usernameEl.textContent = u.global_name || u.username || dcCfg.fallbackName || userId;
          }
          const bannerObj = u.banner && typeof u.banner === "object" ? u.banner : null;
          if (bannerFade && typeof bannerObj?.link === "string") {
            bannerFade.style.backgroundImage = `url("${bannerObj.link}")`;
          }
          if (u.clan || u.primary_guild) {
            applyClanBadge(u.clan || u.primary_guild);
          }
          applyStatusDot("offline");
          if (statusLine) {
            statusLine.textContent = dcCfg.fallbackStatusText || "offline";
          }
          return true;
        } catch {
          // Próbuj kolejny endpoint
        }
      }

      if (usernameEl) usernameEl.textContent = dcCfg.fallbackName || userId;
      if (statusLine) statusLine.textContent = dcCfg.fallbackStatusText || "offline";
      applyStatusDot("offline");
      return false;
    }

    function connectLanyardWebSocket() {
      let ws;
      let heartbeatTimer = null;
      try {
        ws = new WebSocket("wss://api.lanyard.rest/socket");
      } catch {
        return;
      }

      ws.addEventListener("message", (event) => {
        try {
          const msg = JSON.parse(event.data);
          if (msg.op === 1 && msg.d?.heartbeat_interval) {
            ws.send(JSON.stringify({ op: 2, d: { subscribe_to_id: userId } }));
            clearInterval(heartbeatTimer);
            heartbeatTimer = setInterval(() => {
              if (ws.readyState === WebSocket.OPEN) {
                ws.send(JSON.stringify({ op: 3 }));
              }
            }, msg.d.heartbeat_interval);
          } else if (msg.op === 0 && (msg.t === "INIT_STATE" || msg.t === "PRESENCE_UPDATE")) {
            if (msg.d && msg.d.discord_user) renderLanyardData(msg.d);
          }
        } catch {
          // ignore
        }
      });

      ws.addEventListener("close", () => clearInterval(heartbeatTimer));
    }

    async function startDiscordSync() {
      try {
        const res = await fetch(`https://api.lanyard.rest/v1/users/${userId}`);
        if (res.ok) {
          const json = await res.json();
          if (json?.success && json.data) {
            renderLanyardData(json.data);
            connectLanyardWebSocket();
            return;
          }
        }
      } catch {
        // Fallback below
      }
      await fetchFallbackProfile();
    }

    startDiscordSync();
  }

  // ============================================================
  // Start aplikacji
  // ============================================================
  initProfile();
  startMatisioTitleAnimation();
  initConstellationBackground();
  initCursorAndParallax();
  initSectionNavigation();
  initTimezoneWidget();
  initYouTubeMusicPlayer();
  initDiscordPresence();
})();
