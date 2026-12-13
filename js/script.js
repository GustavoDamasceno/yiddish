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

const HOME_FEATURED_POETS_LIMIT = 4;

function renderFeaturedPoets() {
  const featured = getFeaturedPoets().slice(0, HOME_FEATURED_POETS_LIMIT);
  renderPoetCards(document.getElementById("poets-grid"), featured);
  initPoetsCarousel();
}

function initPoetsCarousel() {
  const root = document.querySelector("[data-poets-carousel]");
  const viewport = root?.querySelector("[data-carousel-viewport]");
  const prevBtn = root?.querySelector("[data-carousel-prev]");
  const nextBtn = root?.querySelector("[data-carousel-next]");
  if (!root || !viewport || !prevBtn || !nextBtn) return;

  let scrollIdleTimer = 0;

  function getScrollStep() {
    const firstCard = viewport.querySelector(".poet-card");
    if (!firstCard) return viewport.clientWidth;
    const styles = window.getComputedStyle(viewport.querySelector(".poets-carousel__track") || viewport);
    const gap = Number.parseFloat(styles.columnGap || styles.gap || "0") || 0;
    return firstCard.getBoundingClientRect().width + gap;
  }

  function updateButtons() {
    const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
    const atStart = viewport.scrollLeft <= 12;
    const atEnd = viewport.scrollLeft >= maxScroll - 12;
    const canScroll = maxScroll > 12;

    root.classList.toggle("is-scrollable", canScroll);
    root.classList.toggle("is-at-start", atStart || !canScroll);
    root.classList.toggle("is-at-end", atEnd || !canScroll);
    prevBtn.disabled = !canScroll || atStart;
    nextBtn.disabled = !canScroll || atEnd;
    prevBtn.setAttribute("aria-hidden", String(!canScroll));
    nextBtn.setAttribute("aria-hidden", String(!canScroll));
  }

  function markScrolling() {
    root.classList.add("is-scrolling");
    window.clearTimeout(scrollIdleTimer);
    scrollIdleTimer = window.setTimeout(() => {
      root.classList.remove("is-scrolling");
      updateButtons();
    }, 140);
  }

  function scrollByDir(direction) {
    markScrolling();
    viewport.scrollBy({ left: direction * getScrollStep(), behavior: "smooth" });
  }

  prevBtn.addEventListener("click", () => scrollByDir(-1));
  nextBtn.addEventListener("click", () => scrollByDir(1));
  viewport.addEventListener(
    "scroll",
    () => {
      markScrolling();
      updateButtons();
    },
    { passive: true }
  );
  window.addEventListener("resize", updateButtons);

  viewport.scrollLeft = 0;
  updateButtons();
  requestAnimationFrame(updateButtons);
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

function renderLearningPath() {
  const container = document.getElementById("learning-path");
  container.innerHTML = "";

  learningPath.forEach((step, index) => {
    const article = document.createElement("article");
    article.className = "learning-step";

    if (step.href) {
      article.classList.add("learning-step--link");
      article.setAttribute("role", "link");
      article.tabIndex = 0;
      article.addEventListener("click", () => {
        window.location.href = resolvePath(step.href);
      });
      article.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          window.location.href = resolvePath(step.href);
        }
      });
    }

    article.innerHTML = `
      <div class="learning-step__top">
        <span class="learning-step__number" aria-hidden="true">${index + 1}</span>
        <span class="learning-step__icon" aria-hidden="true">${step.icon}</span>
      </div>
      <h3 class="learning-step__title">${step.title}</h3>
      <p class="learning-step__desc">${step.description}</p>
      ${step.href ? `<span class="learning-step__cta">${step.cta || "Abrir →"}</span>` : ""}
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
}

document.addEventListener("DOMContentLoaded", initHomePage);
