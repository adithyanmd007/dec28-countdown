// =========================================================
// 1. CUSTOMIZE YOUR MESSAGES & THEME HERE BEFORE DEPLOYING
// =========================================================
const CONFIG = {
  targetDate: "2026-12-28T00:00:00+05:30", // Dec 28, 2026 at midnight IST
  passcode: "281208",
  theme: "rose", // Options: "rose" | "gold" | "lavender"
  herName: "ARPIIII",
  subtitle: "mostly when this countdown ends i dont know if i can wish you",
  letterTitle: "Before the clock hits midnight...",
  letterBody: `Not great at writing whole paragrapgs in situations like this i blank outtt\n\n I wish you the besttttt for your birthday and i really hope next birthday also i would be there to wish youu`,
  signOff: "your adi",
  notes: [
    {
      tag: "Open When • You Smile",
      title: "My favorite thing about you",
      message: "I GENUINELY love the way you treat about me, the way you smile youre just ahnsdhhbhjbbsbcvgusvug"
    },
    {
      tag: "Open When • You Miss Me",
      title: "A quick reminder",
      message: "whenever you miss me, juss remember the necklace ik it wont help much but yeah im always with ya"
    },
    {
      tag: "Open When • Dec 28 Arrives (or Now it's finee)",
      title: "Your birthday wish",
      message: "Happy Birthday (Advanced if you open before) my love, I wish you the best year and hopefully youll have me with you too the whole time mwuah lots of hugs and kisses"
    }
  ]
};

// =========================================================
// 2. CORE APP LOGIC
// =========================================================
const isEditMode = new URLSearchParams(window.location.search).has("edit");
let state = structuredClone(CONFIG);
let forceCelebrate = false;

function renderContent() {
  document.body.setAttribute("data-theme", state.theme);
  document.getElementById("her-name").textContent = state.herName;
  document.getElementById("bday-name").textContent = state.herName;
  document.getElementById("hero-subtitle").textContent = state.subtitle;
  document.getElementById("letter-title").textContent = state.letterTitle;
  document.getElementById("letter-body").textContent = state.letterBody;
  document.getElementById("letter-signoff").textContent = state.signOff;

  const grid = document.getElementById("notes-grid");
  grid.innerHTML = "";
  state.notes.forEach((note, idx) => {
    const card = document.createElement("button");
    card.className = "envelope-card";
    card.innerHTML = `
      <span class="env-icon">💌</span>
      <span class="env-tag">${note.tag || `Note #${idx + 1}`}</span>
      <span class="env-title">${note.title}</span>
    `;
    card.addEventListener("click", () => openModal(note, idx));
    grid.appendChild(card);
  });
}

// Countdown Timer
function updateCountdown() {
  const target = new Date(state.targetDate).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0 || forceCelebrate) {
    document.getElementById("countdown-grid").classList.add("hidden");
    document.getElementById("celebration-banner").classList.remove("hidden");
    return;
  }

  document.getElementById("countdown-grid").classList.remove("hidden");
  document.getElementById("celebration-banner").classList.add("hidden");

  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / (1000 * 60)) % 60);
  const s = Math.floor((diff / 1000) % 60);

  document.getElementById("days").textContent = String(d).padStart(2, "0");
  document.getElementById("hours").textContent = String(h).padStart(2, "0");
  document.getElementById("minutes").textContent = String(m).padStart(2, "0");
  document.getElementById("seconds").textContent = String(s).padStart(2, "0");
}

// Floating Hearts
const ambientLayer = document.getElementById("ambient-layer");
const symbols = ["❤️", "✨", "💖", "🌸"];

function spawnHeart(customX = null) {
  const el = document.createElement("span");
  el.className = "floating-heart";
  el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  el.style.left = customX !== null ? `${customX}px` : `${Math.random() * 100}vw`;
  el.style.animationDuration = `${4 + Math.random() * 4}s`;
  el.style.fontSize = `${0.9 + Math.random() * 0.9}rem`;
  ambientLayer.appendChild(el);
  setTimeout(() => el.remove(), 8000);
}

setInterval(() => spawnHeart(), 1100);

document.getElementById("burst-btn").addEventListener("click", () => {
  for (let i = 0; i < 18; i++) {
    setTimeout(() => spawnHeart(Math.random() * window.innerWidth), i * 55);
  }
});

// Modal Logic
const modal = document.getElementById("note-modal");
function openModal(note, idx) {
  document.getElementById("modal-tag").textContent = note.tag || `Note #${idx + 1}`;
  document.getElementById("modal-title").textContent = note.title;
  document.getElementById("modal-text").textContent = note.message;
  modal.classList.remove("hidden");
}

document.getElementById("close-modal-btn").addEventListener("click", () => modal.classList.add("hidden"));
modal.querySelector(".modal-backdrop").addEventListener("click", () => modal.classList.add("hidden"));

// Confetti Burst for Midnight Celebration
function launchConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#ff6b9d", "#ffd166", "#b388ff", "#ffffff", "#ff9ebb"];
  const pieces = Array.from({ length: 120 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height - canvas.height,
    r: 4 + Math.random() * 6,
    dy: 2.5 + Math.random() * 4,
    dx: (Math.random() - 0.5) * 2.5,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));

  let frames = 0;
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((p) => {
      p.y += p.dy;
      p.x += p.dx;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });
    frames++;
    if (frames < 220) requestAnimationFrame(animate);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  animate();
}

// =========================================================
// 3. SECRET PASSCODE LOCK LOGIC
// =========================================================
(function initLockScreen() {
  const lockScreen = document.getElementById("lock-screen");
  const dots = document.querySelectorAll("#pin-dots .dot");
  const pinDotsWrap = document.getElementById("pin-dots");
  const lockHint = document.getElementById("lock-hint");
  let enteredPin = "";

  // Skip lock if already unlocked in this tab session or in ?edit=true preview
  if (sessionStorage.getItem("bday_unlocked") === "true" || isEditMode) {
    lockScreen.classList.add("hidden");
    return;
  }

  function updateDots() {
    dots.forEach((dot, idx) => {
      dot.classList.toggle("filled", idx < enteredPin.length);
    });
  }

  function handleDigit(digit) {
    if (enteredPin.length >= CONFIG.passcode.length) return;
    enteredPin += digit;
    updateDots();

    if (enteredPin.length === CONFIG.passcode.length) {
      if (enteredPin === CONFIG.passcode) {
        lockHint.classList.remove("error");
        lockHint.textContent = "Unlocked! ❤️";
        sessionStorage.setItem("bday_unlocked", "true");

        setTimeout(() => {
          lockScreen.classList.add("unlocked");
          for (let i = 0; i < 20; i++) {
            setTimeout(() => spawnHeart(Math.random() * window.innerWidth), i * 50);
          }
        }, 220);
      } else {
        pinDotsWrap.classList.add("shake");
        lockHint.classList.add("error");
        lockHint.textContent = "Not quite — try again 🥺";
        setTimeout(() => {
          pinDotsWrap.classList.remove("shake");
          enteredPin = "";
          updateDots();
        }, 450);
      }
    }
  }

  document.querySelectorAll("[data-key]").forEach((btn) => {
    btn.addEventListener("click", () => handleDigit(btn.dataset.key));
  });

  document.getElementById("del-pin-btn").addEventListener("click", () => {
    enteredPin = enteredPin.slice(0, -1);
    updateDots();
  });

  document.getElementById("clear-pin-btn").addEventListener("click", () => {
    enteredPin = "";
    updateDots();
  });

  document.addEventListener("keydown", (e) => {
    if (lockScreen.classList.contains("unlocked") || lockScreen.classList.contains("hidden")) return;
    if (/^[0-9]$/.test(e.key)) handleDigit(e.key);
    if (e.key === "Backspace") {
      enteredPin = enteredPin.slice(0, -1);
      updateDots();
    }
  });
})();

// =========================================================
// 4. ADMIN / EDIT MODE (?edit=true)
// =========================================================
if (isEditMode) {
  document.getElementById("admin-bar").classList.remove("hidden");

  document.querySelectorAll("[data-theme-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.theme = btn.dataset.themeBtn;
      renderContent();
    });
  });

  document.getElementById("preview-midnight-btn").addEventListener("click", () => {
    forceCelebrate = !forceCelebrate;
    updateCountdown();
    if (forceCelebrate) launchConfetti();
  });

  const drawer = document.getElementById("editor-drawer");
  const inputName = document.getElementById("input-name");
  const inputSub = document.getElementById("input-subtitle");
  const inputLetter = document.getElementById("input-letter");
  const inputSign = document.getElementById("input-signoff");

  document.getElementById("toggle-edit-btn").addEventListener("click", () => {
    inputName.value = state.herName;
    inputSub.value = state.subtitle;
    inputLetter.value = state.letterBody;
    inputSign.value = state.signOff;
    drawer.classList.remove("hidden");
  });

  document.getElementById("close-editor-btn").addEventListener("click", () => drawer.classList.add("hidden"));

  [inputName, inputSub, inputLetter, inputSign].forEach((el) => {
    el.addEventListener("input", () => {
      state.herName = inputName.value;
      state.subtitle = inputSub.value;
      state.letterBody = inputLetter.value;
      state.signOff = inputSign.value;
      renderContent();
    });
  });

  document.getElementById("copy-config-btn").addEventListener("click", () => {
    navigator.clipboard.writeText(`const CONFIG = ${JSON.stringify(state, null, 2)};`);
    alert("Copied! Paste this over CONFIG at the top of script.js before pushing to GitHub.");
  });
}

// Init
renderContent();
updateCountdown();
setInterval(updateCountdown, 1000);