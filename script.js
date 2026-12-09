// =====================================================
// Characters (small animated SVGs)
// =====================================================
const OUT = 'stroke="#1b1340" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"';

const CHARS = {
  goat: {
    label: "Baby goat",
    tile: "#bff5d9",
    svg: `<svg viewBox="0 0 140 150" aria-hidden="true"><g ${OUT}>
      <g class="c-tail"><ellipse cx="104" cy="118" rx="9" ry="6" fill="#fff1d9"/></g>
      <ellipse cx="54" cy="141" rx="13" ry="7" fill="#8a5a3a"/>
      <ellipse cx="86" cy="141" rx="13" ry="7" fill="#8a5a3a"/>
      <ellipse cx="70" cy="114" rx="30" ry="27" fill="#fff1d9"/>
      <ellipse cx="70" cy="120" rx="16" ry="14" fill="#ffe2b8" stroke="none"/>
      <ellipse cx="40" cy="110" rx="9" ry="16" transform="rotate(18 40 110)" fill="#fff1d9"/>
      <g class="c-wave"><ellipse cx="100" cy="110" rx="9" ry="16" transform="rotate(-18 100 110)" fill="#fff1d9"/></g>
      <path d="M46 32 Q33 8 53 12 Q50 22 56 29 Z" fill="#d99a52"/>
      <path d="M94 32 Q107 8 87 12 Q90 22 84 29 Z" fill="#d99a52"/>
      <g class="c-ear c-ear-l"><ellipse cx="28" cy="54" rx="16" ry="8" transform="rotate(-20 28 54)" fill="#ffd9b8"/></g>
      <g class="c-ear c-ear-r"><ellipse cx="112" cy="54" rx="16" ry="8" transform="rotate(20 112 54)" fill="#ffd9b8"/></g>
      <ellipse cx="70" cy="58" rx="40" ry="37" fill="#fff1d9"/>
      <ellipse cx="70" cy="76" rx="18" ry="13" fill="#ffe8cf" stroke="none"/>
      <path d="M64 88 Q70 104 76 88 Z" fill="#ffd9b8"/>
      <g class="c-eye" stroke="none"><ellipse cx="54" cy="54" rx="6" ry="7.5" fill="#1b1340"/><circle cx="56.5" cy="51" r="2.4" fill="#fff"/></g>
      <g class="c-eye" stroke="none"><ellipse cx="86" cy="54" rx="6" ry="7.5" fill="#1b1340"/><circle cx="88.5" cy="51" r="2.4" fill="#fff"/></g>
      <ellipse cx="70" cy="70" rx="5.5" ry="4" fill="#ff8fa3" stroke-width="2.5"/>
      <path d="M62 78 Q70 85 78 78" fill="none" stroke-width="3"/>
      <circle cx="45" cy="70" r="5.5" fill="#ff9db1" stroke="none" opacity=".7"/>
      <circle cx="95" cy="70" r="5.5" fill="#ff9db1" stroke="none" opacity=".7"/>
    </g></svg>`,
  },
  lamb: {
    label: "Lamb",
    tile: "#c9e8ff",
    svg: `<svg viewBox="0 0 140 150" aria-hidden="true"><g ${OUT}>
      <g class="c-tail"><circle cx="102" cy="118" r="9" fill="#fff"/></g>
      <rect x="44" y="132" width="22" height="14" rx="7" fill="#5d4a52"/>
      <rect x="74" y="132" width="22" height="14" rx="7" fill="#5d4a52"/>
      <g fill="#fff" stroke-width="7"><circle cx="52" cy="112" r="17"/><circle cx="88" cy="112" r="17"/><circle cx="70" cy="124" r="19"/><circle cx="58" cy="98" r="15"/><circle cx="82" cy="98" r="15"/><circle cx="70" cy="108" r="18"/></g>
      <g fill="#fff" stroke="none"><circle cx="52" cy="112" r="17"/><circle cx="88" cy="112" r="17"/><circle cx="70" cy="124" r="19"/><circle cx="58" cy="98" r="15"/><circle cx="82" cy="98" r="15"/><circle cx="70" cy="108" r="18"/></g>
      <ellipse cx="36" cy="112" rx="8" ry="14" fill="#5d4a52"/>
      <g class="c-wave"><ellipse cx="104" cy="112" rx="8" ry="14" fill="#5d4a52"/></g>
      <g class="c-ear c-ear-l"><ellipse cx="30" cy="62" rx="15" ry="8" transform="rotate(-25 30 62)" fill="#5d4a52"/></g>
      <g class="c-ear c-ear-r"><ellipse cx="110" cy="62" rx="15" ry="8" transform="rotate(25 110 62)" fill="#5d4a52"/></g>
      <g fill="#fff" stroke-width="7"><circle cx="48" cy="36" r="14"/><circle cx="70" cy="28" r="16"/><circle cx="92" cy="36" r="14"/><circle cx="36" cy="52" r="11"/><circle cx="104" cy="52" r="11"/></g>
      <g fill="#fff" stroke="none"><circle cx="48" cy="36" r="14"/><circle cx="70" cy="28" r="16"/><circle cx="92" cy="36" r="14"/><circle cx="36" cy="52" r="11"/><circle cx="104" cy="52" r="11"/></g>
      <ellipse cx="70" cy="64" rx="29" ry="31" fill="#5d4a52"/>
      <circle cx="70" cy="38" r="12" fill="#fff"/>
      <g class="c-eye"><ellipse cx="57" cy="60" rx="7" ry="8" fill="#fff" stroke-width="2.5"/><circle cx="58" cy="62" r="4" fill="#1b1340" stroke="none"/><circle cx="59.6" cy="60" r="1.6" fill="#fff" stroke="none"/></g>
      <g class="c-eye"><ellipse cx="83" cy="60" rx="7" ry="8" fill="#fff" stroke-width="2.5"/><circle cx="82" cy="62" r="4" fill="#1b1340" stroke="none"/><circle cx="83.6" cy="60" r="1.6" fill="#fff" stroke="none"/></g>
      <ellipse cx="70" cy="76" rx="6" ry="4" fill="#ff9db1" stroke-width="2.5"/>
      <path d="M62 82 Q70 89 78 82" fill="none" stroke="#ff9db1" stroke-width="3"/>
      <circle cx="47" cy="76" r="5" fill="#ff9db1" stroke="none" opacity=".55"/>
      <circle cx="93" cy="76" r="5" fill="#ff9db1" stroke="none" opacity=".55"/>
    </g></svg>`,
  },
  cat: {
    label: "Cat",
    tile: "#ffd9b0",
    svg: `<svg viewBox="0 0 140 150" aria-hidden="true"><g ${OUT}>
      <g class="c-tail"><path d="M98 122 Q130 112 124 82 Q122 70 112 74" fill="none" stroke-width="17"/><path d="M98 122 Q130 112 124 82 Q122 70 112 74" fill="none" stroke="#ffa25a" stroke-width="10"/></g>
      <ellipse cx="54" cy="141" rx="13" ry="7" fill="#ffa25a"/>
      <ellipse cx="86" cy="141" rx="13" ry="7" fill="#ffa25a"/>
      <ellipse cx="70" cy="114" rx="28" ry="26" fill="#ffa25a"/>
      <ellipse cx="70" cy="119" rx="15" ry="14" fill="#ffe6c7" stroke="none"/>
      <ellipse cx="41" cy="110" rx="9" ry="16" transform="rotate(18 41 110)" fill="#ffa25a"/>
      <g class="c-wave"><ellipse cx="99" cy="110" rx="9" ry="16" transform="rotate(-18 99 110)" fill="#ffa25a"/></g>
      <g class="c-ear c-ear-l"><path d="M34 44 L38 8 L62 28 Z" fill="#ffa25a"/><path d="M41 36 L43 19 L54 28 Z" fill="#ffb3c1" stroke="none"/></g>
      <g class="c-ear c-ear-r"><path d="M106 44 L102 8 L78 28 Z" fill="#ffa25a"/><path d="M99 36 L97 19 L86 28 Z" fill="#ffb3c1" stroke="none"/></g>
      <ellipse cx="70" cy="60" rx="42" ry="36" fill="#ffa25a"/>
      <path d="M70 26 V38 M58 28 L60 38 M82 28 L80 38" fill="none" stroke="#d9792a" stroke-width="4"/>
      <ellipse cx="70" cy="77" rx="16" ry="11" fill="#ffe6c7" stroke="none"/>
      <g class="c-eye" stroke="none"><ellipse cx="52" cy="58" rx="6.5" ry="8" fill="#1b1340"/><circle cx="54.5" cy="55" r="2.5" fill="#fff"/></g>
      <g class="c-eye" stroke="none"><ellipse cx="88" cy="58" rx="6.5" ry="8" fill="#1b1340"/><circle cx="90.5" cy="55" r="2.5" fill="#fff"/></g>
      <path d="M65 70 H75 L70 77 Z" fill="#ff6f8f" stroke-width="2.5"/>
      <path d="M70 77 V82 M70 82 Q63 88 57 83 M70 82 Q77 88 83 83" fill="none" stroke-width="2.5"/>
      <path d="M40 74 H18 M42 80 L20 88 M100 74 H122 M98 80 L120 88" fill="none" stroke-width="2.5"/>
      <circle cx="44" cy="72" r="5" fill="#ff8fa3" stroke="none" opacity=".6"/>
      <circle cx="96" cy="72" r="5" fill="#ff8fa3" stroke="none" opacity=".6"/>
    </g></svg>`,
  },
  dog: {
    label: "Dog",
    tile: "#ffe9a8",
    svg: `<svg viewBox="0 0 140 150" aria-hidden="true"><g ${OUT}>
      <g class="c-tail"><path d="M98 124 Q124 118 120 96" fill="none" stroke-width="17"/><path d="M98 124 Q124 118 120 96" fill="none" stroke="#d9a066" stroke-width="10"/></g>
      <ellipse cx="54" cy="141" rx="13" ry="7" fill="#d9a066"/>
      <ellipse cx="86" cy="141" rx="13" ry="7" fill="#d9a066"/>
      <ellipse cx="70" cy="114" rx="28" ry="26" fill="#d9a066"/>
      <ellipse cx="70" cy="119" rx="15" ry="14" fill="#ffe6c7" stroke="none"/>
      <ellipse cx="41" cy="110" rx="9" ry="16" transform="rotate(18 41 110)" fill="#d9a066"/>
      <g class="c-wave"><ellipse cx="99" cy="110" rx="9" ry="16" transform="rotate(-18 99 110)" fill="#d9a066"/></g>
      <g class="c-ear c-ear-l"><ellipse cx="30" cy="62" rx="14" ry="28" transform="rotate(12 30 62)" fill="#8a5a33"/></g>
      <g class="c-ear c-ear-r"><ellipse cx="110" cy="62" rx="14" ry="28" transform="rotate(-12 110 62)" fill="#8a5a33"/></g>
      <ellipse cx="70" cy="60" rx="38" ry="36" fill="#d9a066"/>
      <ellipse cx="88" cy="52" rx="13" ry="15" fill="#8a5a33" stroke="none"/>
      <ellipse cx="70" cy="77" rx="20" ry="15" fill="#ffe6c7" stroke="none"/>
      <path d="M64 86 Q70 102 76 86 Z" fill="#ff6f8f" class="c-tongue" stroke-width="2.5"/>
      <g class="c-eye" stroke="none"><ellipse cx="52" cy="54" rx="6" ry="7.5" fill="#1b1340"/><circle cx="54.5" cy="51" r="2.4" fill="#fff"/></g>
      <g class="c-eye" stroke="none"><ellipse cx="88" cy="54" rx="6" ry="7.5" fill="#1b1340"/><circle cx="90.5" cy="51" r="2.4" fill="#fff"/></g>
      <ellipse cx="70" cy="69" rx="8" ry="6" fill="#1b1340"/>
      <ellipse cx="67" cy="67" rx="2.4" ry="1.4" fill="#fff" stroke="none"/>
      <path d="M70 75 V80 M70 80 Q62 87 55 81 M70 80 Q78 87 85 81" fill="none" stroke-width="2.5"/>
      <circle cx="44" cy="70" r="5" fill="#ff8fa3" stroke="none" opacity=".6"/>
    </g></svg>`,
  },
};

// =====================================================
// Helpers
// =====================================================
const $ = (id) => document.getElementById(id);

// Talk to the Flask backend. Pass a body to POST, leave it out to GET.
async function api(url, body) {
  const options = body === undefined
    ? { cache: "no-store" }
    : { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) };
  try {
    const res = await fetch(url, options);
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok, status: res.status, data };
  } catch (err) {
    return { ok: false, status: 0, data: { error: "Can't reach the server." } };
  }
}

const screens = {};
document.querySelectorAll(".screen").forEach((s) => { screens[s.id] = s; });

function showScreen(name) {
  if (screens[name].classList.contains("active")) return;
  Object.values(screens).forEach((s) => s.classList.remove("active"));
  screens[name].classList.add("active");
  window.scrollTo(0, 0);
}

let toastTimer;
function toast(text) {
  const el = $("toast");
  el.textContent = text;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 3500);
}

// restart a CSS animation on an element
function replay(element, className) {
  element.classList.remove(className);
  void element.offsetWidth;
  element.classList.add(className);
}

// put a character into a box (only if it changed, so animations don't restart)
function setChar(box, key) {
  if (box.dataset.char !== key) {
    box.innerHTML = CHARS[key].svg;
    box.dataset.char = key;
    box.style.setProperty("--tile", CHARS[key].tile);
  }
}

function launchConfetti() {
  const confetti = $("confetti");
  const colors = ["#ffd23f", "#ff4d8d", "#38b6ff", "#5a3ff0", "#2ee6a6"];
  for (let i = 0; i < 70; i++) {
    const piece = document.createElement("i");
    piece.style.left = Math.random() * 100 + "%";
    piece.style.background = colors[i % colors.length];
    piece.style.animationDuration = 2 + Math.random() * 2 + "s";
    piece.style.animationDelay = Math.random() * 0.6 + "s";
    confetti.appendChild(piece);
  }
  setTimeout(() => { confetti.innerHTML = ""; }, 5000);
}

// ----- number picker: [-] [ 42 ] [+] and a slider that stay in sync -----
// the +/- buttons jump by 1 (easy), 10 (medium) or 100 (hard)
function stepSize(max) { return max >= 10000 ? 100 : max >= 1000 ? 10 : 1; }

function setupNumbox(box) {
  const number = box.querySelector('input[type="number"]');
  const slider = box.querySelector(".slider");
  const maxOf = () => Number(slider.max);
  const clamp = (n) => Math.max(1, Math.min(maxOf(), n));

  number.addEventListener("input", () => {
    const n = Number(number.value);
    if (n >= 1 && n <= maxOf()) slider.value = n;
  });
  slider.addEventListener("input", () => { number.value = slider.value; });
  box.querySelectorAll(".step").forEach((btn) => {
    btn.addEventListener("click", () => {
      const amount = Number(btn.dataset.step) * stepSize(maxOf());
      const next = number.value === "" ? Number(slider.value) : clamp(Number(number.value) + amount);
      number.value = next;
      slider.value = next;
    });
  });
}
document.querySelectorAll(".numbox").forEach(setupNumbox);

// change the highest allowed number of a number picker
function configureNumbox(box, max) {
  const slider = box.querySelector(".slider");
  box.querySelector('input[type="number"]').max = max;
  slider.max = max;
  slider.value = Math.round(max / 2);
  box.dataset.digits = String(max).length;
}

function setNumber(box, value) {
  box.querySelector('input[type="number"]').value = value;
  if (value !== "") box.querySelector(".slider").value = value;
}

// ----- levels: easy 1-100, medium 1-1000, hard 1-10000 -----
const LEVELS = [
  { label: "Easy",   max: 100,   color: "#7ef0c4" },
  { label: "Medium", max: 1000,  color: "#ffd23f" },
  { label: "Hard",   max: 10000, color: "#ff8fb3" },
];
const levelFor = (max) => LEVELS.find((l) => l.max === max) || LEVELS[0];

// builds the three level buttons; onPick(max) runs when one is tapped
function makeLevels(initialMax, onPick) {
  const wrap = document.createElement("div");
  wrap.className = "levels";
  wrap.select = (max) => {
    wrap.querySelectorAll(".level").forEach((b) => {
      b.classList.toggle("selected", Number(b.dataset.max) === max);
    });
  };
  LEVELS.forEach((lv) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "level";
    btn.dataset.max = lv.max;
    btn.style.setProperty("--lv", lv.color);
    btn.innerHTML = "<b>" + lv.label + "</b><small>1\u2013" + lv.max + "</small>";
    btn.addEventListener("click", () => { wrap.select(lv.max); onPick(lv.max); });
    wrap.appendChild(btn);
  });
  wrap.select(initialMax);
  return wrap;
}

// the small "Hard level: 1 to 10000" tag shown above a friend game
function makeLevelChip(where) {
  const chip = document.createElement("p");
  chip.className = "levelchip";
  document.querySelector(where + " .game > h1").after(chip);
  return chip;
}

// =====================================================
// Screen 1 and 2: intro and arena menu
// =====================================================
const crowd = $("crowd");

function buildCrowd() {
  if (crowd.childElementCount) return;
  for (let i = 0; i < 26; i++) {
    const head = document.createElement("i");
    head.style.marginBottom = Math.random() * 22 + "px";
    if (i % 3 === 0) {
      head.classList.add("flash");
      head.style.setProperty("--delay", (Math.random() * 2.5).toFixed(2) + "s");
    }
    crowd.appendChild(head);
  }
}

function goToArena() {
  clearTimeout(introTimer);
  buildCrowd();
  showScreen("arena");
}

$("friend-icon").innerHTML =
  '<div class="char">' + CHARS.cat.svg + '</div><div class="char">' + CHARS.dog.svg + "</div>";

$("skip").addEventListener("click", goToArena);
$("play-computer").addEventListener("click", () => {
  showScreen("game");
  startGame();
});
$("play-friend").addEventListener("click", () => openSetup("create"));
$("game-menu").addEventListener("click", goToArena);

// =====================================================
// Play with the computer
// =====================================================
const message = $("message");
const guessInput = $("guess");
const attemptsText = $("attempts");
const guessButton = $("submit");
const lowText = $("low");
const highText = $("high");
const windowBar = $("window");
const historyList = $("history");
const numSingle = $("num-single");

let singleMax = Number(localStorage.getItem("gg-level")) || 100;
if (!LEVELS.some((l) => l.max === singleMax)) singleMax = 100;
let gameOver = false;
let low = 1;
let high = singleMax;

// level buttons go above the range bar
const levelsSingle = makeLevels(singleMax, (max) => {
  singleMax = max;
  localStorage.setItem("gg-level", max);
  startGame();
});
document.querySelector("#game .range").before(levelsSingle);

function drawRange(lo, hi, lowEl, highEl, bar, max) {
  lowEl.textContent = lo;
  highEl.textContent = hi;
  bar.style.left = ((lo - 1) / max) * 100 + "%";
  bar.style.width = ((hi - lo + 1) / max) * 100 + "%";
}

function setMessage(text, type = "") {
  message.textContent = text;
  message.className = "message " + type;
}

function addChip(list, value, result, near) {
  const chip = document.createElement("li");
  chip.textContent = value;
  chip.className = result + (near ? " near" : "");
  list.appendChild(chip);
}

async function startGame() {
  await api("/api/new", { max: singleMax });
  gameOver = false;
  low = 1;
  high = singleMax;
  levelsSingle.select(singleMax);
  configureNumbox(numSingle, singleMax);
  drawRange(low, high, lowText, highText, windowBar, singleMax);
  windowBar.classList.remove("won");
  historyList.innerHTML = "";
  $("confetti").innerHTML = "";
  attemptsText.textContent = "0";
  setMessage("New game! I'm thinking of a number from 1 to " + singleMax + ".");
  numSingle.disabled = false;
  guessButton.disabled = false;
  setNumber(numSingle, "");
  guessInput.focus();
}

async function makeGuess() {
  if (gameOver) return;
  const guess = Number(guessInput.value);

  const { ok, data } = await api("/api/guess", { guess });
  if (!ok) {
    setMessage(data.error, "error");
    replay(numSingle.querySelector(".numpad"), "shake");
    return;
  }

  attemptsText.textContent = data.attempts;
  addChip(historyList, guess, data.result, data.near);
  const how = data.near ? "slightly" : "too";      // slightly = close, too = far away

  if (data.result === "low") {
    low = Math.max(low, guess + 1);
    drawRange(low, high, lowText, highText, windowBar, singleMax);
    replay(lowText, "bump");
    setMessage(guess + " is " + how + " low.", "low");
  } else if (data.result === "high") {
    high = Math.min(high, guess - 1);
    drawRange(low, high, lowText, highText, windowBar, singleMax);
    replay(highText, "bump");
    setMessage(guess + " is " + how + " high.", "high");
  } else {
    drawRange(guess, guess, lowText, highText, windowBar, singleMax);
    windowBar.classList.add("won");
    const word = data.attempts === 1 ? "try" : "tries";
    setMessage("Correct! You got it in " + data.attempts + " " + word + ".", "win");
    gameOver = true;
    numSingle.disabled = true;
    guessButton.disabled = true;
    launchConfetti();
  }

  if (!gameOver) {
    setNumber(numSingle, "");
    guessInput.focus();
  }
}

guessButton.addEventListener("click", makeGuess);
$("new").addEventListener("click", startGame);
guessInput.addEventListener("keydown", (e) => { if (e.key === "Enter") makeGuess(); });

// =====================================================
// Play with a friend: setup (name + character)
// =====================================================
let mode = "create";            // "create" a room or "join" one from a link
let chosenChar = "goat";
let roomCode = (new URLSearchParams(location.search).get("room") || "").toUpperCase();
let pid = null;                 // your secret id inside the room
let pollTimer = null;
let linkRequested = false;
let myTurnBefore = false;
let celebrated = false;
let setupMax = singleMax;       // the level the room creator picks
let roomMax = 0;                // the level of the room we are in

// level choice on the setup screen (only the room creator sees it)
const levelsSetup = makeLevels(setupMax, (max) => {
  setupMax = max;
  localStorage.setItem("gg-level", max);
});
const levelField = document.createElement("div");
levelField.innerHTML = '<p class="field-label">Choose a level</p>';
levelField.appendChild(levelsSetup);
$("setup-error").before(levelField);
const chipSecret = makeLevelChip("#secret");
const chipDuel = makeLevelChip("#duel");

// when we learn the room's level, set up the number pickers for it
function applyRoomMax(max) {
  if (roomMax === max) return;
  roomMax = max;
  configureNumbox(numSecret, max);
  configureNumbox(numDuel, max);
  const lv = levelFor(max);
  [chipSecret, chipDuel].forEach((chip) => {
    chip.textContent = lv.label + " level: 1 to " + max;
    chip.style.setProperty("--lv", lv.color);
  });
}

function buildPicker() {
  const picker = $("picker");
  Object.entries(CHARS).forEach(([key, info]) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pick";
    btn.dataset.char = key;
    btn.style.setProperty("--tile", info.tile);
    btn.innerHTML = '<div class="char">' + info.svg + "</div><span>" + info.label + "</span>";
    btn.addEventListener("click", () => selectChar(key));
    picker.appendChild(btn);
  });
  selectChar(localStorage.getItem("gg-char") || "goat");
}

function updatePreview() {
  const name = $("name").value.trim();
  $("preview-bubble").textContent = name ? "Hi, I'm " + name + "!" : "Hi there!";
}

function selectChar(key) {
  if (!CHARS[key]) key = "goat";
  chosenChar = key;
  document.querySelectorAll(".pick").forEach((b) => {
    b.classList.toggle("selected", b.dataset.char === key);
  });
  setChar($("preview-char"), key);
}

function openSetup(newMode) {
  mode = newMode;
  $("setup-title").textContent = mode === "create" ? "Who are you?" : "Join the duel!";
  $("setup-go").textContent = mode === "create" ? "Create room" : "Join room";
  $("setup-error").textContent = "";
  levelField.hidden = mode !== "create";
  levelsSetup.select(setupMax);
  $("name").value = localStorage.getItem("gg-name") || "";
  updatePreview();
  showScreen("setup");
  $("name").focus();
}

$("name").addEventListener("input", updatePreview);
$("preview-char").addEventListener("click", () => {
  const box = $("preview-char");
  box.classList.add("cheer");
  setTimeout(() => box.classList.remove("cheer"), 900);
});

async function submitSetup() {
  const name = $("name").value.trim();
  if (!name) {
    $("setup-error").textContent = "Please type your name first.";
    replay($("name"), "shake");
    return;
  }
  localStorage.setItem("gg-name", name);
  localStorage.setItem("gg-char", chosenChar);

  const url = mode === "create" ? "/api/room/create" : "/api/room/join";
  const { ok, data } = await api(url, { name, char: chosenChar, room: roomCode, max: setupMax });
  if (!ok) {
    $("setup-error").textContent = data.error;
    return;
  }
  roomCode = data.room;
  pid = data.pid;
  sessionStorage.setItem("pid-" + roomCode, pid);
  history.replaceState(null, "", "/?room=" + roomCode);
  startPolling();
}

$("setup-go").addEventListener("click", submitSetup);
$("name").addEventListener("keydown", (e) => { if (e.key === "Enter") submitSetup(); });
$("setup-back").addEventListener("click", () => {
  if (mode === "join") history.replaceState(null, "", "/");
  roomCode = "";
  goToArena();
});

// =====================================================
// Play with a friend: the room (the server tells us what to show)
// =====================================================
function startPolling() {
  stopPolling();
  poll();
  pollTimer = setInterval(poll, 1000);
}

function stopPolling() {
  clearInterval(pollTimer);
  pollTimer = null;
}

async function poll() {
  if (!pid) return;
  const { ok, status, data } = await api("/api/room/state?room=" + roomCode + "&pid=" + pid);
  if (!pid) return;                       // we left while waiting
  if (!ok) {
    if (status === 404) {
      toast("That room doesn't exist any more.");
      leaveRoom();
    }
    return;
  }
  renderRoom(data);
}

function renderRoom(s) {
  applyRoomMax(s.max);
  if (s.status === "waiting") showLobby(s);
  else if (s.status === "setup") showSecret(s);
  else showDuel(s);
}

function leaveRoom() {
  stopPolling();
  if (roomCode) sessionStorage.removeItem("pid-" + roomCode);
  pid = null;
  roomCode = "";
  linkRequested = false;
  celebrated = false;
  myTurnBefore = false;
  roomMax = 0;
  $("share-link").value = "";
  $("result").hidden = true;
  history.replaceState(null, "", "/");
  goToArena();
}

// ----- lobby -----
async function shareLink(code) {
  let base = location.origin;
  if (location.hostname === "localhost" || location.hostname === "127.0.0.1") {
    const { ok, data } = await api("/api/lan");
    if (ok) base = location.protocol + "//" + data.ip + (location.port ? ":" + location.port : "");
  }
  return base + "/?room=" + code;
}

function showLobby(s) {
  showScreen("lobby");
  setChar($("lobby-char"), s.me.char);
  $("lobby-name").textContent = s.me.name;
  $("room-code").textContent = roomCode;
  if (!linkRequested) {
    linkRequested = true;
    shareLink(roomCode).then((link) => {
      $("share-link").value = link;
      const text = "Come play a number guessing duel with me! " + link;
      $("wa-share").href = "https://wa.me/?text=" + encodeURIComponent(text);
    });
  }
}

$("copy-link").addEventListener("click", async () => {
  const input = $("share-link");
  try {
    await navigator.clipboard.writeText(input.value);
  } catch (err) {
    input.select();
    document.execCommand("copy");
  }
  toast("Link copied!");
});
$("lobby-cancel").addEventListener("click", leaveRoom);

// ----- pick secret numbers -----
const numSecret = $("num-secret");

function showSecret(s) {
  showScreen("secret");
  $("result").hidden = true;
  setChar($("sec-me-char"), s.me.char);
  setChar($("sec-opp-char"), s.opponent.char);
  $("sec-me-name").textContent = s.me.name;
  $("sec-opp-name").textContent = s.opponent.name;

  const meStatus = $("sec-me-status");
  const oppStatus = $("sec-opp-status");
  meStatus.textContent = s.me.locked ? "Number locked" : "Choosing...";
  oppStatus.textContent = s.opponent.locked ? "Number locked" : "Choosing...";
  meStatus.classList.toggle("ready", s.me.locked);
  oppStatus.classList.toggle("ready", s.opponent.locked);

  const msg = $("secret-msg");
  if (s.me.locked) {
    setNumber(numSecret, s.me.secret);
    numSecret.disabled = true;
    $("lock-btn").disabled = true;
    $("random-btn").disabled = true;
    msg.className = "message";
    msg.textContent = "Locked in! Waiting for " + s.opponent.name + "...";
  } else {
    if (numSecret.disabled) setNumber(numSecret, "");   // a new round started
    numSecret.disabled = false;
    $("lock-btn").disabled = false;
    $("random-btn").disabled = false;
    if (!msg.dataset.shown) {
      msg.className = "message";
      msg.textContent = "Choose a number from 1 to " + s.max + ". Keep it secret!";
      $("secret-input").focus();
    }
  }
  msg.dataset.shown = s.me.locked ? "" : "1";
}

async function lockSecret() {
  const secret = Number($("secret-input").value);
  const { ok, data } = await api("/api/room/secret", { room: roomCode, pid, secret });
  if (!ok) {
    $("secret-msg").textContent = data.error;
    $("secret-msg").className = "message error";
    replay(numSecret.querySelector(".numpad"), "shake");
    return;
  }
  $("secret-msg").className = "message";
  poll();
}

$("lock-btn").addEventListener("click", lockSecret);
$("random-btn").addEventListener("click", () => {
  setNumber(numSecret, 1 + Math.floor(Math.random() * (roomMax || 100)));
  replay($("secret-input"), "bump");
});
$("secret-input").addEventListener("keydown", (e) => { if (e.key === "Enter") lockSecret(); });

// ----- the duel -----
const numDuel = $("num-duel");
let guessKeys = {};

function fillGuesses(list, items, key) {
  const k = JSON.stringify(items);
  if (guessKeys[key] === k) return;
  guessKeys[key] = k;
  list.innerHTML = "";
  items.forEach((g) => addChip(list, g.guess, g.result, g.near));
}

function showDuel(s) {
  showScreen("duel");
  const opp = s.opponent.name;
  const playing = s.status === "playing";
  const myTurn = playing && s.turn === "me";

  setChar($("duel-me-char"), s.me.char);
  setChar($("duel-opp-char"), s.opponent.char);
  $("duel-me-name").textContent = s.me.name;
  $("duel-opp-name").textContent = opp;
  $("their-title").textContent = opp + "'s guesses";

  fillGuesses($("my-guesses"), s.myGuesses, "mine");
  fillGuesses($("their-guesses"), s.theirGuesses, "theirs");

  // what we know about their number so far
  let lo = 1, hi = s.max;
  s.myGuesses.forEach((g) => {
    if (g.result === "low") lo = Math.max(lo, g.guess + 1);
    if (g.result === "high") hi = Math.min(hi, g.guess - 1);
  });
  drawRange(lo, hi, $("duel-low"), $("duel-high"), $("duel-window"), s.max);
  $("range-hint").textContent = opp + "'s number is between";

  // feedback on your latest guess
  const last = s.myGuesses[s.myGuesses.length - 1];
  const lastLine = $("duel-last");
  if (playing && last && last.result !== "correct") {
    lastLine.textContent = "Your last guess, " + last.guess + ", was " + (last.near ? "slightly " : "too ") + last.result + ".";
    lastLine.className = "message small center " + last.result;
  } else {
    lastLine.textContent = "";
  }

  $("panel-me").classList.toggle("active", myTurn);
  $("panel-opp").classList.toggle("active", playing && !myTurn);
  $("bubble-me").textContent = myTurn ? "Your turn!" : "";
  $("bubble-opp").textContent = playing && !myTurn ? "Thinking..." : "";
  numDuel.disabled = !myTurn;
  $("duel-btn").disabled = !myTurn;

  if (playing) {
    $("duel-msg").textContent = myTurn
      ? "Guess " + opp + "'s number!"
      : "Waiting for " + opp + " to guess...";
    $("result").hidden = true;
    celebrated = false;
    if (myTurn && !myTurnBefore) $("duel-input").focus();
  } else {
    const won = s.winner === "me";
    $("duel-msg").textContent = won ? "You found it!" : opp + " found your number!";
    setChar($("result-char"), won ? s.me.char : s.opponent.char);
    $("result-title").textContent = won ? "YOU WIN!" : opp.toUpperCase() + " WINS!";
    $("result-secrets").textContent =
      "Your number was " + s.secrets.me + ". " + opp + "'s number was " + s.secrets.opponent + ".";
    $("result").hidden = false;
    if (!celebrated) {
      celebrated = true;
      if (won) launchConfetti();
    }
  }
  myTurnBefore = myTurn;
}

async function sendGuess() {
  const input = $("duel-input");
  const guess = Number(input.value);
  const { ok, data } = await api("/api/room/guess", { room: roomCode, pid, guess });
  if (!ok) {
    $("duel-msg").textContent = data.error;
    replay(numDuel.querySelector(".numpad"), "shake");
    return;
  }
  setNumber(numDuel, "");
  poll();
}

$("duel-btn").addEventListener("click", sendGuess);
$("duel-input").addEventListener("keydown", (e) => { if (e.key === "Enter") sendGuess(); });
$("again").addEventListener("click", async () => {
  await api("/api/room/rematch", { room: roomCode, pid });
  guessKeys = {};
  $("confetti").innerHTML = "";
  poll();
});
$("duel-menu").addEventListener("click", leaveRoom);

// =====================================================
// Start
// =====================================================
buildPicker();

let introTimer = null;
if (roomCode) {
  // opened from a friend's link: skip the intro
  buildCrowd();
  const saved = sessionStorage.getItem("pid-" + roomCode);
  if (saved) {
    pid = saved;                 // refreshed the page: rejoin the same room
    startPolling();
  } else {
    openSetup("join");
  }
} else {
  introTimer = setTimeout(goToArena, 5600);
}