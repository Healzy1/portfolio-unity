# Portfólio Unity & C# — Ícaro Reis (@Healzy1)

Site estático de portfólio bilíngue (**Português / English**) publicado via **GitHub Pages**, reunindo projetos em **Unity (2022 LTS e Unity 6)**, **C#** e **aplicações interativas 2D/3D**.

- **Acesso ao vivo:** https://healzy1.github.io/portfolio-unity/
- **Versão em Português:** https://healzy1.github.io/portfolio-unity/?lang=pt
- **English version:** https://healzy1.github.io/portfolio-unity/?lang=en

---

## Projetos Apresentados / Featured Projects

1. **[Unity 6 FPS Parkour & Grappling](https://github.com/Healzy1/unity-fps-parkour-grappling)** — Unity 6 · URP · C# · 7 technical guides
2. **[AuraWare — Endless Runner 2D (PC & Mobile)](https://github.com/Healzy1/auraware-endless-runner-unity)** — Unity 6 · C# · Object Pooling · C# Events
3. **[Visual Accessibility Prototype — Bachelor's Thesis](https://github.com/Healzy1/tcc-acessibilidade-daltonismo-unity)** — Unity 2022.3 LTS · URP · C# · HLSL

---

## Estrutura do Site / Site Architecture

Implementação estática sem frameworks ou etapa de build:
- `index.html` — estrutura semântica, acessível e preparada para alternância de idioma em runtime
- `styles.css` — layout responsivo (desktop/mobile), seletor de idioma e galeria com lightbox
- `projects.js` — dados compartilhados independentes de idioma (URLs, imagens e trechos originais de código)
- `i18n.js` — traduções centralizadas em `pt-BR` e `en`
- `app.js` — detecção de idioma (`?lang=` > `localStorage` > `navigator.language` > fallback `en`), renderização dinâmica e controles interativos

---

## Contato / Contact

- **LinkedIn:** [Ícaro Reis](https://www.linkedin.com/in/%C3%ADcaro-reis-1b8311269/)
- **GitHub:** [github.com/Healzy1](https://github.com/Healzy1)
- **E-mail:** icaroreis2004@gmail.com
