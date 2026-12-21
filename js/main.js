(function () {
  "use strict";
  /* ---- Edit these ---- */
  var CONFIG = {
    version: "v1.0.27",            /* fallback shown until API responds */
    repo: "https://github.com/Harshshah6/SaavnMp3-Android",
    profile: "https://github.com/Harshshah6",
    ghApiRepo: "Harshshah6/SaavnMp3-Android", /* GitHub API owner/repo */
    releasesMax: 3,                /* how many releases to show */
    email: ""                      /* optional: show an email card in Contact */
  };

  var ICON = function (id, cls) { return '<span class="ico ' + cls + '"><svg class="i"><use href="#' + id + '"/></svg></span>'; };

  /* ---- Helpers ---- */
  function setVersion(v) {
    document.querySelectorAll("[data-version]").forEach(function (n) { n.textContent = v; });
  }
  setVersion(CONFIG.version); /* set fallback immediately */

  /* Parse GitHub markdown release body → array of plain-text bullet strings.
     Strips ## headings, handles - / * bullets, skips empty lines. */
  function parseBody(body) {
    if (!body) return [];
    var lines = [];
    body.split("\n").forEach(function (raw) {
      var l = raw.trim();
      if (!l) return;                          /* skip blank */
      if (/^#{1,6}\s/.test(l)) return;        /* skip heading lines */
      l = l.replace(/^[-*•]\s*/, "").trim();  /* strip leading bullet char */
      if (l) lines.push(l);
    });
    return lines;
  }

  /* Format ISO date string → "DD MON" (e.g. "18 OCT") */
  function fmtDate(iso) {
    var d = new Date(iso);
    var months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
    return d.getDate() + " " + months[d.getMonth()];
  }

  /* Render a releases array (GitHub API objects) into #relList */
  function renderReleases(releases) {
    var list = document.getElementById("relList");
    if (!list) return;
    list.innerHTML = releases.slice(0, CONFIG.releasesMax).map(function (r, i) {
      var tag = r.tag_name || "";
      var date = r.published_at ? fmtDate(r.published_at) : "";
      var bullets = parseBody(r.body || "");
      var isLatest = i === 0;
      var liHtml = bullets.length
        ? bullets.map(function (b) { return "<li>" + b + "</li>"; }).join("")
        : "<li>No release notes provided.</li>";
      return '<details class="rel' + (isLatest ? " latest" : "") + '"' + (isLatest ? " open" : "") + '>' +
        '<summary>' +
        '<div class="rel-tag">' +
        '<span class="ver">' + tag + '</span>' +
        '<span class="date">' + date + '</span>' +
        (isLatest ? '<span class="badge">Latest</span>' : '') +
        '</div>' +
        '<svg class="i rel-chev"><use href="#i-chev"/></svg>' +
        '</summary>' +
        '<div class="rel-body"><div class="rel-body-inner"><ul>' + liHtml + '</ul></div></div>' +
        '</details>';
    }).join("");
  }

  /* ---- Fetch releases from GitHub API ---- */
  /* Hardcoded fallback shown if the network request fails */
  var FALLBACK_RELEASES = [
    {
      tag_name: "v1.0.27", published_at: "2026-12-21T00:00:00Z", body:
        "- 10-band studio DSP equalizer (32 Hz - 16 kHz) with Bass Boost, Preamp, presets, and AutoEQ .txt import.\n" +
        "- Skip Silence, Audio Loudness Normalization, and configurable track Crossfade (2s-10s).\n" +
        "- External playlist importer for Spotify, Apple Music, YouTube Music, Amazon Music, and CSV/M3U.\n" +
        "- Material 3 bottom navigation bar, playback continuity across restarts, and app launcher shortcuts.\n" +
        "- Offline Hinglish lyrics romanizer, per-track timing offset (+/-0.5s), and shareable PNG lyric cards."
    },
    {
      tag_name: "v1.0.26", published_at: "2026-12-17T00:00:00Z", body:
        "- Real-time frequency waveform seekbar, richer Now Playing gradient, and button tap animations.\n" +
        "- Moved Recently Played to Library and upgraded equalizer persistence in background playback.\n" +
        "- Fixed instant lyrics sync on toggle and downloaded collection Play All queueing."
    },
    {
      tag_name: "v1.0.25", published_at: "2026-12-07T00:00:00Z", body:
        "- Added full Android TV and Android Auto media browse + voice search support.\n" +
        "- Configurable primary/backup API servers with automatic failover."
    }
  ];

  (function fetchReleases() {
    var url = "https://api.github.com/repos/" + CONFIG.ghApiRepo + "/releases?per_page=" + CONFIG.releasesMax;
    fetch(url, { headers: { Accept: "application/vnd.github+json" } })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(r.status); })
      .then(function (releases) {
        if (!Array.isArray(releases) || releases.length === 0) { renderReleases(FALLBACK_RELEASES); return; }

        /* Update version everywhere */
        var latest = releases[0];
        var ver = latest.tag_name || CONFIG.version;
        setVersion(ver);

        /* Update download button href to the first APK asset, else /releases/latest */
        var apk = (latest.assets || []).find(function (a) {
          return a.name && a.name.endsWith(".apk");
        });
        var dlBtn = document.getElementById("dlBtn");
        if (dlBtn && apk) dlBtn.href = apk.browser_download_url;
        var heroDlBtn = document.getElementById("heroDlBtn");
        if (heroDlBtn && apk) heroDlBtn.href = apk.browser_download_url;

        /* Render full changelog */
        renderReleases(releases);
      })
      .catch(function () { renderReleases(FALLBACK_RELEASES); });
  })();

  /* ---- Screens ---- */
  var SCREENS = [
    { n: "home", t: "Home", d: "Fresh picks and your recent listening, front and center." },
    { n: "player", t: "Player", d: "Colour-adaptive artwork, synced lyrics and swipe to skip." },
    { n: "search", t: "Search", d: "Instant results with history chips and category filters." },
    { n: "album", t: "Album", d: "Browse full albums and play any track in one tap." },
    { n: "artist", t: "Artist", d: "Rich artist pages with their top songs and albums." },
    { n: "music_queue", t: "Queue", d: "Drag to reorder what plays next, or remove tracks." },
    { n: "widgets", t: "Widgets", d: "Control playback from your home screen." },
    { n: "settings", t: "Settings", d: "Download format, background playback and more." },
    { n: "about", t: "About", d: "Version info, credits and project links." }
  ];
  var RAW = "https://raw.githubusercontent.com/Harshshah6/SaavnMp3-Android/master/";
  function sources(n) {
    return [
      "screenshots/" + n + ".png",
      RAW + "fastlane/metadata/android/en-US/images/phoneScreenshots/" + n + ".png",
      RAW + "fastlane%5Cmetadata%5Candroid%5Cen-US%5Cimages%5CphoneScreenshots%5C" + n + ".png"
    ];
  }
  function phone(s, withCaption, cls) {
    var fig = document.createElement("figure");
    fig.className = "phone" + (cls ? " " + cls : "");
    fig.innerHTML =
      '<div class="frame"><div class="screen">' +
      '<div class="sk" aria-hidden="true"><span class="tag">' + s.t + '</span><div class="cover"><svg class="i"><use href="#i-note"/></svg></div>' +
      '<div class="ln w1"></div><div class="ln w2"></div><div class="ln w3"></div><div class="bar"></div></div>' +
      '</div></div>' + (withCaption ? '<figcaption><b>' + s.t + '</b><span>' + s.d + '</span></figcaption>' : '');
    var img = new Image();
    var list = sources(s.n), i = 0;
    img.alt = s.t + " screen of the Melotune app";
    img.decoding = "async";
    img.onerror = function () { i++; if (i < list.length) { img.src = list[i]; } else { img.remove(); } };
    img.src = list[0];
    fig.querySelector(".screen").appendChild(img);
    return fig;
  }
  var hero = document.getElementById("heroArt");
  hero.appendChild(phone(SCREENS[1], false, "a"));
  hero.appendChild(phone(SCREENS[0], false, "b"));
  var rail = document.getElementById("rail");
  SCREENS.forEach(function (s) { rail.appendChild(phone(s, true)); });
  function step(dir) { rail.scrollBy({ left: dir * 256 * 2, behavior: "smooth" }); }
  document.getElementById("prev").onclick = function () { step(-1); };
  document.getElementById("next").onclick = function () { step(1); };

  /* ---- Features ---- */
  var FEATURES = [
    ["i-lock", "p", "Ad-free and private", "High-fidelity streaming without interruptions. No account, no telemetry, zero tracking."],
    ["i-note", "t", "10-band DSP EQ & AutoEQ", "32 Hz–16 kHz studio equalizer with Bass Boost, Preamp, AutoEQ .txt import, Skip Silence, Loudness Normalization, and Crossfade."],
    ["i-lyrics", "s", "Synced lyrics, Hinglish & Cards", "Real-time LrcLib sync, offline Hinglish romanization, ±0.5s timing offset, and shareable PNG lyric quote cards."],
    ["i-download", "p", "Import from Spotify & more", "Import playlists from Spotify, Apple Music, YouTube Music, Amazon Music, and CSV/M3U files right into your library."],
    ["i-queue", "t", "Continuity & live queue", "Automatically restores your last track, queue, and timestamp across app restarts with drag-to-reorder queue controls."],
    ["i-touch", "s", "Waveform player & gestures", "Real-time audio frequency waveform seekbar, adaptive artwork gradients, and swipe gestures."],
    ["i-offline", "p", "Multi-format offline downloads", "Save tracks as MP3, M4A (AAC), or OGG with embedded artwork & tags, and open downloaded collections as full playlists."],
    ["i-search", "t", "Search & API failover", "Instant search with history chips plus automatic primary/backup server failover so playback stays reliable."],
    ["i-widgets", "s", "Android Auto, TV & Widgets", "Car media library & voice search, D-pad friendly Android TV layouts, 3 home widgets, and launcher shortcuts."],
    ["i-timer", "p", "Sleep timer and speed", "15–60 min or end-of-track sleep timer with smooth fade-out, plus playback speed from 0.5x to 2.0x."],
    ["i-queue", "t", "Material 3 bottom navigation", "Clean Home, Search, Library, and Settings tabs with adaptive phone and landscape layouts."],
    ["i-palette", "s", "Dynamic themes & AMOLED", "Artwork-driven colors, system dark/light modes, shimmer loaders, and smooth animations."]
  ];
  document.getElementById("featureGrid").innerHTML = FEATURES.map(function (f) {
    return '<div class="card">' + ICON(f[0], f[1]) + '<h3>' + f[2] + '</h3><p>' + f[3] + '</p></div>';
  }).join("");

  /* ---- FAQ ---- */
  var FAQ = [
    ["Is Melotune free? Are there ads?", "<p>It is free and open source under the MIT license. There are no ads, and playback is never interrupted.</p>"],
    ["Do I need to create an account?", "<p>No. Open the app and start listening. Melotune has no sign-in, no telemetry and no tracking.</p>"],
    ["Where does the music come from?", "<p>Songs, albums, artists and playlists come from an unofficial JioSaavn API (saavn.sumit.co). Melotune is an independent project and is not made or endorsed by JioSaavn.</p>"],
    ["Which Android versions are supported?", "<p>Android 7.0 (API 24) and newer.</p>"],
    ["Can I download songs for offline listening?", "<p>Yes. Choose MP3, M4A (AAC) or OGG (Vorbis). Downloads include synced lyrics, full metadata and high-resolution artwork. MP3 is the best pick for car stereos and wide compatibility, and M4A keeps the original stream untouched.</p><p>The Offline Download Manager lists everything you saved, shows audio details and lets you delete tracks.</p>"],
    ["Can I import playlists from Spotify or other apps?", "<p>Yes. Go to Library → Import Playlist to import playlists from Spotify, Apple Music, YouTube Music, Amazon Music, or CSV/M3U files and automatically match tracks.</p>"],
    ["Does Melotune have an equalizer and crossfade?", "<p>Yes. Melotune includes a built-in 10-band studio DSP equalizer (32 Hz–16 kHz) with Bass Boost, Preamp, presets, AutoEQ (.txt) import, Skip Silence, Loudness Normalization, and 2s–10s track Crossfade—all working consistently in the background and over Bluetooth.</p>"],
    ["Where do the lyrics come from, and can I romanize or share them?", "<p>Synced and plain lyrics are fetched from LrcLib (or embedded tags in downloaded tracks). You can toggle offline Hinglish romanization, adjust per-track sync offset (±0.5s), and long-press lyric lines to share styled PNG quote cards.</p>"],
    ["Does Melotune support Android Auto and Android TV?", "<p>Yes. It exposes a Media3 browse/voice-search service for Android Auto and dedicated Leanback/D-pad friendly layouts for Android TV, plus automatic playback continuity across app restarts.</p>"],
    ["Can I back up my playlists?", "<p>Yes. Export your playlists to a JSON file and import them on another device or after a reinstall.</p>"],
    ["How do I install the APK?", "<p>Download the APK from GitHub Releases, open it, and allow installs from your browser or file manager if Android asks. You can also install through IzzyOnDroid to get update notifications.</p>"],
    ["Something is broken. What should I do?", "<p>Open an issue on GitHub with your Android version and what happened. Pull requests are welcome too, and the contributing guide explains how.</p>"]
  ];
  document.getElementById("faqList").innerHTML = FAQ.map(function (q, k) {
    return '<details' + (k === 0 ? ' open' : '') + '><summary>' + q[0] + '<svg class="i"><use href="#i-chev"/></svg></summary><div class="ans">' + q[1] + '</div></details>';
  }).join("");

  /* ---- Contact ---- */
  var utm = function (campaign) {
    return "?utm_source=melotune-web&utm_medium=referral&utm_campaign=" + campaign;
  };

  var cards = [
    ["i-bug", "p", "Report a bug", "Found something odd? Open an issue with steps to reproduce.", CONFIG.repo + "/issues" + utm("contact_bug"), "Open an issue"],
    ["i-star", "t", "Request a feature", "Have an idea for Melotune? Share it on the issue tracker.", CONFIG.repo + "/issues" + utm("contact_feature"), "Suggest an idea"],
    ["i-fork", "s", "Contribute code", "Read the contributing guide, fork the repo and send a pull request.", CONFIG.repo + "/blob/master/CONTRIBUTING.md" + utm("contact_contribute"), "Read the guide"],
    ["i-code", "p", "Follow the developer", "See other projects and updates from Harsh Shah on GitHub.", CONFIG.profile + utm("contact_profile"), "Visit profile"]
  ];
  var html = cards.map(function (c) {
    return '<a class="cc" href="' + c[4] + '" target="_blank" rel="noopener">' + ICON(c[0], c[1]) + '<h3>' + c[2] + '</h3><p>' + c[3] + '</p><span class="go">' + c[5] + ' →</span></a>';
  }).join("");
  if (CONFIG.email) {
    html += '<div class="cc mail">' + ICON("i-mail", "t") + '<h3>Email</h3><p>For anything that doesn\'t belong on GitHub.</p><code>' + CONFIG.email + '</code></div>';
  }
  document.getElementById("contactGrid").innerHTML = html;

  /* ---- Copy button ---- */
  var copyBtn = document.getElementById("copyBtn");
  copyBtn.onclick = function () {
    var text = document.getElementById("cloneText");
    var cmd = (text && text.textContent ? text.textContent : "").replace(/\s+/g, " ").trim();
    function markCopied() {
      copyBtn.classList.add("copied");
      copyBtn.setAttribute("aria-label", "Copied");
      setTimeout(function () {
        copyBtn.classList.remove("copied");
        copyBtn.setAttribute("aria-label", "Copy clone command");
      }, 1600);
    }
    function fallback() {
      var r = document.createRange(); r.selectNodeContents(text);
      var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
      markCopied();
    }
    try {
      navigator.clipboard.writeText(cmd).then(markCopied, fallback);
    } catch (e) { fallback(); }
  };

  /* ---- Theme toggle ---- */
  var root = document.documentElement;
  try { var saved = localStorage.getItem("melotune-theme"); if (saved === "light" || saved === "dark") root.setAttribute("data-theme", saved); } catch (e) { }
  document.getElementById("themeBtn").onclick = function () {
    var cur = root.getAttribute("data-theme");
    if (!cur) cur = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    var next = cur === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("melotune-theme", next); } catch (e) { }
  };
})();
