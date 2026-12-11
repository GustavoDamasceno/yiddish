/* ============================================================
   Jogo da forca · prática offline de Yiddish
   Uma palavra é definida. Cada erro desenha a forca.
   ============================================================ */

const HANG_MAX_MISSES = 6;
const HANG_LETTERS = "abcdefghijklmnopqrstuvwxyz".split("");

const HANG_TOPICS = [
  { id: "words", name: "Palavras" },
  { id: "verbs", name: "Verbos" },
  { id: "colors", name: "Cores" },
  { id: "mix", name: "Misturado" },
];

const hangState = {
  topic: "mix",
  word: "",
  hint: "",
  guessed: [],
  misses: 0,
  status: "play",
  lastWord: "",
};

const hangRoot = document.getElementById("hang-game");
let hangShownMisses = 0;
let hangShownWord = "";
let hangShownMask = "";

function hangEscape(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function hangPool() {
  const source =
    hangState.topic === "mix"
      ? [...FALL_BANK.words, ...FALL_BANK.verbs, ...FALL_BANK.colors]
      : FALL_BANK[hangState.topic] || FALL_BANK.words;

  return source
    .map((item) => ({
      word: String(item.yi || "").toLowerCase(),
      hint: item.pt,
    }))
    .filter((item) => /^[a-z]+(?: [a-z]+)*$/.test(item.word));
}

function hangPickWord() {
  const pool = hangPool();
  const choices = pool.filter((item) => item.word !== hangState.lastWord);
  const list = choices.length ? choices : pool;
  const picked = list[Math.floor(Math.random() * list.length)];
  hangState.word = picked.word;
  hangState.hint = picked.hint;
  hangState.lastWord = picked.word;
  hangState.guessed = [];
  hangState.misses = 0;
  hangState.status = "play";
}

function hangMasked() {
  return hangState.word
    .split("")
    .map((letter) => {
      if (letter === " ") return " ";
      return hangState.guessed.includes(letter) ? letter : "_";
    })
    .join("");
}

function hangWon() {
  return hangState.word
    .split("")
    .every((letter) => letter === " " || hangState.guessed.includes(letter));
}

function hangPartClass(step, animateNew) {
  const on = hangState.misses >= step;
  const draw = animateNew && hangState.misses === step;
  return `hang-part hang-step-${step}${on ? " is-on" : ""}${draw ? " is-draw" : ""}`;
}

function hangFace() {
  if (hangState.status === "lost") {
    return `
      <path class="hang-face" d="M156 84l6 6M162 84l-6 6"/>
      <path class="hang-face" d="M172 84l6 6M178 84l-6 6"/>
      <path class="hang-face" d="M160 98c4-3 10-3 14 0"/>
    `;
  }
  if (hangState.misses >= 4) {
    return `
      <circle class="hang-eye" cx="160" cy="86" r="1.7"/>
      <circle class="hang-eye" cx="176" cy="86" r="1.7"/>
      <path class="hang-face" d="M160 98c4-3.5 10-3.5 14 0"/>
    `;
  }
  return `
    <circle class="hang-eye" cx="160" cy="86" r="1.7"/>
    <circle class="hang-eye" cx="176" cy="86" r="1.7"/>
    <path class="hang-face" d="M161 97c3.5 2.4 9.5 2.4 13 0"/>
  `;
}

function hangFigure() {
  const animateNew = hangState.word === hangShownWord && hangState.misses === hangShownMisses + 1;
  const mood =
    hangState.status === "lost" ? " is-lost" : hangState.status === "won" ? " is-won" : hangState.misses > 0 ? " is-hanging" : "";

  return `
    <svg class="hang-figure${mood}" viewBox="0 0 280 260" role="img" aria-label="Forca com ${hangState.misses} de ${HANG_MAX_MISSES} erros">
      <ellipse class="hang-ground" cx="128" cy="236" rx="92" ry="8"/>
      <path class="hang-wood hang-wood-base" d="M28 214h132c4 0 7 3 7 7v8c0 4-3 7-7 7H28c-4 0-7-3-7-7v-8c0-4 3-7 7-7z"/>
      <path class="hang-wood" d="M46 214V42c0-6 5-11 11-11h8c6 0 11 5 11 11v172"/>
      <path class="hang-wood hang-wood-beam" d="M54 34h132c6 0 10 4 10 10v6c0 6-4 10-10 10H54"/>
      <path class="hang-wood-grain" d="M58 52v146M64 48v154"/>
      <path class="hang-brace" d="M74 78l38-30"/>
      <path class="hang-rope" d="M176 50c0 8 0 14 0 20"/>
      <circle class="hang-knot" cx="176" cy="72" r="3.2"/>
      <g class="hang-person">
        <g class="${hangPartClass(1, animateNew)} hang-head">
          <circle class="hang-head-fill" cx="176" cy="90" r="18"/>
          ${hangFace()}
        </g>
        <g class="${hangPartClass(2, animateNew)}">
          <path class="hang-stroke" pathLength="1" d="M176 108v8"/>
          <path class="hang-body" d="M162 116h28c3 0 5 3 5 6v34c0 4-3 7-7 7h-24c-4 0-7-3-7-7v-34c0-3 2-6 5-6z"/>
          <path class="hang-coat" d="M176 118v42"/>
        </g>
        <path class="${hangPartClass(3, animateNew)} hang-stroke" pathLength="1" d="M160 124c-12 6-20 16-22 28"/>
        <path class="${hangPartClass(4, animateNew)} hang-stroke" pathLength="1" d="M192 124c12 6 20 16 22 28"/>
        <g class="${hangPartClass(5, animateNew)}">
          <path class="hang-stroke" pathLength="1" d="M168 162c-4 14-8 24-12 34"/>
          <path class="hang-shoe" d="M148 196h16c2 0 3 2 2 4h-18c-2-1-2-4 0-4z"/>
        </g>
        <g class="${hangPartClass(6, animateNew)}">
          <path class="hang-stroke" pathLength="1" d="M184 162c4 14 8 24 12 34"/>
          <path class="hang-shoe" d="M188 196h16c2 0 2 3 0 4h-18c-1-2 0-4 2-4z"/>
        </g>
      </g>
    </svg>
  `;
}

function hangGuess(letter) {
  if (hangState.status !== "play") return;
  const value = String(letter || "").toLowerCase();
  if (!/^[a-z]$/.test(value) || hangState.guessed.includes(value)) return;

  hangState.guessed.push(value);
  if (!hangState.word.includes(value)) hangState.misses += 1;

  if (hangWon()) hangState.status = "won";
  else if (hangState.misses >= HANG_MAX_MISSES) hangState.status = "lost";

  renderHangman();
}

function renderHangman() {
  const revealed = hangState.status === "lost" ? hangState.word : hangMasked();
  const wrong = hangState.guessed.filter((letter) => !hangState.word.includes(letter));
  const message =
    hangState.status === "won"
      ? `Gut! ${hangState.word} = ${hangState.hint}`
      : hangState.status === "lost"
        ? `A forca se completou. A palavra era ${hangState.word} = ${hangState.hint}`
        : "Escolha uma letra.";

  const previousMask = hangState.word === hangShownWord ? hangShownMask : "";

  hangRoot.innerHTML = `
    <section class="hang-panel${hangState.status === "won" ? " is-won" : ""}${hangState.status === "lost" ? " is-lost" : ""}">
      <div class="hang-topics" role="group" aria-label="Tema da palavra">
        ${HANG_TOPICS.map(
          (topic) => `
            <button type="button" class="hang-topic${hangState.topic === topic.id ? " selected" : ""}" data-topic="${topic.id}">
              ${topic.name}
            </button>`
        ).join("")}
      </div>
      <div class="hang-stage">
        ${hangFigure()}
        <div class="hang-copy">
          <p class="hang-hint">Dica: ${hangEscape(hangState.hint)}</p>
          <p class="hang-word" aria-label="Palavra">${revealed
            .split("")
            .map((letter, index) => {
              if (letter === " ") return `<span class="hang-gap"></span>`;
              const fresh = letter !== "_" && previousMask[index] === "_";
              return `<span class="hang-slot${letter !== "_" ? " is-filled" : ""}${fresh ? " is-fresh" : ""}">${hangEscape(letter)}</span>`;
            })
            .join("")}</p>
          <p class="hang-meta">Erros ${hangState.misses} de ${HANG_MAX_MISSES}</p>
          <p class="hang-wrong">Letras erradas: ${wrong.length ? wrong.join(", ") : "nenhuma"}</p>
          <p class="hang-feedback">${hangEscape(message)}</p>
        </div>
      </div>
      <div class="hang-keys">
        ${HANG_LETTERS.map((letter) => {
          const used = hangState.guessed.includes(letter);
          const hit = used && hangState.word.includes(letter);
          const miss = used && !hangState.word.includes(letter);
          return `<button type="button" class="hang-key${hit ? " is-hit" : ""}${miss ? " is-miss" : ""}" data-letter="${letter}" ${used || hangState.status !== "play" ? "disabled" : ""}>${letter}</button>`;
        }).join("")}
      </div>
      <div class="hang-foot">
        <button type="button" class="hang-new" id="hang-new">Nova palavra</button>
      </div>
    </section>
  `;

  hangRoot.querySelectorAll("[data-topic]").forEach((button) => {
    button.addEventListener("click", () => {
      hangState.topic = button.dataset.topic;
      hangPickWord();
      renderHangman();
    });
  });

  hangRoot.querySelectorAll("[data-letter]").forEach((button) => {
    button.addEventListener("click", () => hangGuess(button.dataset.letter));
  });

  hangRoot.querySelector("#hang-new").addEventListener("click", () => {
    hangPickWord();
    renderHangman();
  });

  hangShownMisses = hangState.misses;
  hangShownWord = hangState.word;
  hangShownMask = hangState.status === "lost" ? hangState.word : hangMasked();
}

function hangIsExpanded() {
  const shell = document.getElementById("hang-shell");
  return document.fullscreenElement === shell || shell.classList.contains("is-expanded");
}

function hangUpdateFullscreen() {
  const button = document.getElementById("hang-fullscreen");
  if (!button) return;
  button.textContent = hangIsExpanded() ? "Sair da tela cheia" : "Tela cheia";
}

async function hangToggleFullscreen() {
  const shell = document.getElementById("hang-shell");
  if (!shell) return;

  if (document.fullscreenElement === shell) {
    await document.exitFullscreen();
    return;
  }

  if (shell.classList.contains("is-expanded")) {
    shell.classList.remove("is-expanded");
    hangUpdateFullscreen();
    return;
  }

  if (shell.requestFullscreen) {
    try {
      await shell.requestFullscreen();
      return;
    } catch (error) {
      shell.classList.add("is-expanded");
    }
  } else {
    shell.classList.add("is-expanded");
  }

  hangUpdateFullscreen();
}

function hangOnKey(event) {
  const shell = document.getElementById("hang-shell");
  if (event.key === "Escape" && shell && shell.classList.contains("is-expanded")) {
    shell.classList.remove("is-expanded");
    hangUpdateFullscreen();
    return;
  }

  if (event.key === "Enter" && hangState.status !== "play") {
    event.preventDefault();
    hangPickWord();
    renderHangman();
    return;
  }

  if (/^[a-zA-Z]$/.test(event.key)) hangGuess(event.key);
}

function initHangmanPage() {
  initSharedLayout();

  const fullscreenButton = document.getElementById("hang-fullscreen");
  if (fullscreenButton) fullscreenButton.addEventListener("click", hangToggleFullscreen);

  document.addEventListener("fullscreenchange", hangUpdateFullscreen);
  window.addEventListener("keydown", hangOnKey);

  hangPickWord();
  renderHangman();
}

document.addEventListener("DOMContentLoaded", initHangmanPage);
