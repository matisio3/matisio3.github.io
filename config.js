// ============================================================
// Konfiguracja profilu (łatwa edycja wszystkich elementów)
// ============================================================

window.PROFILE_CONFIG = {
  username: "Matisio",
  location: "Poland",

  // Realistyczny licznik unikalnych odwiedzin (Abacus API)
  viewsCounter: {
    namespace: "matisio-profile-361097606396641291",
    key: "unique-visitors",
    uniquePerBrowser: true, // true = zlicza unikalne osoby (odświeżenie F5 nie nabija licznika)
  },

  // Avatar (jeśli puste "", użyje automatycznie Twojego avatara z Discorda!)
  avatarUrl: "",

  // Odznaki obok nazwy użytkownika (tłumaczone automatycznie PL/EN w app.js)
  badges: [
    { key: "it", icon: "cpu" },
    { key: "gamer", icon: "gamepad" },
    { key: "dev", icon: "code" },
    { key: "heart", icon: "heart" },
  ],

  // Linki społecznościowe (Bluesky, YouTube, Instagram, Twitch, GitHub, Mail, Discord bez linku)
  socials: [
    { name: "Bluesky", icon: "bluesky", url: "https://bsky.app/profile/matisio.pl" },
    { name: "YouTube", icon: "youtube", url: "https://www.youtube.com/@Matisio" },
    { name: "Instagram", icon: "instagram", url: "https://www.instagram.com/xmatisio/" },
    { name: "Twitch", icon: "twitch", url: "https://www.twitch.tv/sirmatisio" },
    { name: "GitHub", icon: "github", url: "https://github.com/matisio3" },
    { name: "Email", icon: "email", url: "mailto:iammatisio@gmail.com", tooltip: "iammatisio@gmail.com" },
    { name: "Discord", icon: "discord", copyValue: "matisio" },
  ],

  // Integracja z Discordem (styl guns.lol/buraktr81bz)
  discord: {
    userId: "361097606396641291",
    usernameHandle: "matisio",
    fallbackName: "Matisio",
    fallbackStatusText: "offline",
  },

  // Strefa czasowa do zegara w Sekcji 2
  timezone: {
    iana: "Europe/Warsaw",
    shortLabel: "CET",
  },

  // Muzyka z YouTube (losowa kolejność z całej playlisty + pętla po przesłuchaniu całości)
  music: {
    defaultVolume: 45,
    autoSearchLyrics: true,
    shufflePlaylist: true,
    loopPlaylist: true,
    playlistUrl: "https://www.youtube.com/watch?v=Kdm1P27dVBQ&list=PLcWOVmaVqKh4",
    tracks: [
      {
        youtubeId: "Kdm1P27dVBQ",
        playlistId: "PLcWOVmaVqKh4",
        title: "Morandi - Save Me ft. Hélène",
        artist: "MorandiVEVO",
        lrc: "",
      },
    ],
  },
};
