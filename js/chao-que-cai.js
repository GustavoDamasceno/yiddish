/* ============================================================
   Chão que Cai · jogo offline de Yiddish
   Fique no chão certo. Se errar, o chão cai.
   ============================================================ */

const LEVELS = {
  easy: { name: "Fácil", tip: "Mais tempo · 2 opções", rounds: 5, choices: 2, timeMs: 12000 },
  medium: { name: "Médio", tip: "Tempo normal · 3 opções", rounds: 6, choices: 3, timeMs: 9000 },
  hard: { name: "Difícil", tip: "Rápido · 4 opções", rounds: 8, choices: 4, timeMs: 6500 },
};

const TOPICS = {
  pronouns: {
    name: "Pronomes",
    tip: "ikh, du, er, zi…",
    askYi: "Quem é?",
    items: [
      { yi: "ikh", pt: "eu" },
      { yi: "du", pt: "você" },
      { yi: "er", pt: "ele" },
      { yi: "zi", pt: "ela" },
      { yi: "es", pt: "isso" },
      { yi: "mir", pt: "nós" },
      { yi: "ir", pt: "vocês" },
      { yi: "zey", pt: "eles" },
    ],
  },
  verbs: {
    name: "Verbos",
    tip: "zayn, hobn, geyn…",
    askYi: "O que significa?",
    items: [
      { yi: "zayn", pt: "ser" },
      { yi: "hobn", pt: "ter" },
      { yi: "geyn", pt: "ir" },
      { yi: "kumen", pt: "vir" },
      { yi: "redn", pt: "falar" },
      { yi: "esn", pt: "comer" },
      { yi: "trinken", pt: "beber" },
      { yi: "lernen", pt: "estudar" },
    ],
  },
  numbers: {
    name: "Números",
    tip: "eyns até tsen",
    askYi: "Qual número?",
    items: [
      { yi: "eyns", pt: "1" },
      { yi: "tsvey", pt: "2" },
      { yi: "dray", pt: "3" },
      { yi: "fir", pt: "4" },
      { yi: "finf", pt: "5" },
      { yi: "zeks", pt: "6" },
      { yi: "zibn", pt: "7" },
      { yi: "akht", pt: "8" },
      { yi: "nayn", pt: "9" },
      { yi: "tsen", pt: "10" },
    ],
  },
  words: {
    name: "Palavras",
    tip: "vaser, broyt, hoyz…",
    askYi: "O que significa?",
    items: [
      { yi: "vaser", pt: "água" },
      { yi: "broyt", pt: "pão" },
      { yi: "hoyz", pt: "casa" },
      { yi: "bukh", pt: "livro" },
      { yi: "a dank", pt: "obrigado" },
      { yi: "gut", pt: "bom" },
      { yi: "yo", pt: "sim" },
      { yi: "neyn", pt: "não" },
      { yi: "mame", pt: "mãe" },
      { yi: "tate", pt: "pai" },
    ],
  },
};

const CHARACTERS = [
  { id: "sholem", name: "Sholem Aleichem", image: "../img/rosto-sholem.png" },
  { id: "peretz", name: "I. L. Peretz", image: "../img/rosto-peretz.png" },
  { id: "kadia", name: "Kadia Molodowsky", image: "../img/rosto-kadia.png" },
  { id: "itzik", name: "Itzik Manger", image: "../img/rosto-itzik.png" },
  { id: "avrom", name: "Avrom Sutzkever", image: "../img/rosto-avrom.png" },
  { id: "moyshe", name: "Moyshe Kulbak", image: "../img/rosto-moyshe.png" },
];

const state = {
  phase: "menu",
  step: "character",
  topic: "pronouns",
  level: "medium",
  character: "kadia",
  menuIndex: 1,
  rounds: [],
  index: 0,
  score: 0,
  lives: 1,
  selected: 0,
  locked: false,
  timerRaf: 0,
  timerStart: 0,
  nextTimer: 0,
};

const root = document.getElementById("game");

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function topicItems(topicId) {
  if (topicId !== "mix") return TOPICS[topicId].items.map((item) => ({ ...item, topic: topicId }));
  return Object.entries(TOPICS).flatMap(([id, topic]) =>
    topic.items.map((item) => ({ ...item, topic: id }))
  );
}

function buildRounds(topicId, levelId) {
  const level = LEVELS[levelId];
  const pool = topicItems(topicId);
  const picked = shuffle(pool).slice(0, Math.min(level.rounds, pool.length));

  return picked.map((item, index) => {
    const sameTopic = pool.filter((other) => other.topic === item.topic && other.yi !== item.yi);
    const askPortuguese = index % 2 === 1;
    const answer = askPortuguese ? item.yi : item.pt;
    const distractors = shuffle(sameTopic)
      .slice(0, level.choices - 1)
      .map((other) => (askPortuguese ? other.yi : other.pt));
    const topic = TOPICS[item.topic];

    return {
      prompt: askPortuguese ? item.pt : item.yi,
      sub: askPortuguese ? "Como se diz em iídiche?" : topic.askYi,
      answer,
      choices: shuffle([answer, ...distractors]),
      learn: `${item.yi} = ${item.pt}`,
    };
  });
}

function currentCharacter() {
  return CHARACTERS.find((character) => character.id === state.character) || CHARACTERS[0];
}

function characterFace(character) {
  return `<img src="${character.image}" alt="${escapeHtml(character.name)}">`;
}

function stepHeader(label) {
  const steps = [
    ["character", "Personagem"],
    ["topic", "Tema"],
    ["level", "Dificuldade"],
  ];
  return `
    <p class="kicker">Prática de Yiddish</p>
    <div class="head">
      <div>
        <h1>Chão que Cai</h1>
        <p class="lead">${label}</p>
      </div>
    </div>
    <ol class="steps">
      ${steps
        .map(
          ([id, name], index) =>
            `<li class="${state.step === id ? "current" : ""}">${index + 1}. ${name}</li>`
        )
        .join("")}
    </ol>
  `;
}

function renderMenu() {
  state.step = "character";
  renderCharacterStep();
}

function renderCharacterStep() {
  state.phase = "menu";
  state.step = "character";
  cancelAnimationFrame(state.timerRaf);
  clearTimeout(state.nextTimer);

  root.innerHTML = `
    <section class="panel">
      ${stepHeader("Escolha o personagem.")}
      <div class="characters" id="characters">
        ${CHARACTERS.map(
          (character) => `
            <button type="button" class="character${state.character === character.id ? " selected" : ""}" data-character="${character.id}" aria-pressed="${state.character === character.id}">
              <span class="character-face">${characterFace(character)}</span>
              <span class="character-name">${character.name}</span>
            </button>`
        ).join("")}
      </div>
      <p class="portrait-credit">Retratos: Sholem Aleichem, I. L. Peretz, Avrom Sutzkever e Moyshe Kulbak em domínio público. Kadia Molodowsky, foto de Epharim Erde, CC BY 3.0. Itzik Manger, foto de Boris Carmi, CC BY 4.0.</p>
      <div class="foot">
        <button type="button" class="done" id="next-step">Continuar [ Enter ]</button>
        <span class="tip">${escapeHtml(currentCharacter().name)}</span>
      </div>
    </section>
  `;

  root.querySelectorAll("[data-character]").forEach((button) => {
    button.addEventListener("click", () => {
      state.character = button.dataset.character;
      try {
        localStorage.setItem("chao-que-cai-character", state.character);
      } catch (error) {}
      renderCharacterStep();
    });
  });

  root.querySelector("#next-step").addEventListener("click", renderTopicStep);
}

function renderTopicStep() {
  state.phase = "menu";
  state.step = "topic";
  cancelAnimationFrame(state.timerRaf);
  clearTimeout(state.nextTimer);

  root.innerHTML = `
    <section class="panel">
      ${stepHeader("Escolha o tema.")}
      <p class="chosen-character">
        <span class="character-face">${characterFace(currentCharacter())}</span>
        <span>${escapeHtml(currentCharacter().name)}</span>
      </p>
      <div class="topics" id="topics">
        ${Object.entries(TOPICS)
          .map(
            ([id, topic]) => `
              <button type="button" class="topic${state.topic === id ? " selected" : ""}" data-topic="${id}">
                <strong>${topic.name}</strong>
                <span>${topic.tip}</span>
              </button>`
          )
          .join("")}
        <button type="button" class="topic${state.topic === "mix" ? " selected" : ""}" data-topic="mix">
          <strong>Misturado</strong>
          <span>Pronomes, verbos, números e palavras</span>
        </button>
      </div>
      <div class="foot">
        <button type="button" class="exit" id="back-step">Voltar</button>
        <button type="button" class="done" id="next-step">Continuar [ Enter ]</button>
      </div>
    </section>
  `;

  root.querySelectorAll("[data-topic]").forEach((button) => {
    button.addEventListener("click", () => {
      state.topic = button.dataset.topic;
      renderTopicStep();
    });
  });

  root.querySelector("#back-step").addEventListener("click", renderCharacterStep);
  root.querySelector("#next-step").addEventListener("click", renderLevelStep);
}

function renderLevelStep() {
  state.phase = "menu";
  state.step = "level";
  cancelAnimationFrame(state.timerRaf);
  clearTimeout(state.nextTimer);

  const topicName = state.topic === "mix" ? "Misturado" : TOPICS[state.topic].name;

  root.innerHTML = `
    <section class="panel">
      ${stepHeader("Escolha a dificuldade.")}
      <p class="chosen-character">
        <span class="character-face">${characterFace(currentCharacter())}</span>
        <span>${escapeHtml(currentCharacter().name)} · ${escapeHtml(topicName)}</span>
      </p>
      <div class="levels" id="levels">
        ${Object.entries(LEVELS)
          .map(
            ([id, level], index) => `
              <button type="button" class="level${state.level === id ? " selected" : ""}" data-level="${id}" data-index="${index}">
                <strong>${level.name}</strong>
                <span>${level.tip}</span>
              </button>`
          )
          .join("")}
      </div>
      <div class="foot">
        <button type="button" class="exit" id="back-step">Voltar</button>
        <button type="button" class="done" id="start">Começar [ Enter ]</button>
      </div>
    </section>
  `;

  root.querySelectorAll("[data-level]").forEach((button) => {
    button.addEventListener("click", () => {
      state.level = button.dataset.level;
      state.menuIndex = Number(button.dataset.index);
      renderLevelStep();
    });
  });

  root.querySelector("#back-step").addEventListener("click", renderTopicStep);
  root.querySelector("#start").addEventListener("click", startGame);
}

function startGame() {
  state.rounds = buildRounds(state.topic, state.level);
  state.index = 0;
  state.score = 0;
  state.lives = 1;
  renderRound();
}

function renderRound() {
  cancelAnimationFrame(state.timerRaf);
  clearTimeout(state.nextTimer);

  const round = state.rounds[state.index];
  if (!round || state.lives <= 0) {
    renderResult();
    return;
  }

  state.phase = "play";
  state.locked = false;
  state.selected = Math.floor(round.choices.length / 2);
  state.timerStart = performance.now();

  root.innerHTML = `
    <section class="panel">
      <div class="head">
        <div>
          <h2>Chão que Cai</h2>
          <p>${escapeHtml(currentCharacter().name)} · Rodada ${state.index + 1}/${state.rounds.length} · Acertos ${state.score} · 1 vida</p>
        </div>
      </div>
      <div class="prompt">
        <div class="big">${escapeHtml(round.prompt)}</div>
        <div class="sub">${escapeHtml(round.sub)}</div>
      </div>
      <div class="timer"><i id="timer"></i></div>
      <div class="stage" id="stage">
        <div class="fall-hero" id="hero" aria-hidden="true">${characterFace(currentCharacter())}</div>
        <div class="platforms" id="platforms"></div>
      </div>
      <p class="feedback" id="feedback">Fique no chão da resposta certa.</p>
      <div class="pad">
        <button type="button" id="pad-left">←</button>
        <button type="button" id="pad-ok">Ficar</button>
        <button type="button" id="pad-right">→</button>
      </div>
      <div class="foot">
        <button type="button" class="exit" id="exit">Sair [ Esc ]</button>
        <span class="tip">← → escolher · Enter confirmar · 1–4</span>
      </div>
    </section>
  `;

  const platforms = root.querySelector("#platforms");
  round.choices.forEach((choice, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "tile";
    button.innerHTML = `<span class="key">${index + 1}</span><span class="text">${escapeHtml(choice)}</span>`;
    button.addEventListener("click", () => {
      if (state.locked) return;
      state.selected = index;
      refreshHighlight();
      lockInChoice();
    });
    platforms.appendChild(button);
  });

  root.querySelector("#exit").addEventListener("click", renderMenu);
  root.querySelector("#pad-left").addEventListener("click", () => moveChoice(-1));
  root.querySelector("#pad-right").addEventListener("click", () => moveChoice(1));
  root.querySelector("#pad-ok").addEventListener("click", () => lockInChoice());

  refreshHighlight();
  state.timerRaf = requestAnimationFrame(tickTimer);
}

function placeHero() {
  const hero = root.querySelector("#hero");
  const stage = root.querySelector("#stage");
  const tile = root.querySelectorAll(".tile")[state.selected];
  if (!hero || !stage || !tile) return;
  const stageBox = stage.getBoundingClientRect();
  const tileBox = tile.getBoundingClientRect();
  hero.style.left = `${tileBox.left - stageBox.left + tileBox.width / 2}px`;
}

function refreshHighlight() {
  root.querySelectorAll(".tile").forEach((tile, index) => {
    tile.classList.toggle("selected", index === state.selected);
  });
  placeHero();
}

function moveChoice(step) {
  if (state.phase !== "play" || state.locked) return;
  const count = state.rounds[state.index].choices.length;
  state.selected = (state.selected + step + count) % count;
  refreshHighlight();
}

function tickTimer() {
  if (state.phase !== "play" || state.locked) return;
  const level = LEVELS[state.level];
  const elapsed = performance.now() - state.timerStart;
  const left = Math.max(0, 1 - elapsed / level.timeMs);
  const bar = root.querySelector("#timer");
  if (bar) {
    bar.style.width = `${left * 100}%`;
    bar.classList.toggle("urgent", left < 0.28);
  }
  if (elapsed >= level.timeMs) {
    lockInChoice(true);
    return;
  }
  state.timerRaf = requestAnimationFrame(tickTimer);
}

function lockInChoice(timedOut) {
  if (state.locked || state.phase !== "play") return;
  state.locked = true;
  state.phase = "resolve";
  cancelAnimationFrame(state.timerRaf);

  const round = state.rounds[state.index];
  const chosen = timedOut ? "" : round.choices[state.selected];
  const correct = chosen === round.answer;
  const tiles = [...root.querySelectorAll(".tile")];
  const hero = root.querySelector("#hero");
  const feedback = root.querySelector("#feedback");

  tiles.forEach((tile, index) => {
    const isAnswer = round.choices[index] === round.answer;
    tile.classList.toggle("correct", isAnswer);
    if (!isAnswer) {
      tile.classList.add("wrong");
      tile.classList.add("falling");
    }
  });

  if (correct) {
    state.score += 1;
    if (hero) hero.classList.add("safe");
    if (feedback) feedback.textContent = `Gut! ${round.learn}`;
  } else {
    state.lives -= 1;
    if (hero) hero.classList.add("fall");
    if (feedback) {
      feedback.textContent = timedOut
        ? `O tempo acabou. ${round.learn}`
        : `O chão caiu. ${round.learn}`;
    }
  }

  state.nextTimer = window.setTimeout(() => {
    state.index += 1;
    renderRound();
  }, correct ? 900 : 1200);
}

function renderResult() {
  state.phase = "result";
  cancelAnimationFrame(state.timerRaf);
  const total = state.rounds.length;
  const percent = total ? Math.round((state.score / total) * 100) : 0;
  let message = "Gut gemakht!";
  if (state.lives <= 0) message = "O chão cedeu. Tente de novo.";
  else if (percent < 40) message = "Quase! Tente de novo no fácil.";
  else if (percent < 70) message = "Yo! Você está pegando o jeito.";
  else if (percent < 100) message = "Mamesh gut! Quase perfeito.";
  else message = "Campeão da biblioteca!";

  root.innerHTML = `
    <section class="panel result">
      <p class="kicker">Fim da partida</p>
      <h2>Chão que Cai</h2>
      <p class="detail">${message}</p>
      <div class="score">${state.score}/${total}</div>
      <p class="detail">${LEVELS[state.level].name} · ${percent}%</p>
      <div class="foot">
        <button type="button" class="done" id="again">Jogar de novo [ Enter ]</button>
        <button type="button" class="exit" id="menu">Menu [ Esc ]</button>
      </div>
    </section>
  `;

  root.querySelector("#again").addEventListener("click", startGame);
  root.querySelector("#menu").addEventListener("click", renderMenu);
}

function isGameExpanded() {
  const shell = document.getElementById("fall-game-shell");
  return document.fullscreenElement === shell || shell.classList.contains("is-expanded");
}

function updateFullscreenButton() {
  const button = document.getElementById("fall-fullscreen");
  if (!button) return;
  button.textContent = isGameExpanded() ? "Sair da tela cheia" : "Tela cheia";
}

async function toggleFullscreen() {
  const shell = document.getElementById("fall-game-shell");
  if (!shell) return;

  if (document.fullscreenElement === shell) {
    await document.exitFullscreen();
    return;
  }

  if (shell.classList.contains("is-expanded")) {
    shell.classList.remove("is-expanded");
    updateFullscreenButton();
    if (state.phase === "play") placeHero();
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

  updateFullscreenButton();
  if (state.phase === "play") placeHero();
}

function onKey(event) {
  const key = event.key;
  const shell = document.getElementById("fall-game-shell");

  if (key === "Escape" && shell && shell.classList.contains("is-expanded")) {
    shell.classList.remove("is-expanded");
    updateFullscreenButton();
    if (state.phase === "play") placeHero();
    return;
  }

  if (state.phase === "menu") {
    if (key === "Escape") {
      if (state.step === "level") renderTopicStep();
      else if (state.step === "topic") renderCharacterStep();
      return;
    }

    if (state.step === "level") {
      const ids = Object.keys(LEVELS);
      if (key === "ArrowLeft" || key === "a" || key === "A") {
        event.preventDefault();
        state.menuIndex = (state.menuIndex + ids.length - 1) % ids.length;
        state.level = ids[state.menuIndex];
        renderLevelStep();
      } else if (key === "ArrowRight" || key === "d" || key === "D") {
        event.preventDefault();
        state.menuIndex = (state.menuIndex + 1) % ids.length;
        state.level = ids[state.menuIndex];
        renderLevelStep();
      } else if (key === "Enter" || key === " ") {
        event.preventDefault();
        startGame();
      }
      return;
    }

    if (key === "Enter" || key === " ") {
      event.preventDefault();
      if (state.step === "character") renderTopicStep();
      else if (state.step === "topic") renderLevelStep();
    }
    return;
  }

  if (state.phase === "result") {
    if (key === "Enter" || key === " ") {
      event.preventDefault();
      startGame();
    } else if (key === "Escape") {
      renderMenu();
    }
    return;
  }

  if (key === "Escape") {
    renderMenu();
    return;
  }

  if (state.phase !== "play" || state.locked) return;

  if (key === "ArrowLeft" || key === "a" || key === "A") {
    event.preventDefault();
    moveChoice(-1);
  } else if (key === "ArrowRight" || key === "d" || key === "D") {
    event.preventDefault();
    moveChoice(1);
  } else if (key === "Enter" || key === " ") {
    event.preventDefault();
    lockInChoice();
  } else if (/^[1-4]$/.test(key)) {
    const index = Number(key) - 1;
    if (index < state.rounds[state.index].choices.length) {
      state.selected = index;
      refreshHighlight();
      lockInChoice();
    }
  }
}

function initFallGamePage() {
  initSharedLayout();

  try {
    const saved = localStorage.getItem("chao-que-cai-character");
    if (CHARACTERS.some((character) => character.id === saved)) state.character = saved;
  } catch (error) {}

  const fullscreenButton = document.getElementById("fall-fullscreen");
  if (fullscreenButton) {
    fullscreenButton.addEventListener("click", () => {
      toggleFullscreen();
    });
  }

  document.addEventListener("fullscreenchange", () => {
    updateFullscreenButton();
    if (state.phase === "play") placeHero();
  });

  window.addEventListener("keydown", onKey);
  window.addEventListener("resize", () => {
    if (state.phase === "play") placeHero();
  });

  renderMenu();
}

document.addEventListener("DOMContentLoaded", initFallGamePage);
