/* ============================================================
   Yidish Velt Brasil · Lista de jogos
   Dados em data.js → games
   ============================================================ */

function openGame(game) {
  if (game.externalUrl) {
    window.open(game.externalUrl, "_blank", "noopener,noreferrer");
    return;
  }
  if (!game.href) return;
  window.location.href = new URL(game.href, window.location.href).href;
}

function createGameCard(game) {
  const article = document.createElement("article");
  article.className = "grammar-card grammar-card--link game-card";
  article.dataset.gameId = game.id;
  article.setAttribute("role", "link");
  article.tabIndex = 0;

  article.addEventListener("click", () => openGame(game));
  article.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openGame(game);
    }
  });

  const imageHTML = game.image
    ? `<div class="game-card__media"><img class="game-card__image" src="${resolvePath(game.image)}" alt="Capa de ${game.title}"></div>`
    : "";

  article.innerHTML = `
    ${imageHTML}
    <div class="game-card__body">
      <h2 class="grammar-card__title">${game.title}</h2>
      <p class="grammar-card__desc">${game.description}</p>
      <span class="grammar-card__cta">${siteContent.gamesPage.playLabel}</span>
    </div>
  `;

  return article;
}

function renderGames() {
  const grid = document.getElementById("games-grid");
  grid.innerHTML = "";
  games.forEach((game) => {
    grid.appendChild(createGameCard(game));
  });
}

function initGamesPage() {
  initSharedLayout();

  const content = siteContent.gamesPage;
  document.title = `${content.title} · ${siteContent.name}`;
  document.getElementById("games-back").textContent = content.backLabel;
  document.getElementById("games-title").textContent = content.title;
  document.getElementById("games-subtitle").textContent = content.subtitle;

  renderGames();
}

document.addEventListener("DOMContentLoaded", initGamesPage);
