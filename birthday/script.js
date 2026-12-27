(() => {
  const DEFAULT_DATA = window.BIRTHDAY_DATA;
  const clone = (obj) => JSON.parse(JSON.stringify(obj));
  let data = clone(DEFAULT_DATA);

  const params = new URLSearchParams(window.location.search);
  const isEditMode = params.get("edit") === "true";
  const isPreview = params.get("preview") === "true";

  const TRANSITIONS = ["stack", "coverflow", "morph", "fade"];
  let currentIndex = 0;
  let activeTransition = data.defaultTransition || "stack";
  let isDirty = false;
  let gateTimer = null;
  let togetherTimer = null;
  let draftSaveTimer = null;
  let sizeTimer = null;

  // Spotify Song Part Player state
  let spotifyApiRef = null;
  let spotifyController = null;
  let currentSongTrackId = "";
  let songFallbackTimer = null;
  let clipEndGuardArmed = true;

  // 5-tap Easter egg state
  let badgeTaps = 0;
  let badgeResetTimer = null;

  const $ = (id) => document.getElementById(id);

  const safeSessionGet = (k) => {
    try { return sessionStorage.getItem(k); } catch { return null; }
  };
  const safeSessionSet = (k, v) => {
    try { sessionStorage.setItem(k, v); } catch {}
  };

  /* ---------- IndexedDB Draft Autosave (Edit Mode Only) ---------- */
  const DB_NAME = "dec28_studio_v1";
  const STORE = "drafts";

  function openDraftDB() {
    return new Promise((resolve, reject) => {
      if (!("indexedDB" in window)) return reject(new Error("No IDB"));
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(STORE)) {
          req.result.createObjectStore(STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function saveDraftToIDB() {
    if (!isEditMode) return;
    try {
      const db = await openDraftDB();
      const tx = db.transaction(STORE, "readwrite");
      tx.objectStore(STORE).put(data, "latest");
      tx.oncomplete = () => {
        const el = $("exportStatus");
        if (el && isDirty) el.textContent = "Draft autosaved on this phone. Tap Download when done.";
      };
    } catch {}
  }

  function scheduleDraftSave() {
    clearTimeout(draftSaveTimer);
    draftSaveTimer = setTimeout(saveDraftToIDB, 650);
  }

  async function loadDraftFromIDB() {
    try {
      const db = await openDraftDB();
      return await new Promise((resolve) => {
        const tx = db.transaction(STORE, "readonly");
        const req = tx.objectStore(STORE).get("latest");
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      });
    } catch {
      return null;
    }
  }

  async function clearDraftFromIDB() {
    try {
      const db = await openDraftDB();
      const tx = db.transaction(STORE, "readwrite");
      tx.objectStore(STORE).delete("latest");
    } catch {}
  }

  /* ---------- Utilities ---------- */
  function parseSpotifyResource(url) {
    if (!url) return null;
    const trimmed = url.trim();
    const web = trimmed.match(/open\.spotify\.com\/(?:intl-[a-z-]+\/)?(track|playlist|album)\/([a-zA-Z0-9]+)/);
    if (web) return { type: web[1], id: web[2] };
    const uri = trimmed.match(/spotify:(track|playlist|album):([a-zA-Z0-9]+)/);
    if (uri) return { type: uri[1], id: uri[2] };
    return null;
  }

  function parseTimeToSec(str) {
    const clean = String(str || "").trim();
    if (!clean) return null;
    if (/^\d+$/.test(clean)) return Number(clean);
    const parts = clean.split(":").map((n) => Number(n));
    if (parts.some((n) => Number.isNaN(n) || n < 0)) return null;
    if (parts.length === 2) return parts[0] * 60 + parts[1];
    if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
    return null;
  }

  function formatSec(sec) {
    if (sec === null || sec === undefined || Number.isNaN(sec)) return "";
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = String(s % 60).padStart(2, "0");
    return `${m}:${r}`;
  }

  /* ---------- Targeted Renderers ---------- */
  function renderTheme() {
    document.documentElement.dataset.theme = data.theme || "rose";
  }

  function renderHeroAndLetter() {
    const titleText = data.recipientName
      ? `${data.heroTitle || "Happy Birthday"}, ${data.recipientName}`
      : data.heroTitle || "Happy Birthday";

    document.title = titleText;
    $("heroBadge").textContent = data.eyebrow || "December 28";
    $("heroTitle").textContent = titleText;
    $("heroSubtitle").textContent = data.heroSubtitle || "";

    $("letterDate").textContent = data.letter?.date || "";
    $("letterHeading").textContent = data.letter?.heading || "";
    $("letterSignature").textContent = data.letter?.signature || "";

    const bodyEl = $("letterBody");
    bodyEl.innerHTML = "";
    const paragraphs = (data.letter?.body || "").split(/\n\s*\n/).filter(Boolean);
    paragraphs.forEach((p) => {
      const node = document.createElement("p");
      node.textContent = p.trim();
      bodyEl.appendChild(node);
    });

    $("footerText").textContent = data.recipientName
      ? `Made for ${data.recipientName} • December 28`
      : "Made with love • December 28";
  }

  function renderTogether() {
    clearInterval(togetherTimer);
    const section = $("togetherSection");
    const cfg = data.together || {};
    if (!cfg.enabled || !cfg.startDate) {
      section.classList.add("hidden");
      return;
    }
    section.classList.remove("hidden");
    $("togetherLabel").textContent = cfg.label || "Time together";
    $("togetherSub").textContent = cfg.subtitle || "";

    const startMs = new Date(`${cfg.startDate}T${cfg.startTime || "00:00"}:00+05:30`).getTime();
    if (Number.isNaN(startMs)) {
      $("togetherNote").textContent = "Pick a valid start date in Studio.";
      return;
    }

    const tick = () => {
      const diff = Date.now() - startMs;
      if (diff < 0) {
        $("tDays").textContent = "0";
        $("tHrs").textContent = "00";
        $("tMin").textContent = "00";
        $("tSec").textContent = "00";
        $("togetherNote").textContent = "Waiting for the start date.";
        return;
      }
      const totalSec = Math.floor(diff / 1000);
      const days = Math.floor(totalSec / 86400);
      const hrs = Math.floor((totalSec % 86400) / 3600);
      const min = Math.floor((totalSec % 3600) / 60);
      const sec = totalSec % 60;

      $("tDays").textContent = days.toLocaleString("en-IN");
      $("tHrs").textContent = String(hrs).padStart(2, "0");
      $("tMin").textContent = String(min).padStart(2, "0");
      $("tSec").textContent = String(sec).padStart(2, "0");

      const totalHours = Math.floor(totalSec / 3600).toLocaleString("en-IN");
      const years = Math.floor(days / 365);
      $("togetherNote").textContent = years >= 1
        ? `Over ${years} year${years > 1 ? "s" : ""} • ${totalHours} hours & counting`
        : `${totalHours} hours & counting`;
    };

    tick();
    togetherTimer = setInterval(tick, 1000);
  }

  function renderNotes() {
    const grid = $("notesGrid");
    grid.innerHTML = "";
    (data.notes || []).forEach((note) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "note-card glass pressable";

      const tag = document.createElement("span");
      tag.className = "pill-badge subtle";
      tag.textContent = note.tag || "Note";

      const h3 = document.createElement("h3");
      h3.textContent = note.title || "";

      const p = document.createElement("p");
      p.textContent = note.body || "";

      card.append(tag, h3, p);
      card.addEventListener("click", () => openSheet(note));
      grid.appendChild(card);
    });
  }

  /* ---------- Spotify Song Part Player ---------- */
  function loadSpotifyIframeScript() {
    if (document.getElementById("spotify-iframe-api-js")) return;
    const s = document.createElement("script");
    s.id = "spotify-iframe-api-js";
    s.src = "https://open.spotify.com/embed/iframe-api/v1";
    s.async = true;
    document.head.appendChild(s);
  }

  window.onSpotifyIframeApiReady = (IFrameAPI) => {
    spotifyApiRef = IFrameAPI;
    const cfg = data.songPart || {};
    const parsed = parseSpotifyResource(cfg.url);
    if (parsed && parsed.type === "track" && !spotifyController) {
      mountSongController(parsed.id);
    }
  };

  function bindSongControllerEvents(ctrl) {
    ctrl.addListener("playback_update", (e) => {
      const d = e?.data;
      if (!d) return;
      $("eqBars").classList.toggle("playing", !d.isPaused);
      const endSec = parseTimeToSec(data.songPart?.end);
      if (
        endSec !== null &&
        clipEndGuardArmed &&
        !d.isPaused &&
        d.position >= endSec * 1000 &&
        d.position <= (endSec + 2.5) * 1000
      ) {
        clipEndGuardArmed = false;
        ctrl.pause?.();
      }
    });
  }

  function mountSongController(trackId) {
    const slot = $("songEmbedSlot");
    if (!slot || !spotifyApiRef) return;
    clearTimeout(songFallbackTimer);
    slot.innerHTML = "";
    const host = document.createElement("div");
    slot.appendChild(host);
    currentSongTrackId = trackId;

    try {
      spotifyApiRef.createController(
        host,
        { uri: `spotify:track:${trackId}`, width: "100%", height: 152 },
        (ctrl) => {
          spotifyController = ctrl;
          bindSongControllerEvents(ctrl);
        }
      );
    } catch {
      renderSongFallbackIframe(trackId);
    }
  }

  function renderSongFallbackIframe(trackId) {
    const slot = $("songEmbedSlot");
    slot.innerHTML = "";
    const iframe = document.createElement("iframe");
    iframe.src = `https://open.spotify.com/embed/track/${trackId}?utm_source=generator&theme=0`;
    iframe.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
    iframe.loading = "lazy";
    slot.appendChild(iframe);
  }

  function renderSongPart(rebuildEmbed = false) {
    const section = $("songPartSection");
    const cfg = data.songPart || {};
    const parsed = parseSpotifyResource(cfg.url);
    const hasContent = Boolean(parsed || cfg.quote || cfg.title);

    if (!hasContent) {
      section.classList.add("hidden");
      return;
    }
    section.classList.remove("hidden");

    $("songPartTitle").textContent = cfg.title || "Our Song";
    $("songPartArtist").textContent = cfg.artist || "";
    const quoteEl = $("songPartQuote");
    quoteEl.textContent = cfg.quote || "";
    quoteEl.classList.toggle("hidden", !cfg.quote);

    const startSec = parseTimeToSec(cfg.start);
    const endSec = parseTimeToSec(cfg.end);
    const rangeBadge = $("songRangeBadge");
    if (startSec !== null && endSec !== null && endSec > startSec) {
      rangeBadge.textContent = `Part: ${formatSec(startSec)} – ${formatSec(endSec)}`;
      rangeBadge.classList.remove("hidden");
    } else if (startSec !== null) {
      rangeBadge.textContent = `Starts at ${formatSec(startSec)}`;
      rangeBadge.classList.remove("hidden");
    } else {
      rangeBadge.classList.add("hidden");
    }

    const link = $("songPartLink");
    const jumpBtn = $("jumpPartBtn");

    if (parsed && parsed.type === "track") {
      link.href = cfg.url;
      link.classList.remove("hidden");
      jumpBtn.textContent = startSec !== null ? `Play from ${formatSec(startSec)}` : "Play song";
      jumpBtn.classList.remove("hidden");
      $("songPartHint").textContent =
        "Signed out on browser Spotify? Embeds play a 30s preview—tap Open in Spotify to hear the full part.";

      if (rebuildEmbed || parsed.id !== currentSongTrackId) {
        if (spotifyController && parsed.id !== currentSongTrackId) {
          currentSongTrackId = parsed.id;
          clipEndGuardArmed = true;
          try { spotifyController.loadUri(`spotify:track:${parsed.id}`); }
          catch { renderSongFallbackIframe(parsed.id); }
        } else if (spotifyApiRef) {
          mountSongController(parsed.id);
        } else {
          loadSpotifyIframeScript();
          clearTimeout(songFallbackTimer);
          songFallbackTimer = setTimeout(() => {
            if (!spotifyController && parsed.id) {
              currentSongTrackId = parsed.id;
              renderSongFallbackIframe(parsed.id);
            }
          }, 3200);
        }
      }
    } else {
      currentSongTrackId = "";
      spotifyController = null;
      $("songEmbedSlot").innerHTML = "";
      link.classList.add("hidden");
      jumpBtn.classList.add("hidden");
      $("songPartHint").textContent = cfg.url
        ? "Use a single Spotify track link (not playlist) for the song-part player."
        : "Paste a Spotify track link in ?edit=true → Section 5.";
    }
  }

  function renderMusic() {
    const section = $("musicSection");
    const url = (data.music?.url || "").trim();
    if (!url && !data.music?.title) {
      section.classList.add("hidden");
      return;
    }
    section.classList.remove("hidden");
    $("musicTitle").textContent = data.music?.title || "sine fine";
    $("musicSub").textContent = data.music?.subtitle || "";

    const wrap = $("musicEmbedWrap");
    wrap.innerHTML = "";
    const parsed = parseSpotifyResource(url);
    if (parsed) {
      const iframe = document.createElement("iframe");
      iframe.src = `https://open.spotify.com/embed/${parsed.type}/${parsed.id}?utm_source=generator&theme=0`;
      iframe.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
      iframe.loading = "lazy";
      wrap.appendChild(iframe);
    }

    const link = $("musicLink");
    if (url) {
      link.href = url;
      link.classList.remove("hidden");
    } else {
      link.classList.add("hidden");
    }
  }

  /* ---------- Gallery & Transitions ---------- */
  function getWrappedDiff(i, active, total) {
    let diff = i - active;
    if (total > 2) {
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;
    }
    return diff;
  }

  function renderSlides() {
    const track = $("galleryTrack");
    track.innerHTML = "";
    const photos = data.photos || [];
    if (currentIndex >= photos.length) currentIndex = 0;

    photos.forEach((photo, i) => {
      const card = document.createElement("div");
      card.className = "memory-card";
      card.dataset.index = String(i);

      const img = document.createElement("img");
      img.src = photo.src;
      img.alt = photo.title || `Memory ${i + 1}`;
      img.decoding = "async";
      img.loading = i < 3 ? "eager" : "lazy";
      card.appendChild(img);
      track.appendChild(card);
    });

    const dots = $("slideDots");
    dots.innerHTML = "";
    photos.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "dot";
      dot.setAttribute("aria-label", `Photo ${i + 1}`);
      dot.addEventListener("click", () => goTo(i));
      dots.appendChild(dot);
    });

    updateSlidePositions();
  }

  function updateSlidePositions() {
    const stage = $("galleryStage");
    stage.dataset.transition = activeTransition;

    const segIdx = Math.max(0, TRANSITIONS.indexOf(activeTransition));
    $("segThumb").style.setProperty("--seg-idx", segIdx);
    document.querySelectorAll(".seg-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.transition === activeTransition);
    });

    const cards = Array.from(document.querySelectorAll(".memory-card"));
    const total = cards.length;
    if (!total) {
      $("slideDate").textContent = "";
      $("slideTitle").textContent = "Add photos in ?edit=true";
      $("slideCaption").textContent = "";
      $("slideCounter").textContent = "";
      return;
    }

    cards.forEach((card, i) => {
      const diff = getWrappedDiff(i, currentIndex, total);
      card.classList.toggle("is-active", diff === 0);

      let tf = "translate3d(0,0,0) scale(0.9)";
      let op = 0;
      let z = 1;
      let pe = "none";

      if (activeTransition === "stack") {
        if (diff === 0) { tf = "translate3d(0, 0, 0) scale(1)"; op = 1; z = 10; pe = "auto"; }
        else if (diff === 1) { tf = "translate3d(0, 18px, 0) scale(0.94)"; op = 0.78; z = 8; }
        else if (diff === 2) { tf = "translate3d(0, 34px, 0) scale(0.88)"; op = 0.45; z = 6; }
        else if (diff === -1) { tf = "translate3d(-112%, -10px, 0) rotate(-8deg) scale(0.92)"; op = 0; z = 12; }
        else { tf = "translate3d(0, 46px, 0) scale(0.82)"; op = 0; z = 1; }
      } else if (activeTransition === "coverflow") {
        if (diff === 0) { tf = "translate3d(0, 0, 0) rotateY(0deg) scale(1)"; op = 1; z = 10; pe = "auto"; }
        else if (diff === -1) { tf = "translate3d(-72%, 0, -120px) rotateY(28deg) scale(0.82)"; op = 0.68; z = 7; pe = "auto"; }
        else if (diff === 1) { tf = "translate3d(72%, 0, -120px) rotateY(-28deg) scale(0.82)"; op = 0.68; z = 7; pe = "auto"; }
        else if (diff === -2) { tf = "translate3d(-120%, 0, -240px) rotateY(40deg) scale(0.7)"; op = 0; z = 3; }
        else { tf = "translate3d(120%, 0, -240px) rotateY(-40deg) scale(0.7)"; op = 0; z = 3; }
      } else if (activeTransition === "morph") {
        if (diff === 0) { tf = "translate3d(0, 0, 0) scale(1)"; op = 1; z = 10; pe = "auto"; }
        else if (diff > 0) { tf = "translate3d(0, 26px, 0) scale(0.88)"; op = 0; z = 4; }
        else { tf = "translate3d(0, -16px, 0) scale(1.06)"; op = 0; z = 4; }
      } else {
        if (diff === 0) { tf = "translate3d(0, 0, 0) scale(1)"; op = 1; z = 10; pe = "auto"; }
        else { tf = "translate3d(0, 0, 0) scale(1)"; op = 0; z = 2; }
      }

      card.style.transform = tf;
      card.style.opacity = String(op);
      card.style.zIndex = String(z);
      card.style.pointerEvents = pe;
    });

    document.querySelectorAll(".dot").forEach((d, i) => d.classList.toggle("active", i === currentIndex));

    const cur = data.photos[currentIndex];
    $("slideDate").textContent = cur.date || "";
    $("slideTitle").textContent = cur.title || "";
    $("slideCaption").textContent = cur.caption || "";
    $("slideCounter").textContent = `${currentIndex + 1} / ${total}`;
  }

  function goTo(index) {
    const total = (data.photos || []).length;
    if (!total) return;
    currentIndex = (index + total) % total;
    updateSlidePositions();
  }

  function setupGalleryGestures() {
    const stage = $("galleryStage");
    let startX = 0, startY = 0, dx = 0, dragging = false, activeCard = null;

    stage.addEventListener("pointerdown", (e) => {
      const card = e.target.closest(".memory-card");
      if (!card) return;
      const idx = Number(card.dataset.index);
      if (idx !== currentIndex && activeTransition === "coverflow") {
        goTo(idx);
        return;
      }
      if (idx !== currentIndex) return;
      startX = e.clientX; startY = e.clientY; dx = 0;
      dragging = true; activeCard = card;
      activeCard.classList.add("dragging");
      card.setPointerCapture?.(e.pointerId);
    });

    stage.addEventListener("pointermove", (e) => {
      if (!dragging || !activeCard) return;
      dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.abs(dy) > Math.abs(dx) && Math.abs(dx) < 10) return;
      const rot = activeTransition === "stack" ? dx * 0.035 : 0;
      const scale = 1 - Math.min(Math.abs(dx) / 1800, 0.06);
      activeCard.style.transform = `translate3d(${dx}px, ${Math.abs(dx) * 0.03}px, 0) rotate(${rot}deg) scale(${scale})`;
    });

    const endDrag = () => {
      if (!dragging || !activeCard) return;
      activeCard.classList.remove("dragging");
      const moved = dx;
      dragging = false; activeCard = null;

      if (Math.abs(moved) < 8) {
        openLightbox(data.photos[currentIndex]);
        updateSlidePositions();
      } else if (moved < -55) {
        navigator.vibrate?.(10); goTo(currentIndex + 1);
      } else if (moved > 55) {
        navigator.vibrate?.(10); goTo(currentIndex - 1);
      } els
