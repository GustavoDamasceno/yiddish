/* ============================================================
   Yidish Velt Brasil · Página de Números
   Dados: numbersCardinals, numbersTens, numbersQuiz…
   ============================================================ */

let quizState = {
  index: 0,
  score: 0,
  selected: null,
  checked: false,
  order: [],
};

function shuffleArray(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function renderNumbersTable(targetId, rows) {
  const labels = siteContent.numbersPage.tableHeaders;
  const body = rows
    .map(
      (row) => `
      <tr>
        <td><strong>${row.number}</strong></td>
        <td class="vocab-yiddish" lang="yi" dir="rtl">${row.yiddish}</td>
        <td>${row.translit}</td>
        <td>${row.meaning}</td>
      </tr>`
    )
    .join("");

  document.getElementById(targetId).innerHTML = `
    <table class="vocab-table">
      <thead>
        <tr>
          <th scope="col">${labels.number}</th>
          <th scope="col">${labels.yiddish}</th>
          <th scope="col">${labels.translit}</th>
          <th scope="col">${labels.meaning}</th>
        </tr>
      </thead>
      <tbody>${body}</tbody>
    </table>
  `;
}

function renderCardinalsGrid() {
  document.getElementById("numbers-cardinals-grid").innerHTML = numbersCardinals
    .map(
      (row) => `
      <article class="number-card">
        <span class="number-card__digit">${row.number}</span>
        <span class="number-card__yiddish" lang="yi" dir="rtl">${row.yiddish}</span>
        <span class="number-card__translit">${row.translit}</span>
        <span class="number-card__meaning">${row.meaning}</span>
      </article>`
    )
    .join("");
}

function renderNumbersPhrases() {
  document.getElementById("numbers-phrases").innerHTML = numbersPhrases
    .map(
      (phrase) => `
      <article class="phrase-card">
        <p class="phrase-card__yiddish" lang="yi" dir="rtl">${phrase.yiddish}</p>
        <p class="phrase-card__translit">${phrase.translit}</p>
        <p class="phrase-card__pt">${phrase.portuguese}</p>
      </article>`
    )
    .join("");
}

function getQuizLabels() {
  return siteContent.numbersPage.quiz;
}

function getCurrentQuestion() {
  return numbersQuiz[quizState.order[quizState.index]];
}

function formatProgress() {
  const labels = getQuizLabels();
  return labels.progressLabel
    .replace("{current}", String(quizState.index + 1))
    .replace("{total}", String(numbersQuiz.length));
}

function buildQuizQuestionHTML() {
  const labels = getQuizLabels();
  const question = getCurrentQuestion();
  const progress = ((quizState.index + 1) / numbersQuiz.length) * 100;
  const options = shuffleArray(question.options);

  const yiddishBlock = question.yiddish
    ? `<p class="quiz-prompt__yiddish" lang="yi" dir="rtl">${question.yiddish}</p>`
    : "";
  const translitBlock = question.translit
    ? `<p class="quiz-prompt__translit">${question.translit}</p>`
    : "";

  return `
    <h2 class="quiz-title" id="quiz-title">${labels.title}</h2>
    <p class="quiz-progress-label">${formatProgress()}</p>
    <div class="quiz-progress" aria-hidden="true">
      <div class="quiz-progress__bar" style="width: ${progress}%"></div>
    </div>
    <div class="quiz-prompt">
      <p class="quiz-prompt__text">${question.prompt}</p>
      ${yiddishBlock}
      ${translitBlock}
    </div>
    <div class="quiz-options" role="group" aria-label="Opções">
      ${options
        .map(
          (option) => `
        <button type="button" class="quiz-option" data-value="${escapeHTML(option)}">
          ${escapeHTML(option)}
        </button>`
        )
        .join("")}
    </div>
    <p class="quiz-feedback" id="quiz-feedback" hidden></p>
    <div class="quiz-actions">
      <button type="button" class="btn btn-primary" id="quiz-check" disabled>${labels.checkLabel}</button>
    </div>
  `;
}

function buildQuizResultHTML() {
  const labels = getQuizLabels();
  const text = labels.finishText
    .replace("{score}", String(quizState.score))
    .replace("{total}", String(numbersQuiz.length));

  return `
    <h2 class="quiz-title" id="quiz-title">${labels.finishTitle}</h2>
    <p class="quiz-result-score">${quizState.score}/${numbersQuiz.length}</p>
    <p class="quiz-result-text">${text}</p>
    <div class="quiz-actions quiz-actions--result">
      <button type="button" class="btn btn-primary" id="quiz-restart">${labels.restartLabel}</button>
      <button type="button" class="btn btn-secondary" id="quiz-close-result">${labels.closeResultLabel}</button>
    </div>
  `;
}

function renderQuizStep() {
  const content = document.getElementById("quiz-content");
  quizState.selected = null;
  quizState.checked = false;

  if (quizState.index >= numbersQuiz.length) {
    content.innerHTML = buildQuizResultHTML();
    document.getElementById("quiz-restart").addEventListener("click", startQuiz);
    document.getElementById("quiz-close-result").addEventListener("click", closeQuiz);
    return;
  }

  content.innerHTML = buildQuizQuestionHTML();
  wireQuizQuestion();
}

function wireQuizQuestion() {
  const labels = getQuizLabels();
  const question = getCurrentQuestion();
  const checkBtn = document.getElementById("quiz-check");
  const feedback = document.getElementById("quiz-feedback");
  const options = [...document.querySelectorAll(".quiz-option")];

  options.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (quizState.checked) return;
      quizState.selected = btn.dataset.value;
      options.forEach((option) => option.classList.remove("is-selected"));
      btn.classList.add("is-selected");
      checkBtn.disabled = false;
    });
  });

  checkBtn.addEventListener("click", () => {
    if (!quizState.selected || quizState.checked) {
      if (quizState.checked) {
        quizState.index += 1;
        renderQuizStep();
      }
      return;
    }

    quizState.checked = true;
    const isCorrect = quizState.selected === question.answer;
    if (isCorrect) quizState.score += 1;

    options.forEach((btn) => {
      btn.disabled = true;
      if (btn.dataset.value === question.answer) btn.classList.add("is-correct");
      if (btn.dataset.value === quizState.selected && !isCorrect) {
        btn.classList.add("is-wrong");
      }
    });

    feedback.hidden = false;
    feedback.className = `quiz-feedback ${isCorrect ? "is-correct" : "is-wrong"}`;
    feedback.textContent = isCorrect
      ? labels.correctLabel
      : `${labels.wrongLabel} ${question.answer}`;

    checkBtn.textContent =
      quizState.index + 1 >= numbersQuiz.length ? labels.resultLabel : labels.nextLabel;
  });
}

function startQuiz() {
  quizState = {
    index: 0,
    score: 0,
    selected: null,
    checked: false,
    order: shuffleArray(numbersQuiz.map((_, i) => i)),
  };
  renderQuizStep();
}

function openQuiz() {
  const modal = document.getElementById("quiz-modal");
  startQuiz();
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("quiz-close").focus();
}

function closeQuiz() {
  const modal = document.getElementById("quiz-modal");
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  document.getElementById("numbers-practice-btn").focus();
}

function initQuizModal() {
  const modal = document.getElementById("quiz-modal");
  const closeBtn = document.getElementById("quiz-close");
  const practiceBtn = document.getElementById("numbers-practice-btn");

  practiceBtn.addEventListener("click", openQuiz);
  closeBtn.addEventListener("click", closeQuiz);
  closeBtn.setAttribute("aria-label", getQuizLabels().closeLabel);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeQuiz();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
      closeQuiz();
    }
  });
}

function initNumbersPage() {
  initSharedLayout();

  const content = siteContent.numbersPage;

  document.title = `${content.title} · ${siteContent.name}`;
  document.getElementById("numbers-back").textContent = content.backLabel;
  document.getElementById("numbers-title").textContent = content.title;
  document.getElementById("numbers-subtitle").textContent = content.subtitle;
  document.getElementById("numbers-cardinals-title").textContent = content.cardinalsTitle;
  document.getElementById("numbers-cardinals-note").textContent = content.cardinalsNote;
  document.getElementById("numbers-tens-title").textContent = content.tensTitle;
  document.getElementById("numbers-tens-note").textContent = content.tensNote;
  document.getElementById("numbers-compounds-title").textContent = content.compoundsTitle;
  document.getElementById("numbers-ordinals-title").textContent = content.ordinalsTitle;
  document.getElementById("numbers-ordinals-note").textContent = content.ordinalsNote;
  document.getElementById("numbers-gematria-title").textContent = content.gematriaTitle;
  document.getElementById("numbers-gematria-note").textContent = content.gematriaNote;
  document.getElementById("numbers-phrases-title").textContent = content.phrasesTitle;
  document.getElementById("numbers-practice-btn").textContent = content.practiceBtn;

  renderCardinalsGrid();
  renderNumbersTable("numbers-cardinals-table", numbersCardinals);
  renderNumbersTable("numbers-tens-table", numbersTens);
  renderNumbersTable("numbers-compounds-table", numbersCompounds);
  renderNumbersTable("numbers-ordinals-table", numbersOrdinals);
  renderNumbersTable("numbers-gematria-table", numbersGematria);
  renderNumbersPhrases();
  initQuizModal();
}

document.addEventListener("DOMContentLoaded", initNumbersPage);
