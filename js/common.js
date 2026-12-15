/* ============================================================
   Yidish Velt Brasil · Funções compartilhadas
   Usado em index.html e poeta.html
   ============================================================ */

function getInitials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function isHomePage() {
  return document.body.dataset.page === "home";
}

/** Paths in data.js are relative to the site root (index.html). */
function resolvePath(path) {
  if (
    !path ||
    path.startsWith("http://") ||
    path.startsWith("https://") ||
    path.startsWith("data:") ||
    path.startsWith("mailto:")
  ) {
    return path;
  }
  return isHomePage() ? path : `../${path}`;
}

function resolveHref(href) {
  if (!href || href === "#") return href;
  if (href.startsWith("#")) {
    return isHomePage() ? href : `${resolvePath("index.html")}${href}`;
  }
  return resolvePath(href);
}

function renderSiteHeader() {
  const logoLink = document.querySelector(".logo-block");
  if (logoLink) {
    logoLink.href = isHomePage() ? "#topo" : resolvePath("index.html");
  }

  const siteName = document.getElementById("site-name");
  const siteTagline = document.getElementById("site-tagline");
  if (siteName) siteName.textContent = siteContent.name;
  if (siteTagline) siteTagline.textContent = siteContent.tagline;
}

function renderNav() {
  const navList = document.getElementById("nav-list");
  if (!navList) return;

  navList.innerHTML = "";

  navLinks.forEach((link) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = resolveHref(link.href);
    a.textContent = link.label;
    li.appendChild(a);
    navList.appendChild(li);
  });
}

function renderFooter() {
  const footerName = document.getElementById("footer-name");
  const footerDesc = document.getElementById("footer-desc");
  const footerMission = document.getElementById("footer-mission");
  const footerCopy = document.getElementById("footer-copy");

  if (footerName) footerName.textContent = siteContent.name;
  if (footerDesc) footerDesc.textContent = siteContent.footer.desc;
  if (footerMission) footerMission.textContent = siteContent.footer.mission;
  if (footerCopy) footerCopy.textContent = siteContent.footer.copy;

  const list = document.getElementById("footer-links");
  if (!list) return;

  list.innerHTML = "";
  footerLinks.forEach((link) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = resolveHref(link.href);
    a.textContent = link.label;
    li.appendChild(a);
    list.appendChild(li);
  });
}

function initMobileNav() {
  const navToggle = document.getElementById("nav-toggle");
  const mainNav = document.getElementById("main-nav");
  if (!navToggle || !mainNav) return;

  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isOpen));
    mainNav.classList.toggle("is-open", !isOpen);
  });

  mainNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      navToggle.setAttribute("aria-expanded", "false");
      mainNav.classList.remove("is-open");
    }
  });
}

function escapeHTML(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatInlineMarkup(text) {
  let formatted = escapeHTML(text);

  formatted = formatted.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  formatted = formatted.replace(/(^|[^*])\*([^*]+?)\*(?!\*)/g, "$1<em>$2</em>");
  formatted = formatted.replace(
    /(https?:\/\/[^\s<]+)/g,
    '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>'
  );

  return formatted;
}

function formatCitationLinks(numbers) {
  return numbers
    .map((num, index) => {
      const link = `<a href="#ref-${num}">${num}</a>`;
      return index > 0 ? `,${link}` : link;
    })
    .join("");
}

function formatInlineFootnotes(text) {
  let formatted = formatInlineMarkup(text);

  formatted = formatted.replace(/(\[\^\d+\])+/g, (match) => {
    const numbers = [...match.matchAll(/\[\^(\d+)\]/g)].map((m) => m[1]);
    return `<sup class="article-footnote">${formatCitationLinks(numbers)}</sup>`;
  });

  formatted = formatted.replace(/\[(\d+(?:\s*,\s*\d+)*)\]/g, (_match, group) => {
    const numbers = group.split(/\s*,\s*/);
    return `<sup class="article-footnote">${formatCitationLinks(numbers)}</sup>`;
  });

  return formatted;
}

function formatFootnoteReference(line) {
  const match = line.match(/^\[\^(\d+)\]:\s*(.+)$/);
  if (!match) return formatInlineMarkup(line);

  return `<sup class="article-footnote" id="ref-${match[1]}">${match[1]}</sup> ${formatInlineMarkup(match[2])}`;
}

function formatNumberedReference(line) {
  const match = line.match(/^\[(\d+)\]\s*(.+)$/);
  if (!match) return formatInlineFootnotes(line);

  return `<sup class="article-footnote" id="ref-${match[1]}">${match[1]}</sup> ${formatInlineMarkup(match[2])}`;
}

function isWorkListItem(line) {
  return /^.+ \(\d{4}\)$/.test(line);
}

function isFootnoteRef(line) {
  return /^\[\^\d+\]:/.test(line);
}

function isBibliographyLine(line) {
  return /^[A-Z]{2,}/.test(line) && line.includes(",");
}

function hasInlineFootnote(line) {
  return /\[\^\d+\]/.test(line);
}

function endsLikeParagraph(line) {
  return /[.!?…](\[\^\d+\])+$/.test(line) || /[.!?…]$/.test(line);
}

function isSectionHeading(line) {
  if (!line) return false;
  if (line.startsWith("Por ")) return false;
  if (isFootnoteRef(line)) return false;
  if (isWorkListItem(line)) return false;
  if (isBibliographyLine(line)) return false;
  if (hasInlineFootnote(line)) return false;
  if (endsLikeParagraph(line)) return false;
  if (line.endsWith(":") && !line.startsWith("Obras de")) return false;
  if (line.length > 75) return false;
  return true;
}

function extractChronologyYear(dateLabel) {
  const match = String(dateLabel).match(/(\d{4})/);
  return match ? match[1] : "";
}

function buildChronologyHTML(entries) {
  if (!entries.length) return "";

  const years = entries.map((entry) => extractChronologyYear(entry.date)).filter(Boolean);
  const startYear = years[0] || "";
  const endYear = years[years.length - 1] || "";

  const chips = entries
    .map((entry, index) => {
      const label = extractChronologyYear(entry.date) || entry.date;
      return `<button
        type="button"
        class="article-chronology__chip${index === 0 ? " is-active" : ""}"
        data-chrono-jump="${index}"
        aria-pressed="${index === 0 ? "true" : "false"}"
        aria-label="${escapeHTML(entry.date)}"
      >${escapeHTML(label)}</button>`;
    })
    .join("");

  const timelineItems = entries
    .map(
      (entry, index) => `
      <li class="article-timeline__item${index === 0 ? " is-active" : ""}" data-chrono-item="${index}">
        <button type="button" class="article-timeline__trigger" data-chrono-select="${index}">
          <span class="article-timeline__date">${escapeHTML(entry.date)}</span>
          <span class="article-timeline__event">${formatInlineFootnotes(entry.event)}</span>
        </button>
      </li>`
    )
    .join("");

  return `
    <div class="article-chronology" data-chronology>
      <div class="article-chronology__header">
        <div class="article-chronology__span" aria-hidden="true">
          <span>${escapeHTML(startYear || entries[0].date)}</span>
          <span class="article-chronology__span-line"></span>
          <span>${escapeHTML(endYear || entries[entries.length - 1].date)}</span>
        </div>
        <div class="article-chronology__controls">
          <button type="button" class="article-chronology__nav-btn" data-chrono-prev aria-label="Marco anterior">
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M12.5 4.5 7 10l5.5 5.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
          <p class="article-chronology__status" data-chrono-status>1 / ${entries.length}</p>
          <button type="button" class="article-chronology__nav-btn" data-chrono-next aria-label="Próximo marco">
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M7.5 4.5 13 10l-5.5 5.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
      <div class="article-chronology__rail" role="group" aria-label="Marcos da cronologia">
        ${chips}
      </div>
      <div class="article-chronology__stage">
        <p class="article-chronology__stage-date" data-chrono-stage-date>${escapeHTML(entries[0].date)}</p>
        <p class="article-chronology__stage-event" data-chrono-stage-event>${formatInlineFootnotes(entries[0].event)}</p>
      </div>
      <div class="article-timeline-wrap">
        <div class="article-timeline__track" aria-hidden="true">
          <div class="article-timeline__track-fill" data-chrono-fill></div>
        </div>
        <ol class="article-timeline">${timelineItems}</ol>
      </div>
    </div>`;
}

function initInteractiveChronology(root = document) {
  const chronologies = root.querySelectorAll("[data-chronology]");
  chronologies.forEach((chrono) => {
    if (chrono.dataset.chronoReady === "true") return;
    chrono.dataset.chronoReady = "true";

    const items = [...chrono.querySelectorAll("[data-chrono-item]")];
    const chips = [...chrono.querySelectorAll("[data-chrono-jump]")];
    const rail = chrono.querySelector(".article-chronology__rail");
    const prevBtn = chrono.querySelector("[data-chrono-prev]");
    const nextBtn = chrono.querySelector("[data-chrono-next]");
    const status = chrono.querySelector("[data-chrono-status]");
    const fill = chrono.querySelector("[data-chrono-fill]");
    const stageDate = chrono.querySelector("[data-chrono-stage-date]");
    const stageEvent = chrono.querySelector("[data-chrono-stage-event]");
    if (!items.length) return;

    let activeIndex = 0;

    function scrollChipInRail(chip) {
      if (!rail || !chip) return;
      const railRect = rail.getBoundingClientRect();
      const chipRect = chip.getBoundingClientRect();
      const delta =
        chipRect.left - railRect.left - (railRect.width - chipRect.width) / 2;
      rail.scrollBy({ left: delta, behavior: "smooth" });
    }

    function setActive(index, { scrollRail = true } = {}) {
      activeIndex = Math.max(0, Math.min(items.length - 1, index));
      const activeItem = items[activeIndex];
      const activeTrigger = activeItem.querySelector(".article-timeline__trigger");

      items.forEach((item, i) => {
        item.classList.toggle("is-active", i === activeIndex);
      });
      chips.forEach((chip, i) => {
        const isActive = i === activeIndex;
        chip.classList.toggle("is-active", isActive);
        chip.setAttribute("aria-pressed", String(isActive));
      });

      if (status) status.textContent = `${activeIndex + 1} / ${items.length}`;
      if (fill) fill.style.height = `${(activeIndex / Math.max(items.length - 1, 1)) * 100}%`;
      if (stageDate) {
        stageDate.textContent = activeTrigger.querySelector(".article-timeline__date")?.textContent || "";
      }
      if (stageEvent) {
        stageEvent.innerHTML = activeTrigger.querySelector(".article-timeline__event")?.innerHTML || "";
      }
      if (prevBtn) prevBtn.disabled = activeIndex === 0;
      if (nextBtn) nextBtn.disabled = activeIndex === items.length - 1;

      if (scrollRail) {
        scrollChipInRail(chips[activeIndex]);
      }
    }

    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        setActive(Number(chip.dataset.chronoJump));
      });
    });

    chrono.querySelectorAll("[data-chrono-select]").forEach((button) => {
      button.addEventListener("click", () => {
        setActive(Number(button.dataset.chronoSelect));
      });
    });

    prevBtn?.addEventListener("click", () => setActive(activeIndex - 1));
    nextBtn?.addEventListener("click", () => setActive(activeIndex + 1));

    chrono.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        setActive(activeIndex + 1);
      }
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        setActive(activeIndex - 1);
      }
    });

    setActive(0, { scrollRail: false });
  });
}

function parseChronologyEntry(line) {
  const match = line.match(/^(.+?)\s+[|—–]\s+(.+)$/);
  if (!match) return null;
  return { date: match[1].trim(), event: match[2].trim() };
}

function formatBiographyAsArticle(text) {
  const lines = text.split("\n");
  let html = "";
  let worksListOpen = false;
  let chronologyEntries = null;

  function closeWorksList() {
    if (worksListOpen) {
      html += "</ul>";
      worksListOpen = false;
    }
  }

  function flushChronology() {
    if (!chronologyEntries) return;
    html += buildChronologyHTML(chronologyEntries);
    chronologyEntries = null;
  }

  lines.forEach((line, index) => {
    const trimmed = line.trim();

    if (trimmed === ":::chronology") {
      closeWorksList();
      flushChronology();
      chronologyEntries = [];
      return;
    }

    if (chronologyEntries && trimmed === ":::") {
      flushChronology();
      return;
    }

    if (chronologyEntries) {
      if (!trimmed) return;
      const entry = parseChronologyEntry(trimmed);
      if (entry) chronologyEntries.push(entry);
      return;
    }

    if (!trimmed || trimmed === "---") {
      closeWorksList();
      return;
    }

    if (index === 0 && trimmed.startsWith("Por ")) {
      closeWorksList();
      html += `<p class="article-byline">${escapeHTML(trimmed)}</p>`;
      return;
    }

    const markdownHeading = trimmed.match(/^(#{1,3})\s+(.+)$/);
    if (markdownHeading) {
      closeWorksList();
      const level = markdownHeading[1].length;
      const title = markdownHeading[2];
      if (level >= 3) {
        html += `<h3 class="article-subheading">${formatInlineFootnotes(title)}</h3>`;
      } else {
        html += `<h2 class="article-heading">${formatInlineFootnotes(title)}</h2>`;
      }
      return;
    }

    if (trimmed.startsWith("Obras de")) {
      closeWorksList();
      html += `<h3 class="article-subheading">${formatInlineFootnotes(trimmed)}</h3>`;
      return;
    }

    if (isWorkListItem(trimmed)) {
      if (!worksListOpen) {
        html += '<ul class="article-list">';
        worksListOpen = true;
      }
      html += `<li>${formatInlineFootnotes(trimmed)}</li>`;
      return;
    }

    closeWorksList();

    if (isSectionHeading(trimmed)) {
      html += `<h2 class="article-heading">${formatInlineFootnotes(trimmed)}</h2>`;
      return;
    }

    if (isFootnoteRef(trimmed)) {
      html += `<p class="article-ref">${formatFootnoteReference(trimmed)}</p>`;
      return;
    }

    if (/^\[\d+\]\s/.test(trimmed)) {
      html += `<p class="article-ref">${formatNumberedReference(trimmed)}</p>`;
      return;
    }

    if (isBibliographyLine(trimmed)) {
      html += `<p class="article-bib">${escapeHTML(trimmed)}</p>`;
      return;
    }

    html += `<p class="article-paragraph">${formatInlineFootnotes(trimmed)}</p>`;
  });

  closeWorksList();
  flushChronology();
  return `<div class="article-content">${html}</div>`;
}

function buildBiographyHTML(poet) {
  if (!poet.biography) return "";

  if (poet.biography.includes("\n")) {
    return formatBiographyAsArticle(poet.biography);
  }

  return `<div class="article-content"><p class="article-paragraph">${escapeHTML(poet.biography)}</p></div>`;
}

function buildPoetVideoHTML(poet) {
  if (!poet.video) return "";

  return `
      <section class="profile-section profile-video">
        <h2 class="profile-section__title">${siteContent.profile.videoTitle}</h2>
        <div class="profile-video__wrap">
          <video
            class="profile-video__player"
            controls
            preload="metadata"
            playsinline
            aria-label="Vídeo sobre ${poet.name}"
          >
            <source src="${resolvePath(poet.video)}" type="video/mp4">
            Seu navegador não suporta a reprodução de vídeo.
          </video>
        </div>
      </section>
  `;
}

function buildPoetWorksHTML(poet) {
  if (!poet.works || poet.works.length === 0) return "";

  return `
      <section class="profile-section">
        <h2 class="profile-section__title">Obras principais</h2>
        <ul class="profile-works">
          ${poet.works.map((work) => `<li>${work}</li>`).join("")}
        </ul>
      </section>
  `;
}

function buildPoetThemesHTML(poet) {
  if (!poet.themes || poet.themes.length === 0) return "";

  return `
      <section class="profile-section">
        <h2 class="profile-section__title">Temas recorrentes</h2>
        <div class="profile-tags">
          ${poet.themes.map((theme) => `<span class="profile-tag">${theme}</span>`).join("")}
        </div>
      </section>
  `;
}

function buildPoetContextHTML(poet) {
  if (!poet.context) return "";

  return `
      <section class="profile-section">
        <h2 class="profile-section__title">Contexto histórico</h2>
        <p class="profile-section__text">${poet.context}</p>
      </section>
  `;
}

function buildPoetProfileHTML(poet) {
  const initials = poet.initials || getInitials(poet.name);

  return `
    <header class="profile-header">
      <div class="profile-photo">
        <img src="${resolvePath(poet.image)}" alt="Retrato de ${poet.name}" class="profile-photo__img"${poet.imagePosition ? ` style="object-position: ${poet.imagePosition}"` : ""}>
        <div class="profile-photo__placeholder" hidden>${initials}</div>
      </div>
      <div class="profile-intro">
        <p class="profile-eyebrow">Poeta · Literatura Yiddish</p>
        <h1 class="profile-poet-name">${poet.name}</h1>
        <p class="profile-poet-years">${poet.years}</p>
        <p class="profile-poet-summary">${poet.description}</p>
      </div>
    </header>

    <div class="profile-body">
      ${buildPoetVideoHTML(poet)}
      <section class="profile-section profile-section--article">
        <h2 class="profile-section__title">Biografia</h2>
        ${buildBiographyHTML(poet)}
      </section>

      ${buildPoetWorksHTML(poet)}
      ${buildPoetThemesHTML(poet)}
      ${buildPoetContextHTML(poet)}
    </div>
  `;
}

function setupProfilePhotoFallback(container) {
  const img = container.querySelector(".profile-photo__img");
  const placeholder = container.querySelector(".profile-photo__placeholder");
  if (!img || !placeholder) return;

  img.addEventListener("error", () => {
    img.style.display = "none";
    placeholder.hidden = false;
  });
}

function getFeaturedPoets() {
  return poets.filter((poet) => poet.featured);
}

function createPoetImageElement(imageSrc, alt, initials, imagePosition) {
  const wrap = document.createElement("div");

  const img = document.createElement("img");
  img.className = "poet-card__image";
  img.src = imageSrc;
  img.alt = alt;
  img.loading = "lazy";
  if (imagePosition) {
    img.style.objectPosition = imagePosition;
  }

  const placeholder = document.createElement("div");
  placeholder.className = "poet-card__placeholder";
  placeholder.textContent = initials;
  placeholder.hidden = true;

  img.addEventListener("error", () => {
    img.style.display = "none";
    placeholder.hidden = false;
  });

  wrap.appendChild(img);
  wrap.appendChild(placeholder);
  return wrap;
}

function createPoetCardElement(poet) {
  const initials = poet.initials || getInitials(poet.name);
  const article = document.createElement("article");
  article.className = "poet-card";
  article.dataset.poetName = poet.name.toLowerCase();

  const imageWrap = document.createElement("div");
  imageWrap.className = "poet-card__image-wrap";
  imageWrap.appendChild(
    createPoetImageElement(
      resolvePath(poet.image),
      `Retrato de ${poet.name}`,
      initials,
      poet.imagePosition
    )
  );

  const body = document.createElement("div");
  body.className = "poet-card__body";
  body.innerHTML = `
    <h3 class="poet-card__name">${poet.name}</h3>
    <p class="poet-card__years">${poet.years}</p>
    <p class="poet-card__desc">${poet.description}</p>
  `;

  const link = document.createElement("a");
  link.href = resolvePath(`pages/poeta.html?id=${poet.id}`);
  link.className = "btn btn-primary btn-small poet-card__btn";
  link.textContent = siteContent.poets.btnLabel;

  body.appendChild(link);
  article.appendChild(imageWrap);
  article.appendChild(body);
  return article;
}

function renderPoetCards(grid, poetsList) {
  if (!grid) return;
  grid.innerHTML = "";
  poetsList.forEach((poet) => {
    grid.appendChild(createPoetCardElement(poet));
  });
}

function initThemeToggle() {
  const THEME_KEY = "yiddishvelt-theme";
  const headerInner = document.querySelector(".header-inner");
  const navToggle = document.getElementById("nav-toggle");
  if (!headerInner) return;

  const labels = (siteContent.theme) || {
    toDark: "Ativar modo escuro",
    toLight: "Ativar modo claro",
  };

  function getPreferredTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);

    const button = document.getElementById("theme-toggle");
    if (!button) return;
    button.setAttribute("aria-label", theme === "dark" ? labels.toLight : labels.toDark);
    button.setAttribute("title", theme === "dark" ? labels.toLight : labels.toDark);
  }

  let button = document.getElementById("theme-toggle");
  if (!button) {
    button = document.createElement("button");
    button.type = "button";
    button.id = "theme-toggle";
    button.className = "theme-toggle";
    button.innerHTML = `
      <svg class="theme-toggle__icon theme-toggle__moon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 14.5A8.5 8.5 0 1 1 9.5 3a7 7 0 0 0 11.5 11.5z"></path>
      </svg>
      <svg class="theme-toggle__icon theme-toggle__sun" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="4"></circle>
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"></path>
      </svg>
    `;
  }

  // Ordem: logo → menu → tema → hambúrguer
  const mainNav = document.getElementById("main-nav");
  if (mainNav && mainNav.parentNode === headerInner) {
    mainNav.insertAdjacentElement("afterend", button);
  } else {
    headerInner.appendChild(button);
  }

  if (navToggle && navToggle.parentNode === headerInner) {
    headerInner.appendChild(navToggle);
  }

  applyTheme(getPreferredTheme());

  button.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    applyTheme(current === "dark" ? "light" : "dark");
  });
}

function initSharedLayout() {
  renderSiteHeader();
  renderNav();
  renderFooter();
  initMobileNav();
  initThemeToggle();
}
