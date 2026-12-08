(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const { profile, featuredTcc, projects, skills } = data;

  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el && text) el.textContent = text;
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

  async function copyToClipboard(text, btn, defaultLabel, successLabel = "Copiado ✓") {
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
    btn.textContent = successLabel;
    btn.classList.add("btn-copied");
    setTimeout(() => {
      btn.textContent = defaultLabel;
      btn.classList.remove("btn-copied");
    }, 1800);
  }

  // --- HERO ---
  setText("brand-name", profile.name);
  setText("brand-handle", profile.handle);
  setText("hero-meta", profile.metaLine);
  setText("hero-title", profile.name);
  setText("hero-role", profile.role);
  setText("hero-tagline", profile.tagline);
  setText("footer-copy", `${profile.name} (${profile.handle})`);

  const heroActions = document.getElementById("hero-actions");
  heroActions.appendChild(createLinkBtn("Ver projetos", "#tcc", true, false));
  if (profile.githubUrl) heroActions.appendChild(createLinkBtn("GitHub", profile.githubUrl));
  if (profile.linkedinUrl) heroActions.appendChild(createLinkBtn("LinkedIn", profile.linkedinUrl));
  if (profile.email) {
    const copyEmailBtn = document.createElement("button");
    copyEmailBtn.type = "button";
    copyEmailBtn.className = "btn";
    copyEmailBtn.textContent = profile.email;
    copyEmailBtn.title = "Clique para copiar o e-mail";
    copyEmailBtn.addEventListener("click", () =>
      copyToClipboard(profile.email, copyEmailBtn, profile.email, "E-mail copiado ✓")
    );
    heroActions.appendChild(copyEmailBtn);
  }

  // --- ABOUT ---
  const aboutBio = document.getElementById("about-bio");
  (profile.bioParagraphs || []).forEach((text) => {
    const p = document.createElement("p");
    p.textContent = text;
    aboutBio.appendChild(p);
  });

  // --- LIGHTBOX ---
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  function openLightbox(src, alt, caption) {
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightboxCaption.textContent = caption;
    lightbox.hidden = false;
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
  }

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
  });

  // --- FEATURED TCC ---
  setText("tcc-badge", featuredTcc.badge);
  setText("tcc-title", featuredTcc.title);
  setText("tcc-subtitle", featuredTcc.subtitle);
  setText("tcc-role-note", featuredTcc.roleNote);
  setText("tcc-challenge", featuredTcc.challenge);

  const specsRow = document.getElementById("tcc-specs");
  (featuredTcc.specs || []).forEach((s) => {
    const span = document.createElement("span");
    span.className = "spec-pill";
    span.textContent = s;
    specsRow.appendChild(span);
  });

  const highlightsEl = document.getElementById("tcc-highlights");
  featuredTcc.highlights.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    highlightsEl.appendChild(li);
  });

  const tccLinksEl = document.getElementById("tcc-links");
  tccLinksEl.appendChild(createLinkBtn("Ver repositório no GitHub", featuredTcc.repoUrl, true));
  if (featuredTcc.shaderUrl) {
    tccLinksEl.appendChild(createLinkBtn("Ver FilterAssist.shader", featuredTcc.shaderUrl, false));
  }

  // Gallery
  let activeViewIndex = 0;
  const views = featuredTcc.views || [];
  const viewPillsEl = document.getElementById("tcc-view-pills");
  const thumbStripEl = document.getElementById("tcc-thumb-strip");
  const stageImg = document.getElementById("tcc-stage-img");
  const captionTag = document.getElementById("tcc-caption-tag");
  const captionText = document.getElementById("tcc-caption-text");

  function renderStage() {
    const view = views[activeViewIndex];
    if (!view) return;

    stageImg.src = view.image;
    stageImg.alt = view.label;
    captionTag.textContent = `${view.label} · ${view.tag}`;
    captionText.textContent = view.caption;

    Array.from(viewPillsEl.children).forEach((btn, idx) => {
      const isAct = idx === activeViewIndex;
      btn.classList.toggle("is-active", isAct);
      btn.setAttribute("aria-selected", String(isAct));
    });

    Array.from(thumbStripEl.children).forEach((btn, idx) => {
      btn.classList.toggle("is-active", idx === activeViewIndex);
    });
  }

  views.forEach((view, idx) => {
    const pill = document.createElement("button");
    pill.type = "button";
    pill.className = "cond-btn";
    pill.role = "tab";
    pill.textContent = view.label;
    pill.addEventListener("click", () => {
      activeViewIndex = idx;
      renderStage();
    });
    viewPillsEl.appendChild(pill);

    const thumb = document.createElement("button");
    thumb.type = "button";
    thumb.className = "thumb-btn";
    thumb.innerHTML = `<img src="" alt="" /><span></span>`;
    thumb.querySelector("img").src = view.image;
    thumb.querySelector("img").alt = view.label;
    thumb.querySelector("span").textContent = view.label;
    thumb.addEventListener("click", () => {
      activeViewIndex = idx;
      renderStage();
    });
    thumbStripEl.appendChild(thumb);
  });

  document.getElementById("btn-prev-view").addEventListener("click", () => {
    activeViewIndex = (activeViewIndex - 1 + views.length) % views.length;
    renderStage();
  });

  document.getElementById("btn-next-view").addEventListener("click", () => {
    activeViewIndex = (activeViewIndex + 1) % views.length;
    renderStage();
  });

  document.getElementById("tcc-stage-btn").addEventListener("click", () => {
    const view = views[activeViewIndex];
    if (!view) return;
    openLightbox(view.image, view.label, `${view.label}: ${view.caption}`);
  });

  renderStage();

  // Code tabs
  let activeCodeIndex = 0;
  const codeTabsEl = document.getElementById("tcc-code-tabs");
  const codeLangEl = document.getElementById("tcc-code-lang");
  const codeContentEl = document.getElementById("tcc-code-content");
  const copyCodeBtn = document.getElementById("btn-copy-code");

  function renderCode() {
    const snippet = featuredTcc.codeSnippets[activeCodeIndex];
    codeLangEl.textContent = snippet.language;
    codeContentEl.textContent = snippet.code;
    Array.from(codeTabsEl.children).forEach((btn, idx) => {
      btn.classList.toggle("is-active", idx === activeCodeIndex);
      btn.setAttribute("aria-selected", String(idx === activeCodeIndex));
    });
  }

  featuredTcc.codeSnippets.forEach((snippet, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "code-tab";
    btn.role = "tab";
    btn.textContent = snippet.label;
    btn.addEventListener("click", () => {
      activeCodeIndex = idx;
      renderCode();
    });
    codeTabsEl.appendChild(btn);
  });

  copyCodeBtn.addEventListener("click", () => {
    const snippet = featuredTcc.codeSnippets[activeCodeIndex];
    copyToClipboard(snippet.code, copyCodeBtn, "Copiar");
  });

  renderCode();

  // --- OTHER PROJECTS ---
  const projectsGrid = document.getElementById("projects-grid");
  projects.forEach((proj) => {
    const article = document.createElement("article");
    article.className = "project-card";

    const visualDiv = document.createElement("div");
    visualDiv.className = "project-visual";
    if (proj.visual && proj.visual.type === "image") {
      const img = document.createElement("img");
      img.className = "cover-img";
      img.src = proj.visual.src;
      img.alt = proj.visual.alt || proj.title;
      visualDiv.appendChild(img);
      visualDiv.addEventListener("click", () =>
        openLightbox(proj.visual.src, proj.visual.alt || proj.title, proj.title)
      );
    }

    const body = document.createElement("div");
    body.className = "project-body";

    const meta = document.createElement("div");
    meta.className = "project-meta";
    meta.innerHTML = `<span></span><span></span>`;
    meta.children[0].textContent = proj.category;
    meta.children[1].textContent = proj.engine;

    const h3 = document.createElement("h3");
    h3.textContent = proj.title;

    const summary = document.createElement("p");
    summary.className = "project-summary";
    summary.textContent = proj.summary;

    body.append(meta, h3, summary);

    if (proj.roleNote) {
      const roleBox = document.createElement("div");
      roleBox.className = "card-callout card-callout-role";
      roleBox.innerHTML = `<strong>Papel &amp; Créditos</strong><span></span>`;
      roleBox.querySelector("span").textContent = proj.roleNote;
      body.appendChild(roleBox);
    }

    if (proj.challenge) {
      const chalBox = document.createElement("div");
      chalBox.className = "card-callout card-callout-challenge";
      chalBox.innerHTML = `<strong>Desafio Técnico Resolvido</strong><span></span>`;
      chalBox.querySelector("span").textContent = proj.challenge;
      body.appendChild(chalBox);
    }

    const ul = document.createElement("ul");
    ul.className = "bullet-list";
    proj.highlights.forEach((h) => {
      const li = document.createElement("li");
      li.textContent = h;
      ul.appendChild(li);
    });

    const tagRow = document.createElement("div");
    tagRow.className = "tag-row";
    proj.tags.forEach((t) => {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = t;
      tagRow.appendChild(span);
    });

    const actions = document.createElement("div");
    actions.className = "action-row";
    proj.links.forEach((l) => {
      actions.appendChild(createLinkBtn(l.label, l.url, Boolean(l.primary)));
    });

    body.append(ul, tagRow, actions);
    article.append(visualDiv, body);
    projectsGrid.appendChild(article);
  });

  // --- CLEAN SKILLS ---
  const skillsGrid = document.getElementById("skills-grid");
  skills.forEach((group) => {
    const row = document.createElement("div");
    row.className = "skill-group";

    const h3 = document.createElement("h3");
    h3.textContent = group.group;

    const tagsDiv = document.createElement("div");
    tagsDiv.className = "skill-tags";
    (group.tags || []).forEach((t) => {
      const span = document.createElement("span");
      span.className = "skill-chip";
      span.textContent = t;
      tagsDiv.appendChild(span);
    });

    row.append(h3, tagsDiv);
    skillsGrid.appendChild(row);
  });

  // --- CONTACT ---
  const contactCards = document.getElementById("contact-cards");

  if (profile.email) {
    const item = document.createElement("div");
    item.className = "contact-item";
    item.innerHTML = `<div><span class="contact-item-label">E-mail</span><span class="contact-item-value"></span></div><div class="contact-item-actions"></div>`;
    item.querySelector(".contact-item-value").textContent = profile.email;

    const actions = item.querySelector(".contact-item-actions");
    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "contact-pill-btn";
    copyBtn.textContent = "Copiar";
    copyBtn.addEventListener("click", () => copyToClipboard(profile.email, copyBtn, "Copiar"));

    const mailLink = document.createElement("a");
    mailLink.className = "contact-pill-btn";
    mailLink.href = `mailto:${profile.email}`;
    mailLink.textContent = "Enviar";

    actions.append(copyBtn, mailLink);
    contactCards.appendChild(item);
  }

  if (profile.linkedinUrl) {
    const item = document.createElement("a");
    item.className = "contact-item";
    item.href = profile.linkedinUrl;
    item.target = "_blank";
    item.rel = "noopener noreferrer";
    item.innerHTML = `<div><span class="contact-item-label">LinkedIn</span><span class="contact-item-value">Ícaro Reis</span></div><span class="contact-pill-btn">Abrir →</span>`;
    contactCards.appendChild(item);
  }

  if (profile.githubUrl) {
    const item = document.createElement("a");
    item.className = "contact-item";
    item.href = profile.githubUrl;
    item.target = "_blank";
    item.rel = "noopener noreferrer";
    item.innerHTML = `<div><span class="contact-item-label">GitHub</span><span class="contact-item-value">github.com/${profile.githubUsername}</span></div><span class="contact-pill-btn">Abrir →</span>`;
    contactCards.appendChild(item);
  }
})();
