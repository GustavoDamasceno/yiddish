/* ============================================================
   Yidish Velt Brasil · Script da página inicial
   Dados editáveis em data.js
   ============================================================ */

function renderHomeContent() {
  document.getElementById("hero-eyebrow").textContent = siteContent.hero.eyebrow;
  document.getElementById("hero-title").textContent = siteContent.hero.title;
  document.getElementById("hero-text").textContent = siteContent.hero.text;
  document.getElementById("hero-btn-primary").textContent = siteContent.hero.btnPrimary;
  document.getElementById("hero-btn-secondary").textContent = siteContent.hero.btnSecondary;

  const categoriesTitle = document.getElementById("categories-title");
  if (categoriesTitle) {
    categoriesTitle.textContent = siteContent.categories.title;
    document.getElementById("categories-subtitle").textContent = siteContent.categories.subtitle;
  }

  document.getElementById("poets-title").textContent = siteContent.poets.title;
  document.getElementById("poets-subtitle").textContent = siteContent.poets.subtitle;

  const viewAllBtn = document.getElementById("poets-view-all");
  if (viewAllBtn) {
    viewAllBtn.textContent = siteContent.poets.viewAllBtn;
  }

  document.getElementById("brazil-title").textContent = siteContent.brazil.title;
  document.getElementById("brazil-lead").textContent = siteContent.brazil.lead;

  document.getElementById("beginners-title").textContent = siteContent.beginners.title;
  document.getElementById("beginners-subtitle").textContent = siteContent.beginners.subtitle;
}

function renderCategories() {
  const grid = document.getElementById("categories-grid");
  if (!grid) return;
  grid.innerHTML = "";

  categories.forEach((cat) => {
    const article = document.createElement("article");
    article.className = "category-card";
    article.innerHTML = `
      <span class="category-card__icon" aria-hidden="true">${cat.icon}</span>
      <h3 class="category-card__title">${cat.title}</h3>
      <p class="category-card__desc">${cat.description}</p>
      <a class="category-card__link" href="${resolveHref(cat.href)}">Explorar →</a>
    `;
    grid.appendChild(article);
  });
}

function renderFeaturedPoets() {
  renderPoetCards(document.getElementById("poets-grid"), getFeaturedPoets());
}

function renderBrazil() {
  const grid = document.getElementById("brazil-grid");
  grid.innerHTML = "";

  brazilCards.forEach((card) => {
    const article = document.createElement("article");
    article.className = "brazil-card";
    article.innerHTML = `
      <span class="brazil-card__icon" aria-hidden="true">${card.icon}</span>
      <h3 class="brazil-card__title">${card.title}</h3>
      <p class="brazil-card__desc">${card.description}</p>
      <span class="brazil-card__badge">${siteContent.brazil.comingSoon}</span>
    `;
    grid.appendChild(article);
  });
}

function isMobileViewport() {
  return window.matchMedia("(max-width: 768px), (pointer: coarse)").matches;
}

function openExternalGame(url) {
  window.open(url, "_blank", "noopener,noreferrer");
}

function closeGameTipModal() {
  const modal = document.getElementById("game-tip-modal");
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  delete modal.dataset.url;
}

function openGameTipModal(url) {
  const modal = document.getElementById("game-tip-modal");
  const labels = siteContent.beginners.gameModal;
  if (!modal || !labels) {
    openExternalGame(url);
    return;
  }

  document.getElementById("game-tip-title").textContent = labels.title;
  document.getElementById("game-tip-text").textContent = labels.text;
  document.getElementById("game-tip-open").textContent = labels.openLabel;
  document.getElementById("game-tip-cancel").textContent = labels.cancelLabel;
  modal.dataset.url = url;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.getElementById("game-tip-open").focus();
}

function handleLearningStepOpen(step) {
  if (step.externalUrl) {
    if (isMobileViewport()) {
      openGameTipModal(step.externalUrl);
    } else {
      openExternalGame(step.externalUrl);
    }
    return;
  }

  if (step.href) {
    window.location.href = resolvePath(step.href);
  }
}

function initGameTipModal() {
  const modal = document.getElementById("game-tip-modal");
  if (!modal) return;

  const closeBtn = document.getElementById("game-tip-close");
  const cancelBtn = document.getElementById("game-tip-cancel");
  const openBtn = document.getElementById("game-tip-open");

  const close = () => closeGameTipModal();

  closeBtn.addEventListener("click", close);
  cancelBtn.addEventListener("click", close);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) close();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
      close();
    }
  });
  openBtn.addEventListener("click", () => {
    const url = modal.dataset.url;
    close();
    if (url) openExternalGame(url);
  });
}

function renderLearningPath() {
  const container = document.getElementById("learning-path");
  container.innerHTML = "";

  learningPath.forEach((step, index) => {
    const article = document.createElement("article");
    article.className = "learning-step";

    const isClickable = Boolean(step.href || step.externalUrl);

    if (isClickable) {
      article.classList.add("learning-step--link");
      article.setAttribute("role", "link");
      article.tabIndex = 0;
      article.addEventListener("click", () => {
        handleLearningStepOpen(step);
      });
      article.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handleLearningStepOpen(step);
        }
      });
    }

    const ctaLabel = step.cta || "Abrir →";

    article.innerHTML = `
      <div class="learning-step__top">
        <span class="learning-step__number" aria-hidden="true">${index + 1}</span>
        <span class="learning-step__icon" aria-hidden="true">${step.icon}</span>
      </div>
      <h3 class="learning-step__title">${step.title}</h3>
      <p class="learning-step__desc">${step.description}</p>
      ${isClickable ? `<span class="learning-step__cta">${ctaLabel}</span>` : ""}
    `;
    container.appendChild(article);
  });
}

function initHomePage() {
  initSharedLayout();
  renderHomeContent();
  renderCategories();
  renderFeaturedPoets();
  renderBrazil();
  renderLearningPath();
  initGameTipModal();
}

document.addEventListener("DOMContentLoaded", initHomePage);
