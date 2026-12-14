/* ============================================================
   Yidish Velt Brasil · Di parashas hashavua (Sefaria)
   Yehoyesh (Yiddish) + Rashi commentary via API
   ============================================================ */

const SEFARIA_CALENDARS_URL =
  "https://www.sefaria.org/api/calendars?timezone=America/Sao_Paulo";
const SEFARIA_YEHOYESH = "Yehoyesh's Yiddish Tanakh Translation [yi]";
const SEFARIA_RASHI_PT = "Portuguese Version [pt]";
const SEFARIA_RASHI_EN = "Rashi Chumash, Metsudah Publications, 2009";

let parsheVerseElements = [];
let parsheActiveIndex = -1;
let parsheRevealObserver = null;
let parsheScrollTicking = false;
let parsheRashiByRef = new Map();
let parsheRashiMeta = null;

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
  const cleaned = String(ref || "").replace(/^(Steinsaltz|Rashi) on\s+/i, "");
  const match = cleaned.match(/^(.+?)\s+(\d+)(?::(\d+)(?:-(\d+))?)?$/);
  if (!match) return null;

  const chapter = Number(match[2]);
  const startVerse = match[3] ? Number(match[3]) : 1;
  return { book: match[1], chapter, startVerse };
}

function flattenSegmentedText(payload, fieldName) {
  const segments = Array.isArray(payload[fieldName]) ? payload[fieldName] : [];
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

function flattenYiddishVerses(payload) {
  return flattenSegmentedText(payload, "he");
}

function flattenRashiComments(payload, fieldName = "text") {
  const segments = Array.isArray(payload[fieldName]) ? payload[fieldName] : [];
  const comments = [];

  const pushVerseComments = (chapter, verse, items) => {
    const list = Array.isArray(items) ? items : items ? [items] : [];
    const texts = list.map(stripSefariaMarkup).filter(Boolean);
    if (!texts.length) return;
    comments.push({
      chapter,
      verse,
      text: texts.join("\n\n"),
    });
  };

  const startChapter = Number(payload.sections?.[0] || 1);
  const startVerse = Number(payload.sections?.[1] || 1);

  // Multi-chapter range: [chapter][verse][comments]
  if (Array.isArray(segments[0]) && Array.isArray(segments[0][0])) {
    segments.forEach((chapterVerses, chapterOffset) => {
      if (!Array.isArray(chapterVerses)) return;
      const chapter = startChapter + chapterOffset;
      const verseOffset = chapterOffset === 0 ? startVerse : 1;
      chapterVerses.forEach((verseComments, verseIndex) => {
        pushVerseComments(chapter, verseOffset + verseIndex, verseComments);
      });
    });
    return comments;
  }

  // Single verse: [comments]
  if (segments.length && typeof segments[0] === "string") {
    pushVerseComments(startChapter, startVerse, segments);
    return comments;
  }

  // Single chapter from a verse: [verse][comments]
  if (Array.isArray(segments[0])) {
    segments.forEach((verseComments, verseIndex) => {
      pushVerseComments(startChapter, startVerse + verseIndex, verseComments);
    });
    return comments;
  }

  return comments;
}

function bookFromParashaRef(ref) {
  const match = String(ref || "").match(/^(.+?)\s+\d+/);
  return match ? match[1] : "";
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

async function fetchRashiVersion(commentaryRef, versionTitle, languageName) {
  const v3Url =
    `https://www.sefaria.org/api/v3/texts/${encodeURIComponent(commentaryRef)}` +
    `?version=${encodeURIComponent(`${languageName}|${versionTitle}`)}` +
    `&return_format=text_only`;

  let payload = null;
  let version = null;

  const v3Response = await fetch(v3Url);
  if (v3Response.ok) {
    payload = await v3Response.json();
    version = payload.versions?.[0];
  }

  if (!version?.text) {
    const legacyUrl =
      `https://www.sefaria.org/api/texts/${encodeURIComponent(commentaryRef)}` +
      `?ven=${encodeURIComponent(versionTitle)}` +
      `&commentary=0&context=0`;
    const legacyResponse = await fetch(legacyUrl);
    if (!legacyResponse.ok) {
      throw new Error(`rashi ${legacyResponse.status}`);
    }
    payload = await legacyResponse.json();
    version = {
      text: payload.text,
      versionTitle: payload.versionTitle || versionTitle,
      license: payload.license || "",
      versionSource: payload.versionSource || "",
    };
  }

  const comments = flattenRashiComments(
    {
      spanningRefs: payload.spanningRefs,
      sections: payload.sections,
      toSections: payload.toSections,
      text: version.text,
    },
    "text"
  );

  return {
    comments,
    versionTitle: version.versionTitle || versionTitle,
    license: version.license || "",
    versionSource: version.versionSource || "",
    language: languageName,
  };
}

async function fetchRashiCommentary(parasha) {
  const book = bookFromParashaRef(parasha.ref);
  if (!book) throw new Error("livro da parashá não identificado");

  const range = String(parasha.ref).replace(/^(.+?)\s+/, "");
  const commentaryRef = `Rashi on ${book} ${range}`;

  try {
    const pt = await fetchRashiVersion(commentaryRef, SEFARIA_RASHI_PT, "portuguese");
    if (pt.comments.length) {
      return { ...pt, commentaryRef, langCode: "pt" };
    }
  } catch (error) {
    console.warn("Rashi PT indisponível:", error);
  }

  const en = await fetchRashiVersion(commentaryRef, SEFARIA_RASHI_EN, "english");
  return { ...en, commentaryRef, langCode: "en" };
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
  document.getElementById("parshe-commentary")?.classList.add("is-open");

  const active = parsheVerseElements[nextIndex];
  if (scroll && active) {
    active.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "center",
    });
  }

  showRashiForRef(active?.dataset.ref || "");
}

function clearVerseFocus() {
  parsheActiveIndex = -1;
  document.getElementById("parshe-reader")?.classList.remove("has-focus");
  document.getElementById("parshe-commentary")?.classList.remove("is-open");
  parsheVerseElements.forEach((el) => {
    el.classList.remove("is-active", "is-dimmed");
  });
  showRashiIdle();
}

function stepActiveVerse(delta) {
  if (!parsheVerseElements.length) return;
  if (parsheActiveIndex < 0) {
    setActiveVerse(delta > 0 ? 0 : parsheVerseElements.length - 1, { scroll: true });
    return;
  }
  setActiveVerse(parsheActiveIndex + delta, { scroll: true });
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
  const labels = siteContent.parshePage;

  document.getElementById("parshe-progress-label").textContent = labels.progressLabel;
  document.getElementById("parshe-hint").textContent = labels.verseHint;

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
      stepActiveVerse(-1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      stepActiveVerse(1);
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

function setCommentaryStatus(message, { isError = false } = {}) {
  const statusEl = document.getElementById("parshe-commentary-status");
  if (!statusEl) return;

  if (!message) {
    statusEl.hidden = true;
    statusEl.innerHTML = "";
    return;
  }

  statusEl.hidden = false;
  statusEl.className = `parshe-rashi__status${isError ? " is-error" : ""}`;
  statusEl.innerHTML = `<p>${escapeHTML(message)}</p>`;
}

function markVersesWithRashi() {
  parsheVerseElements.forEach((el) => {
    const hasRashi = parsheRashiByRef.has(el.dataset.ref);
    el.classList.toggle("has-rashi", hasRashi);
    el.setAttribute("data-has-rashi", hasRashi ? "true" : "false");
  });
}

function showRashiIdle() {
  const labels = siteContent.parshePage;
  const passukEl = document.getElementById("parshe-commentary-passuk");
  const bodyEl = document.getElementById("parshe-commentary-body");

  if (passukEl) {
    passukEl.hidden = true;
    passukEl.textContent = "";
  }

  if (!parsheRashiMeta) {
    bodyEl.innerHTML = "";
    return;
  }

  setCommentaryStatus("");
  bodyEl.innerHTML = `<p class="parshe-rashi__idle">${escapeHTML(labels.commentaryIdle)}</p>`;
}

function showRashiForRef(ref) {
  const labels = siteContent.parshePage;
  const passukEl = document.getElementById("parshe-commentary-passuk");
  const bodyEl = document.getElementById("parshe-commentary-body");

  if (!parsheRashiMeta) return;

  if (passukEl) {
    passukEl.hidden = false;
    passukEl.textContent = `${labels.commentaryPassukLabel} ${ref}`;
  }

  const comment = parsheRashiByRef.get(ref);
  if (!comment) {
    setCommentaryStatus(labels.commentaryNoneForVerse);
    bodyEl.innerHTML = "";
    return;
  }

  setCommentaryStatus("");
  const paragraphs = String(comment.text)
    .split(/\n\n+/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => `<p class="parshe-rashi__text">${escapeHTML(part)}</p>`)
    .join("");

  bodyEl.innerHTML = `
    <article class="parshe-rashi__comment">
      ${paragraphs}
    </article>
  `;
}

function setupRashiPanel(parasha, commentary) {
  const labels = siteContent.parshePage;
  const section = document.getElementById("parshe-commentary");
  const eyebrowEl = document.getElementById("parshe-commentary-eyebrow");
  const titleEl = document.getElementById("parshe-commentary-title");
  const sourceEl = document.getElementById("parshe-commentary-source");
  const bodyEl = document.getElementById("parshe-commentary-body");

  parsheRashiByRef = new Map();
  parsheRashiMeta = null;

  section.hidden = false;
  section.classList.remove("is-open");
  eyebrowEl.textContent = labels.commentaryEyebrow;
  titleEl.textContent = labels.commentaryTitle;

  if (!commentary?.comments?.length) {
    setCommentaryStatus(labels.commentaryEmpty, { isError: true });
    bodyEl.innerHTML = "";
    sourceEl.hidden = true;
    markVersesWithRashi();
    return;
  }

  commentary.comments.forEach((item) => {
    parsheRashiByRef.set(`${item.chapter}:${item.verse}`, item);
  });

  const langLabel =
    commentary.langCode === "pt" ? labels.commentaryLangPt : labels.commentaryLangEn;
  const sefariaUrl = `https://www.sefaria.org/${commentary.commentaryRef
    .replace(/ /g, "_")
    .replace(/:/g, ".")}?lang=bi`;
  const licenseBit = commentary.license ? ` · ${commentary.license}` : "";

  parsheRashiMeta = {
    versionTitle: commentary.versionTitle,
    langLabel,
    sefariaUrl,
    book: bookFromParashaRef(parasha.ref),
    licenseBit,
  };

  sourceEl.hidden = false;
  sourceEl.innerHTML = `
    <span>${escapeHTML(labels.commentarySourceLabel)}: ${escapeHTML(
      commentary.versionTitle
    )} · ${escapeHTML(labels.commentaryLangLabel)}: ${escapeHTML(langLabel)}${escapeHTML(
      licenseBit
    )}</span>
    <a href="${sefariaUrl}" target="_blank" rel="noopener noreferrer">${escapeHTML(
      labels.commentarySefariaLinkLabel
    )}</a>
  `;

  markVersesWithRashi();
  showRashiIdle();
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
  const commentarySection = document.getElementById("parshe-commentary");

  reader.hidden = true;
  document.getElementById("parshe-text").innerHTML = "";
  meta.hidden = true;
  meta.classList.remove("is-ready");
  sourceEl.hidden = true;
  commentarySection.hidden = true;
  commentarySection.classList.remove("is-open");
  document.getElementById("parshe-commentary-body").innerHTML = "";
  document.getElementById("parshe-commentary-passuk").hidden = true;
  document.getElementById("parshe-commentary-source").hidden = true;
  parsheRashiByRef = new Map();
  parsheRashiMeta = null;
  setParsheStatus(labels.loading);

  try {
    const parasha = await fetchParashatHashavua();
    setParsheStatus("");
    renderParsheText(parasha);

    commentarySection.hidden = false;
    document.getElementById("parshe-commentary-eyebrow").textContent = labels.commentaryEyebrow;
    document.getElementById("parshe-commentary-title").textContent = labels.commentaryTitle;
    setCommentaryStatus(labels.commentaryLoading);

    try {
      const commentary = await fetchRashiCommentary(parasha);
      setupRashiPanel(parasha, commentary);
      if (parsheActiveIndex >= 0) {
        showRashiForRef(parsheVerseElements[parsheActiveIndex]?.dataset.ref || "");
      }
    } catch (commentaryError) {
      console.error(commentaryError);
      setCommentaryStatus(labels.commentaryError, { isError: true });
    }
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
