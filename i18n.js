/**
 * ============================================================================
 * CENTRALIZED PORTFOLIO TRANSLATIONS (PT-BR & EN) — ÍCARO REIS (@Healzy1)
 * ============================================================================
 */

window.PORTFOLIO_I18N = {
  "pt-BR": {
    htmlLang: "pt-BR",
    urlCode: "pt",
    meta: {
      title: "Ícaro Reis — Desenvolvedor Unity · C#",
      description:
        "Portfólio de Ícaro Reis (@Healzy1) — Graduando em Sistemas de Informação e Desenvolvedor Unity (C#, jogos e aplicações interativas 2D/3D).",
    },
    skipLink: "Pular para os projetos",
    nav: {
      ariaLabel: "Navegação principal",
      about: "Sobre",
      projects: "Projetos",
      tcc: "TCC",
      tools: "Ferramentas",
      contact: "Contato",
    },
    langSwitcher: {
      ariaLabel: "Selecionar idioma",
      ptLabel: "PT",
      ptTitle: "Português (Brasil)",
      enLabel: "EN",
      enTitle: "English",
    },
    hero: {
      metaLine: "Graduando em Sistemas de Informação · Remoto",
      role: "Desenvolvedor Unity · C# e Aplicações Interativas",
      tagline:
        "Desenvolvimento de jogos e aplicações interativas 2D/3D em Unity (2022 LTS e Unity 6) com C#, foco em organização de código, interfaces claras e documentação prática.",
      viewProjects: "Ver projetos",
      github: "GitHub",
      linkedin: "LinkedIn",
      copyEmailTitle: "Clique para copiar o e-mail",
      emailCopied: "E-mail copiado ✓",
      indexLabel: "Projetos em destaque",
      quickIndex: [
        {
          target: "#unity-fps-parkour-grappling",
          tag: "01 · Unity 6 · 3D",
          title: "Unity 6 FPS Parkour & Grappling",
          subtitle: "Movimentação FPS, Grappling Hook e Swinging",
        },
        {
          target: "#auraware-endless-runner-unity",
          tag: "02 · Unity 6 · 2D",
          title: "AuraWare — Endless Runner 2D",
          subtitle: "Object Pooling, eventos C# e PC/Mobile",
        },
        {
          target: "#tcc",
          tag: "03 · TCC · URP & HLSL",
          title: "Protótipo de Acessibilidade Visual",
          subtitle: "4 condições de acessibilidade e shader CVD",
        },
      ],
    },
    about: {
      eyebrow: "Sobre",
      heading: "Quem sou e como trabalho",
      paragraphs: [
        "Sou graduando em Sistemas de Informação e venho direcionando meus estudos e projetos práticos para programação em C# na Unity — construindo mecânicas de gameplay, interfaces em uGUI/TextMeshPro, integração de áudio/animações e sistemas interativos.",
        "Gosto de manter projetos organizados, versionados com clareza e bem documentados. Além dos dois projetos práticos de gameplay em Unity 6 (um MVP 2D entregue em uma semana para a disciplina de Empreendedorismo e um protótipo 3D de parkour com 7 roteiros práticos para um curso de extensão na UNEMAT), desenvolvi meu protótipo de TCC voltado para acessibilidade visual.",
      ],
    },
    projectsSection: {
      eyebrow: "Projetos de Gameplay",
      heading: "Projetos práticos em Unity 6 & C#",
      subtitle:
        "Mecânicas 3D e 2D desenvolvidas em contexto acadêmico e de extensão, com papel técnico, decisões de implementação e créditos claramente documentados.",
      roleLabel: "Papel & Créditos",
      challengeLabel: "Desafio Técnico Resolvido",
      expandHint: "Clique para ampliar",
      items: {
        "unity-fps-parkour-grappling": {
          category: "Extensão UNEMAT · 3D",
          title: "Unity 6 FPS Parkour & Grappling",
          engine: "Unity 6 · URP · C#",
          summary:
            "Protótipo 3D em primeira pessoa com movimentação FPS, FOV dinâmico, Grappling Hook, Swinging, checkpoints, menus e controle de áudio — criado como base prática para um curso de extensão de Unity na UNEMAT.",
          roleNote:
            "Meu papel: programação C#, mecânicas 3D, UI/áudio, cenas e 7 roteiros técnicos. Co-ministrado com Guilherme Henrique A.X.O (@minatsu_ka, arte 3D autoral + assets gratuitos) e música por @mybladeistrue.",
          challenge:
            "Coordenar CharacterController, impulso parabólico do Grappling Hook e física de Swinging sem conflito entre estados — garantindo cancelamento limpo das cordas e desligando/religando o CharacterController no teleporte do respawn (LevelManager).",
          imageAlt:
            "Gameplay em Full HD do protótipo Unity 6 FPS Parkour mostrando o Grappling Hook em ação",
          imageCaption:
            "Unity 6 FPS Parkour & Grappling — Grappling Hook e movimentação em primeira pessoa.",
          highlights: [
            "Grappling Hook com Raycast + SphereCast de assistência e mudança de cor da mira; Swinging com controle aéreo e ajuste de cabo.",
            "Fluxo completo: MainMenu, pausa (ESC), AudioManager com fade de ambiência, VolumeSettings, checkpoints e tela de vitória.",
            "7 guias técnicos passo a passo em Markdown (Assets/Docs) estruturados para as aulas ao vivo.",
          ],
          tags: ["Unity 6", "C#", "CharacterController", "UI & Áudio", "Documentação"],
          linkLabels: {
            repo: "Repositório",
            docs: "7 Guias Técnicos",
          },
        },
        "auraware-endless-runner-unity": {
          category: "Disciplina de Empreendedorismo · 2D",
          title: "AuraWare — Endless Runner 2D (PC & Mobile)",
          engine: "Unity 6 · C# · 2D",
          summary:
            "MVP de jogo arcade 2D entregue em 1 semana para uma disciplina de Empreendedorismo, escolhendo escopo enxuto de endless runner para validar um produto jogável em PC e Mobile dentro do prazo.",
          roleNote:
            "Meu papel: exclusivamente programação C# e integração na Unity. Arte 2D por Guilherme Henrique A.X.O (@minatsu_ka) e música por @mybladeistrue.",
          challenge:
            "Reduzir alocações em runtime no mobile dentro do prazo de 1 semana — resolvido com Object Pooling tanto para obstáculos (GameManager) quanto para o Ghost Trail do slide, além de comunicação via eventos C# e inputs separados por plataforma (#if).",
          imageAlt:
            "Gameplay em Full HD do jogo AuraWare mostrando salto sobre obelisco e o serafim ao fundo",
          imageCaption:
            "AuraWare — Endless Runner 2D com salto sobre obelisco e serafim reativo ao fundo.",
          highlights: [
            "Object Pooling para obstáculos e efeitos de Ghost Trail visando reduzir alocações em runtime, junto de progressão contínua de velocidade e frequência de spawn.",
            "Inputs dedicados para teclado (PC) e toque dividido por metade da tela (Android/iOS) no mesmo código.",
            "Rastreamento ocular do serafim via evento C# (OnPlayerStateChanged), parallax, menu de pausa, áudio, High Score e Revive.",
          ],
          tags: ["Unity 6", "C#", "Object Pooling", "Eventos C#", "PC & Mobile"],
          linkLabels: {
            repo: "Repositório",
          },
        },
      },
    },
    tccSection: {
      badge: "TCC · Protótipo Interativo 3D",
      title: "Protótipo de Acessibilidade para Daltonismo em Unity",
      subtitle:
        "Aplicação 3D criada para comparar 4 abordagens de acessibilidade visual (Base, Redundância, HUD Customizado e Filtros de daltonismo) sob o mesmo layout experimental.",
      specs: ["Unity 2022.3 LTS", "URP", "C#", "HLSL", "uGUI / TMP", "17 scripts"],
      roleLabel: "Escopo & Papel",
      roleNote:
        "Desenvolvimento integral (programação C#, shader na URP, UI e montagem da cena). Visual intencionalmente em graybox com formas geométricas para isolar variáveis de cor, forma e contraste.",
      challengeLabel: "Desafio Técnico Resolvido",
      challenge:
        "Alternar em tempo real entre as 4 condições sem recarregar a cena — instanciando o material do filtro URP em runtime (com limpeza em OnDestroy para não alterar assets do projeto) e capturando/restaurando automaticamente o estado original do HUD ao entrar e sair do modo customizado.",
      pillsAriaLabel: "Capturas do protótipo",
      stageBtnAriaLabel: "Ampliar captura em tela cheia",
      zoomHint: "Clique para ampliar",
      prevAriaLabel: "Captura anterior",
      nextAriaLabel: "Próxima captura",
      thumbsAriaLabel: "Miniaturas das capturas",
      implementedHeading: "O que foi implementado",
      highlights: [
        "Troca imediata entre Base, Redundância (símbolos ● ▲ ■), HUD Customizado (escala, cores e opacidade) e Filtros de daltonismo via ConditionManager.",
        "Filtro full-screen na URP (FilterAssist.shader, baseado em Melillo et al., 2017) com modos Protanopia, Deuteranopia e Tritanopia e controle contínuo de intensidade.",
        "Dois trials interativos com portas, botões animados, ativação condicional de plataformas, checkpoints e respawn.",
      ],
      repoBtn: "Ver repositório no GitHub",
      shaderBtn: "Ver FilterAssist.shader",
      codeHeading: "Trechos do código",
      copyBtn: "Copiar",
      copiedBtn: "Copiado ✓",
      views: {
        "trial-a": {
          label: "Trial A · Redundância",
          tag: "Portas + Símbolos ● ▲ ■",
          caption:
            "Modo Redundância no Trial A: formas geométricas de alto contraste nas portas e na instrução para não depender apenas de cor.",
        },
        "trial-b": {
          label: "Trial B · Plataformas",
          tag: "Modo Base",
          caption:
            "Trial B em modo Base: botões ativam o caminho seguro correspondente; quedas disparam respawn no checkpoint preservando a condição ativa.",
        },
        "accessibility-menu": {
          label: "Painel de Acessibilidade",
          tag: "uGUI · Runtime (ESC)",
          caption:
            "Painel aberto via ESC permitindo trocar condição, tipo/intensidade do filtro, escala do HUD, cores e opacidade em tempo real.",
        },
      },
      codeLanguages: {
        condition: "C# · Troca de condição em runtime",
        filter: "C# · Material instanciado em runtime",
        shader: "HLSL · Correção CVD na URP (Melillo et al., 2017)",
      },
    },
    skillsSection: {
      eyebrow: "Stack & Ferramentas",
      heading: "Tecnologias que utilizo no dia a dia",
      groups: [
        {
          group: "Engine & Programação",
          tags: [
            "Unity 2022 LTS",
            "Unity 6",
            "C#",
            "POO & Eventos (Action)",
            "Object Pooling",
            "Coroutines",
            "2D & 3D",
          ],
        },
        {
          group: "Interfaces & Experiência",
          tags: [
            "uGUI",
            "TextMeshPro",
            "Menus & HUD Dinâmico",
            "Acessibilidade Visual",
            "Animator",
            "Integração de Áudio",
            "Input PC & Mobile",
          ],
        },
        {
          group: "Pipeline & Organização",
          tags: [
            "URP",
            "Git & GitHub",
            "Organização de Cenas & Prefabs",
            "Documentação Técnica",
            "Testes de Cenário",
          ],
        },
      ],
    },
    contactSection: {
      eyebrow: "Contato",
      heading: "Fale comigo",
      note: "Aberto a oportunidades como Desenvolvedor Unity Júnior (C# e aplicações interativas).",
      emailLabel: "E-mail",
      copy: "Copiar",
      copied: "Copiado ✓",
      send: "Enviar",
      open: "Abrir →",
      hosted: "Publicado via GitHub Pages",
    },
    lightbox: {
      dialogAriaLabel: "Visualização ampliada",
      closeAriaLabel: "Fechar visualização",
    },
  },

  en: {
    htmlLang: "en",
    urlCode: "en",
    meta: {
      title: "Ícaro Reis — Unity Gameplay Programmer · C#",
      description:
        "Portfolio of Ícaro Reis (@Healzy1) — Information Systems undergraduate and Junior Unity Gameplay Programmer (C#, 2D & 3D games and interactive applications).",
    },
    skipLink: "Skip to projects",
    nav: {
      ariaLabel: "Main navigation",
      about: "About",
      projects: "Projects",
      tcc: "Thesis",
      tools: "Tools",
      contact: "Contact",
    },
    langSwitcher: {
      ariaLabel: "Select language",
      ptLabel: "PT",
      ptTitle: "Português (Brasil)",
      enLabel: "EN",
      enTitle: "English",
    },
    hero: {
      metaLine: "B.S. Information Systems Student · Remote",
      role: "Junior Unity Gameplay Programmer · C# · 2D & 3D",
      tagline:
        "Building 2D and 3D games and interactive applications in Unity (2022 LTS & Unity 6) with C#, focusing on clean code architecture, responsive interfaces, and practical documentation.",
      viewProjects: "View projects",
      github: "GitHub",
      linkedin: "LinkedIn",
      copyEmailTitle: "Click to copy email address",
      emailCopied: "Email copied ✓",
      indexLabel: "Featured projects",
      quickIndex: [
        {
          target: "#unity-fps-parkour-grappling",
          tag: "01 · Unity 6 · 3D",
          title: "Unity 6 FPS Parkour & Grappling",
          subtitle: "FPS movement, Grappling Hook & Swinging physics",
        },
        {
          target: "#auraware-endless-runner-unity",
          tag: "02 · Unity 6 · 2D",
          title: "AuraWare — Endless Runner 2D",
          subtitle: "Object pooling, C# events & PC/Mobile input",
        },
        {
          target: "#tcc",
          tag: "03 · Thesis · URP & HLSL",
          title: "Visual Accessibility Prototype",
          subtitle: "4 accessibility conditions & URP CVD shader",
        },
      ],
    },
    about: {
      eyebrow: "About",
      heading: "Background and how I work",
      paragraphs: [
        "I am an Information Systems undergraduate focusing my studies and practical projects on C# gameplay programming in Unity — building movement and interaction mechanics, uGUI/TextMeshPro interfaces, audio and animation integration, and interactive systems.",
        "I prioritize clean project structure, clear Git version control, and practical documentation. Alongside two Unity 6 gameplay prototypes (a 2D endless runner MVP built in one week for an Entrepreneurship course and a 3D FPS parkour prototype with 7 technical guides for a Unity extension workshop at UNEMAT), I developed my Bachelor's thesis prototype focused on visual accessibility.",
      ],
    },
    projectsSection: {
      eyebrow: "Gameplay Projects",
      heading: "Hands-on Unity 6 & C# projects",
      subtitle:
        "3D and 2D gameplay prototypes built in academic and workshop contexts, with engineering responsibilities, implementation trade-offs, and team credits clearly documented.",
      roleLabel: "Role & Credits",
      challengeLabel: "Technical Challenge Solved",
      expandHint: "Click to expand",
      items: {
        "unity-fps-parkour-grappling": {
          category: "UNEMAT Extension Course · 3D",
          title: "Unity 6 FPS Parkour & Grappling",
          engine: "Unity 6 · URP · C#",
          summary:
            "First-person 3D prototype featuring FPS locomotion, dynamic FOV, Grappling Hook, Swinging physics, checkpoints, menus, and audio controls — built as the practical codebase for a Unity extension workshop at UNEMAT.",
          roleNote:
            "My role: C# programming, 3D gameplay mechanics, UI/audio, scene setup, and 7 technical guides. Co-taught with Guilherme Henrique A.X.O (@minatsu_ka, original 3D art + free assets) and music by @mybladeistrue.",
          challenge:
            "Coordinating CharacterController movement, parabolic Grappling Hook launches, and Swinging physics without state conflicts — ensuring clean rope cancellation and toggling CharacterController during checkpoint respawn teleportation (LevelManager).",
          imageAlt:
            "Full HD gameplay screenshot of Unity 6 FPS Parkour showing the Grappling Hook mechanic in action",
          imageCaption:
            "Unity 6 FPS Parkour & Grappling — Grappling Hook launch and first-person traversal.",
          highlights: [
            "Grappling Hook using Raycast + SphereCast aim assist with reticle feedback; Swinging with air steering and rope-length control.",
            "Complete game loop: MainMenu, pause menu (ESC), AudioManager with ambient fade transitions, VolumeSettings, checkpoints, and victory screen.",
            "7 step-by-step technical guides in Markdown (Assets/Docs) written for live hands-on workshops.",
          ],
          tags: ["Unity 6", "C#", "CharacterController", "UI & Audio", "Documentation"],
          linkLabels: {
            repo: "Repository",
            docs: "7 Technical Guides",
          },
        },
        "auraware-endless-runner-unity": {
          category: "Entrepreneurship Course MVP · 2D",
          title: "AuraWare — Endless Runner 2D (PC & Mobile)",
          engine: "Unity 6 · C# · 2D",
          summary:
            "2D arcade endless runner MVP delivered in 1 week for a university Entrepreneurship course, scoped deliberately to ship a playable cross-platform PC and Mobile prototype within the deadline.",
          roleNote:
            "My role: C# programming and Unity integration only. 2D art by Guilherme Henrique A.X.O (@minatsu_ka) and music by @mybladeistrue.",
          challenge:
            "Reducing runtime allocations on mobile within a 1-week deadline — addressed with object pooling for both obstacles (GameManager) and slide Ghost Trail effects, paired with C# event communication and platform-specific input handling (#if).",
          imageAlt:
            "Full HD gameplay screenshot of AuraWare showing the player jumping over an obelisk with the seraphim in the background",
          imageCaption:
            "AuraWare — 2D endless runner showing obstacle jump and reactive seraphim background.",
          highlights: [
            "Object pooling for obstacles and Ghost Trail effects to reduce runtime allocations, alongside progressive speed and spawn-rate scaling.",
            "Cross-platform controls supporting keyboard (PC) and split-screen touch input (Android/iOS) in the same codebase.",
            "Event-driven seraphim eye tracking (OnPlayerStateChanged), parallax background, pause menu, audio controls, High Score persistence, and Revive flow.",
          ],
          tags: ["Unity 6", "C#", "Object Pooling", "C# Events", "PC & Mobile"],
          linkLabels: {
            repo: "Repository",
          },
        },
      },
    },
    tccSection: {
      badge: "Bachelor's Thesis · Interactive 3D Prototype",
      title: "Visual Accessibility Prototype — Bachelor's Thesis",
      subtitle:
        "3D Unity application built to compare 4 visual accessibility approaches (Baseline, Visual Redundancy, Custom HUD, and Color-Vision Deficiency Filters) under the same experimental layout.",
      specs: ["Unity 2022.3 LTS", "URP", "C#", "HLSL", "uGUI / TMP", "17 scripts"],
      roleLabel: "Scope & Role",
      roleNote:
        "Solo development (C# programming, URP shader, UI, and scene assembly). Intentionally grayboxed with geometric shapes to isolate color, shape, and contrast variables.",
      challengeLabel: "Technical Challenge Solved",
      challenge:
        "Switching across all 4 accessibility conditions in real time without reloading the scene — instantiating the URP filter material at runtime (with OnDestroy cleanup so project assets remain untouched) and automatically capturing/restoring default HUD values when toggling Custom HUD mode.",
      pillsAriaLabel: "Prototype screenshots",
      stageBtnAriaLabel: "Expand screenshot fullscreen",
      zoomHint: "Click to expand",
      prevAriaLabel: "Previous screenshot",
      nextAriaLabel: "Next screenshot",
      thumbsAriaLabel: "Screenshot thumbnails",
      implementedHeading: "What was implemented",
      highlights: [
        "Instant runtime switching between Baseline, Redundancy (● ▲ ■ symbols), Custom HUD (scale, colors, and opacity), and CVD Filters via ConditionManager.",
        "Full-screen URP post-processing shader (FilterAssist.shader, based on Melillo et al., 2017) supporting Protanopia, Deuteranopia, and Tritanopia modes with continuous intensity control.",
        "Two interactive trials featuring doors, animated buttons, conditional platform activation, checkpoints, and respawn handling.",
      ],
      repoBtn: "View repository on GitHub",
      shaderBtn: "View FilterAssist.shader",
      codeHeading: "Code snippets",
      copyBtn: "Copy",
      copiedBtn: "Copied ✓",
      views: {
        "trial-a": {
          label: "Trial A · Redundancy",
          tag: "Doors + Symbols ● ▲ ■",
          caption:
            "Redundancy mode in Trial A: high-contrast geometric symbols on doors and prompt text so identification does not rely on color alone.",
        },
        "trial-b": {
          label: "Trial B · Platforms",
          tag: "Baseline Mode",
          caption:
            "Trial B in Baseline mode: buttons activate the corresponding safe path; falls trigger checkpoint respawn while preserving the active accessibility condition.",
        },
        "accessibility-menu": {
          label: "Accessibility Panel",
          tag: "uGUI · Runtime (ESC)",
          caption:
            "In-game panel opened via ESC allowing real-time switching of condition, filter type/intensity, HUD scale, colors, and opacity.",
        },
      },
      codeLanguages: {
        condition: "C# · Runtime condition switching",
        filter: "C# · Runtime material instantiation",
        shader: "HLSL · URP CVD correction (Melillo et al., 2017)",
      },
    },
    skillsSection: {
      eyebrow: "Stack & Tools",
      heading: "Technologies I work with",
      groups: [
        {
          group: "Engine & Programming",
          tags: [
            "Unity 2022 LTS",
            "Unity 6",
            "C#",
            "OOP & C# Events (Action)",
            "Object Pooling",
            "Coroutines",
            "2D & 3D",
          ],
        },
        {
          group: "UI & Experience",
          tags: [
            "uGUI",
            "TextMeshPro",
            "Menus & Dynamic HUD",
            "Visual Accessibility",
            "Animator",
            "Audio Integration",
            "PC & Mobile Input",
          ],
        },
        {
          group: "Pipeline & Workflow",
          tags: [
            "URP",
            "Git & GitHub",
            "Scene & Prefab Organization",
            "Technical Documentation",
            "Scenario Testing",
          ],
        },
      ],
    },
    contactSection: {
      eyebrow: "Contact",
      heading: "Get in touch",
      note: "Open to Junior Unity / Gameplay Programmer opportunities (C#, 2D & 3D interactive applications, remote).",
      emailLabel: "Email",
      copy: "Copy",
      copied: "Copied ✓",
      send: "Send",
      open: "Open →",
      hosted: "Hosted on GitHub Pages",
    },
    lightbox: {
      dialogAriaLabel: "Expanded image view",
      closeAriaLabel: "Close image view",
    },
  },
};
