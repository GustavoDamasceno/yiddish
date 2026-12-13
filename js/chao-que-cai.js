/* ============================================================
   Chão que Cai · jogo offline de Yiddish
   Fique no chão certo. Se errar, o chão cai.
   ============================================================ */

const LEVEL_TIMES = [10000, 8000, 6200, 5000, 4000, 3200, 2600];

const TOPICS = {
  pronouns: {
    name: "Pronomes",
    tip: "ikh, du, er, zi…",
    askYi: "O que significa?",
    items: FALL_BANK.pronouns,
  },
  verbs: {
    name: "Verbos",
    tip: "zayn, hobn, geyn…",
    askYi: "O que significa?",
    items: FALL_BANK.verbs,
  },
  numbers: {
    name: "Números",
    tip: "nul, eyns, 1 + 1…",
    askYi: "Qual número?",
    items: FALL_BANK.numbers,
  },
  words: {
    name: "Palavras",
    tip: "vaser, broyt, hoyz…",
    askYi: "O que significa?",
    items: FALL_BANK.words,
  },
  colors: {
    name: "Cores",
    tip: "royt, bloy, grin…",
    askYi: "Qual cor?",
    items: FALL_BANK.colors,
  },
};

const COLOR_SWATCHES = Object.fromEntries(
  TOPICS.colors.items.flatMap((item) => [
    [item.yi, item.swatch],
    [item.pt, item.swatch],
  ])
);

function colorSwatch(label) {
  const color = COLOR_SWATCHES[label];
  if (!color) return "";
  const light = ["vays", "branco", "gel", "amarelo", "bezh", "bege", "krem", "creme", "zilber", "prateado", "hell gel", "amarelo-claro", "hell gro", "cinza-claro", "shney vays", "branco-neve", "zamd gel", "areia"].includes(label);
  return `<span class="color-swatch${light ? " color-swatch--light" : ""}" style="background:${color}" aria-hidden="true"></span>`;
}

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
  character: "kadia",
  round: null,
  lastYi: "",
  deck: [],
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

function choicesForLevel(level) {
  return level === 1 ? 2 : level === 2 ? 3 : 4;
}

function timeForLevel(level) {
  const base = LEVEL_TIMES[Math.min(level, LEVEL_TIMES.length) - 1];
  const extra = Math.max(0, level - LEVEL_TIMES.length);
  return Math.max(1800, base - extra * 200);
}

function currentPace() {
  const level = Math.floor(state.index / 5) + 1;
  return { level, choices: choicesForLevel(level), timeMs: timeForLevel(level) };
}

function itemKey(item) {
  return `${item.topic}:${item.id || item.yi}`;
}

function drawItem(pool) {
  if (!state.deck.length) {
    state.deck = shuffle(pool);
    if (state.lastYi && state.deck.length > 1 && itemKey(state.deck[0]) === state.lastYi) {
      [state.deck[0], state.deck[1]] = [state.deck[1], state.deck[0]];
    }
  }
  const item = state.deck.shift();
  state.lastYi = itemKey(item);
  return item;
}

function numberValue(item) {
  if (Number.isFinite(item.value)) return item.value;
  const parsed = Number(item.pt);
  return Number.isFinite(parsed) ? parsed : NaN;
}

function pickDistractors(item, sameTopic, count, level, askPortuguese) {
  const labelOf = (other) => (askPortuguese ? other.yi : other.pt);
  const ranked = sameTopic
    .filter((other) => labelOf(other) !== (askPortuguese ? item.yi : item.pt))
    .map((other) => {
      let score = Math.random();
      if (level >= 3 && other.yi[0] === item.yi[0]) score += 2;
      if (level >= 3 && Math.abs(other.yi.length - item.yi.length) <= 1) score += 1;
      if (item.topic === "numbers" && (item.math || level >= 4)) {
        const diff = Math.abs(numberValue(item) - numberValue(other));
        if (Number.isFinite(diff)) score += Math.max(0, 10 - diff);
      }
      if (level >= 5 && other.pt[0] === item.pt[0]) score += 2;
      return { other, score };
    })
    .sort((a, b) => b.score - a.score);

  const picked = [];
  const used = new Set([askPortuguese ? item.yi : item.pt]);
  ranked.forEach(({ other }) => {
    const label = labelOf(other);
    if (picked.length >= count || used.has(label)) return;
    used.add(label);
    picked.push(label);
  });
  return picked;
}

function buildRound(topicId) {
  const pace = currentPace();
  const pool = topicItems(topicId);
  const item = drawItem(pool);

  const sameTopic = pool.filter((other) => {
    if (other.topic !== item.topic || other.yi === item.yi) return false;
    if (!item.math && other.math) return false;
    return true;
  });
  const askPortuguese = item.math ? true : state.index % 2 === 1;
  const answer = askPortuguese ? item.yi : item.pt;
  const choiceCount = Math.min(pace.choices, sameTopic.length + 1);
  const distractors = pickDistractors(item, sameTopic, choiceCount - 1, pace.level, askPortuguese);
  const topic = TOPICS[item.topic];

  return {
    prompt: askPortuguese ? item.pt : item.yi,
    sub: item.math ? "Qual o resultado?" : askPortuguese ? "Como se diz em Yiddish?" : item.ask || topic.askYi,
    answer,
    choices: shuffle([answer, ...distractors]),
    learn: item.math ? `${item.pt} = ${item.yi}` : `${item.yi} = ${item.pt}`,
    topic: item.topic,
    askPortuguese,
    swatch: item.swatch || "",
    level: pace.level,
    timeMs: pace.timeMs,
  };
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
          <span>Pronomes, verbos, números, palavras e cores</span>
        </button>
      </div>
      <p class="lead">A partida segue até um erro. A cada 5 perguntas o nível sobe e o tempo fica mais rápido.</p>
      <div class="foot">
        <button type="button" class="exit" id="back-step">Voltar</button>
        <button type="button" class="done" id="start">Começar [ Enter ]</button>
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
  root.querySelector("#start").addEventListener("click", startGame);
}

function startGame() {
  state.index = 0;
  state.score = 0;
  state.lives = 1;
  state.lastYi = "";
  state.deck = [];
  state.round = null;
  renderRound();
}

function renderRound() {
  cancelAnimationFrame(state.timerRaf);
  clearTimeout(state.nextTimer);

  if (state.lives <= 0) {
    renderResult();
    return;
  }

  state.round = buildRound(state.topic);
  const round = state.round;

  state.phase = "play";
  state.locked = false;
  state.selected = Math.floor(round.choices.length / 2);
  state.timerStart = performance.now();

  root.innerHTML = `
    <section class="panel">
      <div class="head">
        <div>
          <h2>Chão que Cai</h2>
          <p>${escapeHtml(currentCharacter().name)} · Pergunta ${state.index + 1} · Nível ${round.level} · ${round.choices.length} opções · ${Math.round(round.timeMs / 100) / 10} s · Acertos ${state.score}</p>
        </div>
      </div>
      <div class="prompt">
        <div class="big">${round.topic === "colors" && round.askPortuguese ? colorSwatch(round.prompt) : ""}${escapeHtml(round.prompt)}</div>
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
    const showSwatch = round.topic === "colors" && !round.askPortuguese;
    button.innerHTML = `<span class="key">${index + 1}</span><span class="text">${showSwatch ? colorSwatch(choice) : ""}${escapeHtml(choice)}</span>`;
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
  const count = state.round.choices.length;
  state.selected = (state.selected + step + count) % count;
  refreshHighlight();
}

function tickTimer() {
  if (state.phase !== "play" || state.locked) return;
  const timeMs = state.round.timeMs;
  const elapsed = performance.now() - state.timerStart;
  const left = Math.max(0, 1 - elapsed / timeMs);
  const bar = root.querySelector("#timer");
  if (bar) {
    bar.style.width = `${left * 100}%`;
    bar.classList.toggle("urgent", left < 0.28);
  }
  if (elapsed >= timeMs) {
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

  const round = state.round;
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
    const nextLevel = Math.floor((state.index + 1) / 5) + 1;
    if (feedback) {
      if (nextLevel > round.level) {
        feedback.textContent = `Gut! ${round.learn} Nível ${nextLevel}: ${choicesForLevel(nextLevel)} opções, ${Math.round(timeForLevel(nextLevel) / 100) / 10} s.`;
      } else {
        feedback.textContent = `Gut! ${round.learn}`;
      }
    }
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
    if (!correct) {
      renderResult();
      return;
    }
    state.index += 1;
    renderRound();
  }, correct ? 900 : 1200);
}

function renderResult() {
  state.phase = "result";
  cancelAnimationFrame(state.timerRaf);
  const level = state.round ? state.round.level : 1;
  let message = "O chão cedeu. Tente de novo.";
  if (state.score >= 15) message = "Campeão da biblioteca!";
  else if (state.score >= 10) message = "Mamesh gut! Você segurou bem o chão.";
  else if (state.score >= 5) message = "Yo! Você está pegando o jeito.";

  root.innerHTML = `
    <section class="panel result">
      <p class="kicker">Fim da partida</p>
      <h2>Chão que Cai</h2>
      <p class="detail">${message}</p>
      <div class="score">${state.score}</div>
      <p class="detail">${state.score === 1 ? "1 acerto" : `${state.score} acertos`} · Nível ${level}</p>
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
      if (state.step === "topic") renderCharacterStep();
      return;
    }

    if (key === "Enter" || key === " ") {
      event.preventDefault();
      if (state.step === "character") renderTopicStep();
      else if (state.step === "topic") startGame();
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
    if (state.round && index < state.round.choices.length) {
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
