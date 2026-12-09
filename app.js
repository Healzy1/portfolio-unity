(function () {
  const data = window.PORTFOLIO_DATA;
  const i18n = window.PORTFOLIO_I18N;
  if (!data || !i18n) return;

  const { profile, featuredTcc, projects } = data;
  const STORAGE_KEY = "portfolio_lang";
  const DEFAULT_FALLBACK_LANG = "en";

  let currentLang = DEFAULT_FALLBACK_LANG;
  let activeViewIndex = 0;
  let activeCodeIndex = 0;
  let activeLightboxSource = null;
  const copyTimers = new WeakMap();

  // --- LANGUAGE RESOLUTION ---
  function normalizeLang(value) {
    if (!value) return null;
    const lower = String(value).trim().toLowerCase().replace("_", "-");
    if (lower === "pt" || lower.startsWith("pt-")) return "pt-BR";
    if (lower === "en" || lower.startsWith("en-")) return "en";
    return null;
  }

  function getUrlLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      return normalizeLang(params.get("lang"));
    } catch {
      return null;
    }
  }

  function getStoredLang() {
    try {
      return normalizeLang(window.localStorage.getItem(STORAGE_KEY));
    } catch {
      return null;
    }
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors (private browsing / restricted origins)
    }
  }

  function syncUrlLangIfPresent(lang) {
    try {
      const url = new URL(window.location.href);
      if (!url.searchParams.has("lang")) return;
      const code = i18n[lang]?.urlCode || "en";
      url.searchParams.set("lang", code);
      window.history.replaceState(null, "", url.toString());
    } catch {
      // Ignore history errors on file:// or restricted environments
    }
  }

  function detectBrowserLang() {
    const langs =
      Array.isArray(navigator.languages) && navigator.languages.length
        ? navigator.languages
        : [navigator.language || ""];
    const primary = langs.map((l) => String(l || "").trim().toLowerCase()).find(Boolean) || "";
    if (primary.startsWith("pt")) return "pt-BR";
    return DEFAULT_FALLBACK_LANG;
  }

  function resolveInitialLang() {
    return getUrlLang() || getStoredLang() || detectBrowserLang();
  }

  // --- DOM HELPERS ---
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el && typeof text === "string") el.textContent = text;
  };

  const setAttr = (id, attr, value) => {
    const el = document.getElementById(id);
    if (el && typeof value === "string") el.setAttribute(attr, value);
  };

  function createLinkBtn(label, href, primary = false, external = true) {
    const a = document.createElement("a");
    a.className = primary ? "btn btn-primary" : "btn";
    a.textContent = label;
    a.href = href;
    if (external) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    return a;
  }

  async function copyToClipboard(text, btn, getDefaultLabel, getSuccessLabel) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }

    const prevTimer = copyTimers.get(btn);
    if (prevTimer) clearTimeout(prevTimer);

    btn.textContent = getSuccessLabel();
    btn.classList.add("btn-copied");
    const timer = setTimeout(() => {
      btn.textContent = getDefaultLabel();
      btn.classList.remove("btn-copied");
      copyTimers.delete(btn);
    }, 1800);
    copyTimers.set(btn, timer);
  }

  // --- LIGHTBOX ---
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  function openLightbox(src, alt, caption, sourceMeta = null) {
    activeLightboxSource = sourceMeta;
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightboxCaption.textContent = caption;
    lightbox.hidden = false;
    lightboxClose.focus();
  }

  function closeLightbox() {
    activeLightboxSource = null;
    lightbox.hidden = true;
  }

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
  });

  // --- TCC STAGE & CODE RENDERERS ---
  const viewPillsEl = document.getElementById("tcc-view-pills");
  const thumbStripEl = document.getElementById("tcc-thumb-strip");
  const stageImg = document.getElementById("tcc-stage-img");
  const captionTag = document.getElementById("tcc-caption-tag");
  const captionText = document.getElementById("tcc-caption-text");
  const codeTabsEl = document.getElementById("tcc-code-tabs");
  const codeLangEl = document.getElementById("tcc-code-lang");
  const codeContentEl = document.getElementById("tcc-code-content");
  const copyCodeBtn = document.getElementById("btn-copy-code");

  function getT() {
    return i18n[currentLang] || i18n[DEFAULT_FALLBACK_LANG];
  }

  function renderTccStage() {
    const t = getT().tccSection;
    const view = featuredTcc.views[activeViewIndex];
    if (!view) return;
    const viewText = t.views[view.id] || { label: view.id, tag: "", caption: "" };

    stageImg.src = view.image;
    stageImg.alt = viewText.label;
    captionTag.textContent = `${viewText.label} · ${viewText.tag}`;
    captionText.textContent = viewText.caption;

    Array.from(viewPillsEl.children).forEach((btn, idx) => {
      const isAct = idx === activeViewIndex;
      btn.classList.toggle("is-active", isAct);
      btn.setAttribute("aria-selected", String(isAct));
    });

    Array.from(thumbStripEl.children).forEach((btn, idx) => {
      btn.classList.toggle("is-active", idx === activeViewIndex);
    });
  }

  function renderTccCode() {
    const t = getT().tccSection;
    const snippet = featuredTcc.codeSnippets[activeCodeIndex];
    if (!snippet) return;

    codeLangEl.textContent = t.codeLanguages[snippet.id] || "";
    codeContentEl.textContent = snippet.code;
    Array.from(codeTabsEl.children).forEach((btn, idx) => {
      const isAct = idx === activeCodeIndex;
      btn.classList.toggle("is-active", isAct);
      btn.setAttribute("aria-selected", String(isAct));
    });
  }

  // Bind persistent TCC controls once
  document.getElementById("btn-prev-view").addEventListener("click", () => {
    const total = featuredTcc.views.length;
    activeViewIndex = (activeViewIndex - 1 + total) % total;
    renderTccStage();
  });

  document.getElementById("btn-next-view").addEventListener("click", () => {
    const total = featuredTcc.views.length;
    activeViewIndex = (activeViewIndex + 1) % total;
    renderTccStage();
  });

  document.getElementById("tcc-stage-btn").addEventListener("click", () => {
    const view = featuredTcc.views[activeViewIndex];
    if (!view) return;
    const viewText = getT().tccSection.views[view.id];
    openLightbox(
      view.image,
      viewText.label,
      `${viewText.label}: ${viewText.caption}`,
      { type: "tcc", id: view.id }
    );
  });

  copyCodeBtn.addEventListener("click", () => {
    const snippet = featuredTcc.codeSnippets[activeCodeIndex];
    if (!snippet) return;
    copyToClipboard(
      snippet.code,
      copyCodeBtn,
      () => getT().tccSection.copyBtn,
      () => getT().tccSection.copiedBtn
    );
  });

  // --- FULL LOCALIZED RENDER ---
  function renderAll() {
    const t = getT();

    // Document metadata & lang
    document.documentElement.lang = t.htmlLang;
    document.title = t.meta.title;
    setAttr("meta-description", "content", t.meta.description);

    // Language switcher state
    setAttr("lang-switch", "aria-label", t.langSwitcher.ariaLabel);
    const ptBtn = document.getElementById("btn-lang-pt");
    const enBtn = document.getElementById("btn-lang-en");
    if (ptBtn && enBtn) {
      ptBtn.textContent = t.langSwitcher.ptLabel;
      ptBtn.title = t.langSwitcher.ptTitle;
      ptBtn.classList.toggle("is-active", currentLang === "pt-BR");
      ptBtn.setAttribute("aria-pressed", String(currentLang === "pt-BR"));

      enBtn.textContent = t.langSwitcher.enLabel;
      enBtn.title = t.langSwitcher.enTitle;
      enBtn.classList.toggle("is-active", currentLang === "en");
      enBtn.setAttribute("aria-pressed", String(currentLang === "en"));
    }

    // Header & Skip link
    setText("skip-link", t.skipLink);
    setText("brand-name", profile.name);
    setText("brand-handle", profile.handle);
    setAttr("main-nav", "aria-label", t.nav.ariaLabel);
    setText("nav-about", t.nav.about);
    setText("nav-projects", t.nav.projects);
    setText("nav-tcc", t.nav.tcc);
    setText("nav-tools", t.nav.tools);
    setText("nav-contact", t.nav.contact);

    // Hero
    setText("hero-meta", t.hero.metaLine);
    setText("hero-title", profile.name);
    setText("hero-role", t.hero.role);
    setText("hero-tagline", t.hero.tagline);

    const heroActions = document.getElementById("hero-actions");
    heroActions.replaceChildren();
    heroActions.appendChild(createLinkBtn(t.hero.viewProjects, "#projetos", true, false));
    if (profile.githubUrl) heroActions.appendChild(createLinkBtn(t.hero.github, profile.githubUrl));
    if (profile.linkedinUrl) heroActions.appendChild(createLinkBtn(t.hero.linkedin, profile.linkedinUrl));
    if (profile.email) {
      const copyEmailBtn = document.createElement("button");
      copyEmailBtn.type = "button";
      copyEmailBtn.className = "btn";
      copyEmailBtn.textContent = profile.email;
      copyEmailBtn.title = t.hero.copyEmailTitle;
      copyEmailBtn.addEventListener("click", () =>
        copyToClipboard(
          profile.email,
          copyEmailBtn,
          () => profile.email,
          () => getT().hero.emailCopied
        )
      );
      heroActions.appendChild(copyEmailBtn);
    }

    // Subtle Hero 3-project quick-index strip
    const heroIndex = document.getElementById("hero-index");
    heroIndex.setAttribute("aria-label", t.hero.indexLabel);
    heroIndex.replaceChildren();
    (t.hero.quickIndex || []).forEach((item) => {
      const a = document.createElement("a");
      a.className = "hero-index-card";
      a.href = item.target;

      const tag = document.createElement("span");
      tag.className = "hero-index-tag";
      tag.textContent = item.tag;

      const title = document.createElement("strong");
      title.className = "hero-index-title";
      title.textContent = item.title;

      const sub = document.createElement("span");
      sub.className = "hero-index-sub";
      sub.textContent = item.subtitle;

      a.append(tag, title, sub);
      heroIndex.appendChild(a);
    });

    // About
    setText("about-eyebrow", t.about.eyebrow);
    setText("about-heading", t.about.heading);
    const aboutBio = document.getElementById("about-bio");
    aboutBio.replaceChildren();
    (t.about.paragraphs || []).forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      aboutBio.appendChild(p);
    });

    // Gameplay Projects (1 & 2)
    setText("projects-eyebrow", t.projectsSection.eyebrow);
    setText("projects-heading", t.projectsSection.heading);
    setText("projects-subtitle", t.projectsSection.subtitle);

    const projectsGrid = document.getElementById("projects-grid");
    projectsGrid.replaceChildren();
    projects.forEach((proj) => {
      const copy = t.projectsSection.items[proj.id];
      if (!copy) return;

      const article = document.createElement("article");
      article.className = "project-card";
      article.id = proj.id;

      const visualBtn = document.createElement("button");
      visualBtn.type = "button";
      visualBtn.className = "project-visual";
      visualBtn.setAttribute("aria-label", `${t.projectsSection.expandHint}: ${copy.title}`);

      if (proj.visual && proj.visual.type === "image") {
        const img = document.createElement("img");
        img.className = "cover-img";
        img.src = proj.visual.src;
        img.alt = copy.imageAlt || copy.title;
        visualBtn.appendChild(img);

        const hint = document.createElement("span");
        hint.className = "stage-zoom-hint";
        hint.textContent = t.projectsSection.expandHint;
        visualBtn.appendChild(hint);

        visualBtn.addEventListener("click", () => {
          const liveCopy = getT().projectsSection.items[proj.id];
          openLightbox(
            proj.visual.src,
            liveCopy.imageAlt || liveCopy.title,
            liveCopy.imageCaption || liveCopy.title,
            { type: "project", id: proj.id }
          );
        });
      }

      const body = document.createElement("div");
      body.className = "project-body";

      const meta = document.createElement("div");
      meta.className = "project-meta";
      const catSpan = document.createElement("span");
      catSpan.textContent = copy.category;
      const engSpan = document.createElement("span");
      engSpan.textContent = copy.engine;
      meta.append(catSpan, engSpan);

      const h3 = document.createElement("h3");
      h3.textContent = copy.title;

      const summary = document.createElement("p");
      summary.className = "project-summary";
      summary.textContent = copy.summary;

      body.append(meta, h3, summary);

      if (copy.roleNote) {
        const roleBox = document.createElement("div");
        roleBox.className = "card-callout card-callout-role";
        const strong = document.createElement("strong");
        strong.textContent = t.projectsSection.roleLabel;
        const span = document.createElement("span");
        span.textContent = copy.roleNote;
        roleBox.append(strong, span);
        body.appendChild(roleBox);
      }

      if (copy.challenge) {
        const chalBox = document.createElement("div");
        chalBox.className = "card-callout card-callout-challenge";
        const strong = document.createElement("strong");
        strong.textContent = t.projectsSection.challengeLabel;
        const span = document.createElement("span");
        span.textContent = copy.challenge;
        chalBox.append(strong, span);
        body.appendChild(chalBox);
      }

      const ul = document.createElement("ul");
      ul.className = "bullet-list";
      (copy.highlights || []).forEach((h) => {
        const li = document.createElement("li");
        li.textContent = h;
        ul.appendChild(li);
      });

      const tagRow = document.createElement("div");
      tagRow.className = "tag-row";
      (copy.tags || []).forEach((tagText) => {
        const span = document.createElement("span");
        span.className = "tag";
        span.textContent = tagText;
        tagRow.appendChild(span);
      });

      const actions = document.createElement("div");
      actions.className = "action-row";
      (proj.links || []).forEach((l) => {
        const label = (copy.linkLabels && copy.linkLabels[l.key]) || l.key;
        actions.appendChild(createLinkBtn(label, l.url, Boolean(l.primary)));
      });

      body.append(ul, tagRow, actions);
      article.append(visualBtn, body);
      projectsGrid.appendChild(article);
    });

    // Featured TCC (3)
    const tcc = t.tccSection;
    setText("tcc-badge", tcc.badge);
    setText("tcc-title", tcc.title);
    setText("tcc-subtitle", tcc.subtitle);
    setText("tcc-role-label", tcc.roleLabel);
    setText("tcc-role-note", tcc.roleNote);
    setText("tcc-challenge-label", tcc.challengeLabel);
    setText("tcc-challenge", tcc.challenge);
    setAttr("tcc-view-pills", "aria-label", tcc.pillsAriaLabel);
    setAttr("tcc-stage-btn", "aria-label", tcc.stageBtnAriaLabel);
    setText("tcc-zoom-hint", tcc.zoomHint);
    setAttr("btn-prev-view", "aria-label", tcc.prevAriaLabel);
    setAttr("btn-next-view", "aria-label", tcc.nextAriaLabel);
    setAttr("tcc-thumb-strip", "aria-label", tcc.thumbsAriaLabel);
    setText("tcc-implemented-heading", tcc.implementedHeading);
    setText("tcc-code-heading", tcc.codeHeading);
    if (!copyTimers.has(copyCodeBtn)) {
      copyCodeBtn.textContent = tcc.copyBtn;
    }

    const specsRow = document.getElementById("tcc-specs");
    specsRow.replaceChildren();
    (tcc.specs || []).forEach((s) => {
      const span = document.createElement("span");
      span.className = "spec-pill";
      span.textContent = s;
      specsRow.appendChild(span);
    });

    const highlightsEl = document.getElementById("tcc-highlights");
    highlightsEl.replaceChildren();
    (tcc.highlights || []).forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      highlightsEl.appendChild(li);
    });

    const tccLinksEl = document.getElementById("tcc-links");
    tccLinksEl.replaceChildren();
    tccLinksEl.appendChild(createLinkBtn(tcc.repoBtn, featuredTcc.repoUrl, true));
    if (featuredTcc.shaderUrl) {
      tccLinksEl.appendChild(createLinkBtn(tcc.shaderBtn, featuredTcc.shaderUrl, false));
    }

    // TCC gallery pills & thumbnails
    viewPillsEl.replaceChildren();
    thumbStripEl.replaceChildren();
    featuredTcc.views.forEach((view, idx) => {
      const viewText = tcc.views[view.id] || { label: view.id };

      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = "cond-btn";
      pill.setAttribute("role", "tab");
      pill.textContent = viewText.label;
      pill.addEventListener("click", () => {
        activeViewIndex = idx;
        renderTccStage();
      });
      viewPillsEl.appendChild(pill);

      const thumb = document.createElement("button");
      thumb.type = "button";
      thumb.className = "thumb-btn";
      const thumbImg = document.createElement("img");
      thumbImg.src = view.image;
      thumbImg.alt = viewText.label;
      const thumbSpan = document.createElement("span");
      thumbSpan.textContent = viewText.label;
      thumb.append(thumbImg, thumbSpan);
      thumb.addEventListener("click", () => {
        activeViewIndex = idx;
        renderTccStage();
      });
      thumbStripEl.appendChild(thumb);
    });
    renderTccStage();

    // TCC code tabs
    codeTabsEl.replaceChildren();
    featuredTcc.codeSnippets.forEach((snippet, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "code-tab";
      btn.setAttribute("role", "tab");
      btn.textContent = snippet.label;
      btn.addEventListener("click", () => {
        activeCodeIndex = idx;
        renderTccCode();
      });
      codeTabsEl.appendChild(btn);
    });
    renderTccCode();

    // Skills
    setText("skills-eyebrow", t.skillsSection.eyebrow);
    setText("skills-heading", t.skillsSection.heading);
    const skillsGrid = document.getElementById("skills-grid");
    skillsGrid.replaceChildren();
    (t.skillsSection.groups || []).forEach((group) => {
      const row = document.createElement("div");
      row.className = "skill-group";

      const h3 = document.createElement("h3");
      h3.textContent = group.group;

      const tagsDiv = document.createElement("div");
      tagsDiv.className = "skill-tags";
      (group.tags || []).forEach((tagText) => {
        const span = document.createElement("span");
        span.className = "skill-chip";
        span.textContent = tagText;
        tagsDiv.appendChild(span);
      });

      row.append(h3, tagsDiv);
      skillsGrid.appendChild(row);
    });

    // Contact Footer
    const c = t.contactSection;
    setText("contact-eyebrow", c.eyebrow);
    setText("contact-heading", c.heading);
    setText("contact-note", c.note);
    setText("footer-copy", `${profile.name} (${profile.handle})`);
    setText("footer-hosted", c.hosted);

    const contactCards = document.getElementById("contact-cards");
    contactCards.replaceChildren();

    if (profile.email) {
      const item = document.createElement("div");
      item.className = "contact-item";

      const info = document.createElement("div");
      const label = document.createElement("span");
      label.className = "contact-item-label";
      label.textContent = c.emailLabel;
      const val = document.createElement("span");
      val.className = "contact-item-value";
      val.textContent = profile.email;
      info.append(label, val);

      const actions = document.createElement("div");
      actions.className = "contact-item-actions";

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "contact-pill-btn";
      copyBtn.textContent = c.copy;
      copyBtn.addEventListener("click", () =>
        copyToClipboard(
          profile.email,
          copyBtn,
          () => getT().contactSection.copy,
          () => getT().contactSection.copied
        )
      );

      const mailLink = document.createElement("a");
      mailLink.className = "contact-pill-btn";
      mailLink.href = `mailto:${profile.email}`;
      mailLink.textContent = c.send;

      actions.append(copyBtn, mailLink);
      item.append(info, actions);
      contactCards.appendChild(item);
    }

    if (profile.linkedinUrl) {
      const item = document.createElement("a");
      item.className = "contact-item";
      item.href = profile.linkedinUrl;
      item.target = "_blank";
      item.rel = "noopener noreferrer";

      const info = document.createElement("div");
      const label = document.createElement("span");
      label.className = "contact-item-label";
      label.textContent = "LinkedIn";
      const val = document.createElement("span");
      val.className = "contact-item-value";
      val.textContent = profile.name;
      info.append(label, val);

      const pill = document.createElement("span");
      pill.className = "contact-pill-btn";
      pill.textContent = c.open;

      item.append(info, pill);
      contactCards.appendChild(item);
    }

    if (profile.githubUrl) {
      const item = document.createElement("a");
      item.className = "contact-item";
      item.href = profile.githubUrl;
      item.target = "_blank";
      item.rel = "noopener noreferrer";

      const info = document.createElement("div");
      const label = document.createElement("span");
      label.className = "contact-item-label";
      label.textContent = "GitHub";
      const val = document.createElement("span");
      val.className = "contact-item-value";
      val.textContent = `github.com/${profile.githubUsername}`;
      info.append(label, val);

      const pill = document.createElement("span");
      pill.className = "contact-pill-btn";
      pill.textContent = c.open;

      item.append(info, pill);
      contactCards.appendChild(item);
    }

    // Lightbox ARIA & open caption sync
    setAttr("lightbox", "aria-label", t.lightbox.dialogAriaLabel);
    setAttr("lightbox-close", "aria-label", t.lightbox.closeAriaLabel);
    if (!lightbox.hidden && activeLightboxSource) {
      if (activeLightboxSource.type === "tcc") {
        const viewText = t.tccSection.views[activeLightboxSource.id];
        if (viewText) {
          lightboxImg.alt = viewText.label;
          lightboxCaption.textContent = `${viewText.label}: ${viewText.caption}`;
        }
      } else if (activeLightboxSource.type === "project") {
        const projCopy = t.projectsSection.items[activeLightboxSource.id];
        if (projCopy) {
          lightboxImg.alt = projCopy.imageAlt || projCopy.title;
          lightboxCaption.textContent = projCopy.imageCaption || projCopy.title;
        }
      }
    }
  }

  function setLanguage(lang, { persist = false, syncUrl = false } = {}) {
    const normalized = normalizeLang(lang) || DEFAULT_FALLBACK_LANG;
    currentLang = normalized;
    if (persist) saveLang(normalized);
    if (syncUrl) syncUrlLangIfPresent(normalized);
    renderAll();
  }

  // Bind language buttons
  document.querySelectorAll(".lang-btn[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetLang = btn.getAttribute("data-lang");
      if (targetLang && targetLang !== currentLang) {
        setLanguage(targetLang, { persist: true, syncUrl: true });
      }
    });
  });

  // Initial render (URL ?lang= > localStorage > navigator.language > en fallback)
  setLanguage(resolveInitialLang(), { persist: false, syncUrl: false });
})();
