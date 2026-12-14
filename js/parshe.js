/* ============================================================
   Yidish Velt Brasil · Di parashas hashavua (Sefaria / Yehoyesh)
   Calendars API + Texts API (vhe = Yehoyesh Yiddish)
   ============================================================ */

const SEFARIA_CALENDARS_URL =
  "https://www.sefaria.org/api/calendars?timezone=America/Sao_Paulo";
const SEFARIA_YEHOYESH = "Yehoyesh's Yiddish Tanakh Translation [yi]";

let parsheVerseElements = [];
let parsheActiveIndex = -1;
let parsheRevealObserver = null;
let parsheScrollTicking = false;

function stripSefariaMarkup(text) {
  return String(text || "")
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function refToApiPath(ref) {
  return String(ref || "")
    .trim()
    .replace(/\s+/g, ".")
    .replace(/:/g, ".");
}

function parseSpanningRef(ref) {
  const match = String(ref).match(/^(.+?)\s+(\d+)(?::(\d+)(?:-(\d+))?)?$/);
  if (!match) return null;

  const chapter = Number(match[2]);
  const startVerse = match[3] ? Number(match[3]) : 1;
  return { book: match[1], chapter, startVerse };
}

function flattenYiddishVerses(payload) {
  const segments = Array.isArray(payload.he) ? payload.he : [];
  const spanningRefs = Array.isArray(payload.spanningRefs) ? payload.spanningRefs : null;
  const verses = [];

  if (spanningRefs && spanningRefs.length === segments.length) {
    spanningRefs.forEach((spanRef, index) => {
      const parsed = parseSpanningRef(spanRef);
      const chapterVerses = Array.isArray(segments[index]) ? segments[index] : [];
      if (!parsed) return;

      chapterVerses.forEach((verseText, verseIndex) => {
        const text = stripSefariaMarkup(verseText);
        if (!text) return;
        verses.push({
          chapter: parsed.chapter,
          verse: parsed.startVerse + verseIndex,
          text,
        });
      });
    });
    return verses;
  }

  const startChapter = Number(payload.sections?.[0] || 1);
  const startVerse = Number(payload.sections?.[1] || 1);

  if (Array.isArray(segments[0])) {
    segments.forEach((chapterVerses, chapterOffset) => {
      if (!Array.isArray(chapterVerses)) return;
      const chapter = startChapter + chapterOffset;
      const verseOffset = chapterOffset === 0 ? startVerse : 1;
      chapterVerses.forEach((verseText, verseIndex) => {
        const text = stripSefariaMarkup(verseText);
        if (!text) return;
        verses.push({
          chapter,
          verse: verseOffset + verseIndex,
          text,
        });
      });
    });
    return verses;
  }

  segments.forEach((verseText, verseIndex) => {
    const text = stripSefariaMarkup(verseText);
    if (!text) return;
    verses.push({
      chapter: startChapter,
      verse: startVerse + verseIndex,
      text,
    });
  });

  return verses;
}

async function fetchParashatHashavua() {
  const calendarResponse = await fetch(SEFARIA_CALENDARS_URL);
  if (!calendarResponse.ok) {
    throw new Error(`calendars ${calendarResponse.status}`);
  }

  const calendarData = await calendarResponse.json();
  const parasha = (calendarData.calendar_items || []).find(
    (item) => item?.title?.en === "Parashat Hashavua"
  );

  if (!parasha?.ref) {
    throw new Error("Parashat Hashavua não encontrada no calendário");
  }

  const apiRef = refToApiPath(parasha.url || parasha.ref);
  const textUrl =
    `https://www.sefaria.org/api/texts/${apiRef}` +
    `?vhe=${encodeURIComponent(SEFARIA_YEHOYESH)}` +
    `&commentary=0&context=0`;

  const textResponse = await fetch(textUrl);
  if (!textResponse.ok) {
    throw new Error(`texts ${textResponse.status}`);
  }

  const textData = await textResponse.json();
  const verses = flattenYiddishVerses(textData);

  if (!verses.length) {
    throw new Error("Texto em Yiddish vazio");
  }

  return {
    nameEn: parasha.displayValue?.en || "",
    nameHe: parasha.displayValue?.he || "",
    ref: parasha.ref,
    heRef: parasha.heRef || textData.heRef || "",
    url: parasha.url || apiRef,
    description: parasha.description?.en || "",
    versionTitle: textData.heVersionTitle || SEFARIA_YEHOYESH,
    verses,
  };
}

function groupVersesByChapter(verses) {
  const chapters = [];
  let current = null;

  verses.forEach((verse) => {
    if (!current || current.chapter !== verse.chapter) {
      current = { chapter: verse.chapter, verses: [] };
      chapters.push(current);
    }
    current.verses.push(verse);
  });

  return chapters;
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function updateParsheProgress() {
  const fill = document.getElementById("parshe-progress-fill");
  const count = document.getElementById("parshe-progress-count");
  const reader = document.getElementById("parshe-reader");
  if (!fill || !count || !reader || !parsheVerseElements.length) return;

  const total = parsheVerseElements.length;
  let visible = 0;
  const viewportBottom = window.innerHeight * 0.72;

  parsheVerseElements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < viewportBottom) visible += 1;
  });

  const ratio = Math.min(1, Math.max(0, visible / total));
  fill.style.width = `${Math.round(ratio * 100)}%`;
  count.textContent = `${Math.min(visible, total)} / ${total}`;

  const chapters = [...reader.querySelectorAll(".parshe-chapter")];
  let activeChapter = null;
  chapters.forEach((chapter) => {
    const rect = chapter.getBoundingClientRect();
    if (rect.top <= 140) activeChapter = chapter.dataset.chapter;
  });

  document.querySelectorAll(".parshe-nav__chip").forEach((chip) => {
    chip.classList.toggle("is-active", chip.dataset.chapter === activeChapter);
  });
}

function setActiveVerse(index, { scroll = false } = {}) {
  if (!parsheVerseElements.length) return;

  const nextIndex = Math.max(0, Math.min(parsheVerseElements.length - 1, index));
  parsheActiveIndex = nextIndex;

  parsheVerseElements.forEach((el, i) => {
    el.classList.toggle("is-active", i === nextIndex);
    el.classList.toggle("is-dimmed", i !== nextIndex && parsheActiveIndex >= 0);
  });

  document.getElementById("parshe-reader")?.classList.add("has-focus");

  const active = parsheVerseElements[nextIndex];
  if (scroll && active) {
    active.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "center",
    });
  }

  const prevBtn = document.getElementById("parshe-prev");
  const nextBtn = document.getElementById("parshe-next");
  if (prevBtn) prevBtn.disabled = nextIndex <= 0;
  if (nextBtn) nextBtn.disabled = nextIndex >= parsheVerseElements.length - 1;
}

function clearVerseFocus() {
  parsheActiveIndex = -1;
  document.getElementById("parshe-reader")?.classList.remove("has-focus");
  parsheVerseElements.forEach((el) => {
    el.classList.remove("is-active", "is-dimmed");
  });
  const prevBtn = document.getElementById("parshe-prev");
  const nextBtn = document.getElementById("parshe-next");
  if (prevBtn) prevBtn.disabled = true;
  if (nextBtn) nextBtn.disabled = false;
}

function initParsheReveal() {
  if (parsheRevealObserver) {
    parsheRevealObserver.disconnect();
    parsheRevealObserver = null;
  }

  if (prefersReducedMotion()) {
    parsheVerseElements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  parsheRevealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          parsheRevealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
  );

  parsheVerseElements.forEach((el) => parsheRevealObserver.observe(el));
}

function initParsheInteractions() {
  const reader = document.getElementById("parshe-reader");
  const prevBtn = document.getElementById("parshe-prev");
  const nextBtn = document.getElementById("parshe-next");
  const labels = siteContent.parshePage;

  document.getElementById("parshe-progress-label").textContent = labels.progressLabel;
  document.getElementById("parshe-nav-label").textContent = labels.chaptersLabel;
  document.getElementById("parshe-hint").textContent = labels.verseHint;
  prevBtn.setAttribute("aria-label", labels.prevVerseLabel);
  nextBtn.setAttribute("aria-label", labels.nextVerseLabel);
  prevBtn.innerHTML = "←";
  nextBtn.innerHTML = "→";

  parsheVerseElements = [...reader.querySelectorAll(".parshe-verse")];
  clearVerseFocus();
  initParsheReveal();
  updateParsheProgress();

  parsheVerseElements.forEach((el, index) => {
    el.addEventListener("click", () => {
      if (parsheActiveIndex === index) {
        clearVerseFocus();
        return;
      }
      setActiveVerse(index);
    });
  });

  prevBtn.onclick = () => {
    if (parsheActiveIndex < 0) {
      setActiveVerse(0, { scroll: true });
      return;
    }
    setActiveVerse(parsheActiveIndex - 1, { scroll: true });
  };

  nextBtn.onclick = () => {
    if (parsheActiveIndex < 0) {
      setActiveVerse(0, { scroll: true });
      return;
    }
    setActiveVerse(parsheActiveIndex + 1, { scroll: true });
  };

  document.querySelectorAll(".parshe-nav__chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const chapter = reader.querySelector(
        `.parshe-chapter[data-chapter="${chip.dataset.chapter}"]`
      );
      if (!chapter) return;
      chapter.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start",
      });
      const firstVerse = chapter.querySelector(".parshe-verse");
      if (firstVerse) {
        const index = parsheVerseElements.indexOf(firstVerse);
        if (index >= 0) setActiveVerse(index);
      }
    });
  });

  window.addEventListener(
    "scroll",
    () => {
      if (parsheScrollTicking) return;
      parsheScrollTicking = true;
      window.requestAnimationFrame(() => {
        updateParsheProgress();
        parsheScrollTicking = false;
      });
    },
    { passive: true }
  );

  window.addEventListener("keydown", (event) => {
    if (event.target.closest("input, textarea, a, button")) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      prevBtn.click();
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      nextBtn.click();
    }
    if (event.key === "Escape") {
      clearVerseFocus();
    }
  });
}

function renderParsheText(parasha) {
  const labels = siteContent.parshePage;
  const meta = document.getElementById("parshe-meta");
  const nameEl = document.getElementById("parshe-name");
  const refEl = document.getElementById("parshe-ref");
  const linkEl = document.getElementById("parshe-sefaria-link");
  const textEl = document.getElementById("parshe-text");
  const sourceEl = document.getElementById("parshe-source");
  const reader = document.getElementById("parshe-reader");
  const rail = document.getElementById("parshe-nav-rail");

  const titleParts = [parasha.nameEn, parasha.nameHe].filter(Boolean);
  nameEl.textContent = titleParts.join(" · ");
  refEl.textContent = `${labels.refLabel}: ${parasha.ref}${
    parasha.heRef ? ` (${parasha.heRef})` : ""
  }`;
  linkEl.href = `https://www.sefaria.org/${parasha.url}?lang=yi&with=Yehoyesh`;
  linkEl.textContent = labels.sefariaLinkLabel;
  meta.hidden = false;
  meta.classList.add("is-ready");

  const chapters = groupVersesByChapter(parasha.verses);

  rail.innerHTML = chapters
    .map(
      (chapter, index) => `
        <button
          type="button"
          class="parshe-nav__chip${index === 0 ? " is-active" : ""}"
          data-chapter="${chapter.chapter}"
          role="tab"
        >${chapter.chapter}</button>
      `
    )
    .join("");

  textEl.innerHTML = chapters
    .map((chapter) => {
      const versesHtml = chapter.verses
        .map(
          (verse) => `
            <button type="button" class="parshe-verse" data-ref="${verse.chapter}:${verse.verse}">
              <span class="parshe-verse__num" aria-hidden="true">${verse.chapter}:${verse.verse}</span>
              <span class="parshe-verse__text">${escapeHTML(verse.text)}</span>
            </button>
          `
        )
        .join("");

      return `
        <section class="parshe-chapter" data-chapter="${chapter.chapter}" id="parshe-ch-${chapter.chapter}">
          <h2 class="parshe-chapter__title">
            <span class="parshe-chapter__mark" aria-hidden="true"></span>
            ${escapeHTML(String(chapter.chapter))}
          </h2>
          ${versesHtml}
        </section>
      `;
    })
    .join("");

  reader.hidden = false;
  sourceEl.textContent = labels.sourceLabel;
  sourceEl.hidden = false;

  initParsheInteractions();
}

function setParsheStatus(message, { isError = false, showRetry = false } = {}) {
  const statusEl = document.getElementById("parshe-status");
  const labels = siteContent.parshePage;

  if (!message) {
    statusEl.innerHTML = "";
    statusEl.hidden = true;
    statusEl.classList.remove("is-loading");
    return;
  }

  statusEl.hidden = false;
  statusEl.className = `parshe-status${isError ? " parshe-status--error" : " is-loading"}`;
  statusEl.innerHTML = `
    ${
      !isError
        ? `<div class="parshe-loader" aria-hidden="true"><span></span><span></span><span></span></div>`
        : ""
    }
    <p class="parshe-status__text">${escapeHTML(message)}</p>
    ${
      showRetry
        ? `<button type="button" class="btn btn-secondary btn-small" id="parshe-retry">${escapeHTML(
            labels.retryLabel
          )}</button>`
        : ""
    }
  `;

  const retryBtn = document.getElementById("parshe-retry");
  if (retryBtn) {
    retryBtn.addEventListener("click", () => {
      loadParshePage();
    });
  }
}

async function loadParshePage() {
  const labels = siteContent.parshePage;
  const reader = document.getElementById("parshe-reader");
  const meta = document.getElementById("parshe-meta");
  const sourceEl = document.getElementById("parshe-source");

  reader.hidden = true;
  document.getElementById("parshe-text").innerHTML = "";
  meta.hidden = true;
  meta.classList.remove("is-ready");
  sourceEl.hidden = true;
  setParsheStatus(labels.loading);

  try {
    const parasha = await fetchParashatHashavua();
    setParsheStatus("");
    renderParsheText(parasha);
  } catch (error) {
    console.error(error);
    setParsheStatus(labels.error, { isError: true, showRetry: true });
  }
}

function initParshePage() {
  initSharedLayout();

  const labels = siteContent.parshePage;
  document.title = `${labels.title} · ${siteContent.name}`;
  document.getElementById("parshe-back").textContent = labels.backLabel;
  document.getElementById("parshe-title").textContent = labels.title;
  document.getElementById("parshe-subtitle").textContent = labels.subtitle;

  loadParshePage();
}

document.addEventListener("DOMContentLoaded", initParshePage);
