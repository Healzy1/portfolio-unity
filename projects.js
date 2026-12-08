/**
 * ============================================================================
 * DADOS DO PORTFÓLIO — ÍCARO REIS (@Healzy1)
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Ícaro Reis",
    handle: "@Healzy1",
    role: "Desenvolvedor Unity · C# e Aplicações Interativas",
    metaLine: "Graduando em Sistemas de Informação (fase de TCC) · Remoto",
    tagline:
      "Desenvolvimento de jogos e aplicações interativas 2D/3D em Unity (2022 LTS e Unity 6) com C#, foco em organização de código, interfaces claras e documentação prática.",
    githubUsername: "Healzy1",
    githubUrl: "https://github.com/Healzy1",
    linkedinUrl: "https://www.linkedin.com/in/%C3%ADcaro-reis-1b8311269/",
    email: "icaroreis2004@gmail.com",
    bioParagraphs: [
      "Sou graduando em Sistemas de Informação (em fase de TCC) e venho direcionando meus estudos e projetos práticos para programação em C# na Unity — construindo mecânicas de gameplay, interfaces em uGUI/TextMeshPro, integração de áudio/animações e sistemas interativos.",
      "Gosto de manter projetos organizados, versionados com clareza e bem documentados. Além do meu protótipo de TCC voltado para acessibilidade visual, desenvolvi um MVP 2D em uma semana para uma disciplina de Empreendedorismo e co-ministrei um curso de extensão de Unity na UNEMAT com 7 roteiros práticos.",
    ],
  },

  featuredTcc: {
    badge: "TCC · Protótipo Interativo 3D",
    title: "Protótipo de Acessibilidade para Daltonismo em Unity",
    subtitle:
      "Aplicação 3D criada para comparar 4 abordagens de acessibilidade visual (Base, Redundância, HUD Customizado e Filtros de daltonismo) sob o mesmo layout experimental.",
    specs: ["Unity 2022.3 LTS", "URP", "C#", "HLSL", "uGUI / TMP", "17 scripts"],
    roleNote:
      "Desenvolvimento integral (programação C#, shader na URP, UI e montagem da cena). Visual intencionalmente em graybox com formas geométricas para isolar variáveis de cor, forma e contraste.",
    challenge:
      "Alternar em tempo real entre as 4 condições sem recarregar a cena — instanciando o material do filtro URP em runtime (com limpeza em OnDestroy para não alterar assets do projeto) e capturando/restaurando automaticamente o estado original do HUD ao entrar e sair do modo customizado.",
    repoUrl: "https://github.com/Healzy1/tcc-acessibilidade-daltonismo-unity",
    shaderUrl:
      "https://github.com/Healzy1/tcc-acessibilidade-daltonismo-unity/blob/main/Assets/AccessibilityPrototype/Shaders/Filter/FilterAssist.shader",
    highlights: [
      "Troca imediata entre Base, Redundância (símbolos ● ▲ ■), HUD Customizado (escala, cores e opacidade) e Filtros de daltonismo via ConditionManager.",
      "Filtro full-screen na URP (FilterAssist.shader, baseado em Melillo et al., 2017) com modos Protanopia, Deuteranopia e Tritanopia e controle contínuo de intensidade.",
      "Dois trials interativos com portas, botões animados, ativação condicional de plataformas, checkpoints e respawn.",
    ],
    views: [
      {
        id: "trial-a",
        label: "Trial A · Redundância",
        tag: "Portas + Símbolos ● ▲ ■",
        image: "assets/images/tcc/trial_a.png",
        caption:
          "Modo Redundância no Trial A: formas geométricas de alto contraste nas portas e na instrução para não depender apenas de cor.",
      },
      {
        id: "trial-b",
        label: "Trial B · Plataformas",
        tag: "Modo Base",
        image: "assets/images/tcc/trial_b.png",
        caption:
          "Trial B em modo Base: botões ativam o caminho seguro correspondente; quedas disparam respawn no checkpoint preservando a condição ativa.",
      },
      {
        id: "accessibility-menu",
        label: "Painel de Acessibilidade",
        tag: "uGUI · Runtime (ESC)",
        image: "assets/images/tcc/accessibility_menu.png",
        caption:
          "Painel aberto via ESC permitindo trocar condição, tipo/intensidade do filtro, escala do HUD, cores e opacidade em tempo real.",
      },
    ],
    codeSnippets: [
      {
        id: "condition",
        label: "ConditionManager.cs",
        language: "C# · Troca de condição em runtime",
        code: `public void ApplyCondition()
{
    foreach (ConditionVisibility obj in FindObjectsOfType<ConditionVisibility>(true))
        obj.UpdateVisibility(activeCondition);

    if (customHUDManager != null)
    {
        customHUDManager.CaptureDefaultsIfNeeded();
        if (activeCondition == AccessibilityCondition.Custom)
            customHUDManager.ApplyCustomHUD();
        else
            customHUDManager.RestoreDefaults();
    }

    filterManager?.ApplyFilter();
    FindObjectOfType<TrialAManager>(true)?.UpdateInstruction();
    FindObjectOfType<TrialBManager>(true)?.UpdateInstruction();
}`,
      },
      {
        id: "filter",
        label: "FilterManager.cs",
        language: "C# · Material instanciado em runtime",
        code: `private void EnsureRuntimeMaterialInstance()
{
    if (!Application.isPlaying || runtimeFilterMaterial == null || runtimeMaterialInstance != null)
        return;

    runtimeMaterialInstance = new Material(runtimeFilterMaterial)
    {
        name = runtimeFilterMaterial.name + " (Runtime)"
    };
}

private void OnDestroy()
{
    if (runtimeMaterialInstance != null)
        Destroy(runtimeMaterialInstance);
}`,
      },
      {
        id: "shader",
        label: "FilterAssist.shader",
        language: "HLSL · Correção CVD na URP (Melillo et al., 2017)",
        code: `float3 Daltonize(float3 colorLinear, int mode)
{
    float3 simulated = SimulateCVD(colorLinear, mode); // RGB -> LMS -> CVD -> RGB
    float3 error     = simulated - colorLinear;
    float3 shift     = ComputeShift(error, mode);      // Protan / Deutan / Tritan
    float3 corrected = saturate(simulated + shift);

    return lerp(colorLinear, corrected, saturate(_Intensity));
}`,
      },
    ],
  },

  projects: [
    {
      id: "unity-fps-parkour-grappling",
      category: "Extensão UNEMAT · 3D",
      title: "Unity 6 FPS Parkour & Grappling",
      engine: "Unity 6 · URP · C#",
      summary:
        "Protótipo 3D em primeira pessoa com movimentação FPS, FOV dinâmico, Grappling Hook, Swinging, checkpoints, menus e controle de áudio — criado como base prática para um curso de extensão de Unity na UNEMAT.",
      roleNote:
        "Meu papel: programação C#, mecânicas 3D, UI/áudio, cenas e 7 roteiros técnicos. Co-ministrado com Guilherme Henrique A.X.O (@minatsu_ka, arte 3D autoral + assets gratuitos) e música por @mybladeistrue.",
      challenge:
        "Coordenar CharacterController, impulso parabólico do Grappling Hook e física de Swinging sem conflito entre estados — garantindo cancelamento limpo das cordas e desligando/religando o CharacterController no teleporte do respawn (LevelManager).",
      visual: {
        type: "image",
        src: "assets/images/fps_parkour/grappling.png",
        alt: "Gameplay em Full HD do protótipo Unity 6 FPS Parkour mostrando o Grappling Hook em ação",
      },
      highlights: [
        "Grappling Hook com Raycast + SphereCast de assistência e mudança de cor da mira; Swinging com controle aéreo e ajuste de cabo.",
        "Fluxo completo: MainMenu, pausa (ESC), AudioManager com fade de ambiência, VolumeSettings, checkpoints e tela de vitória.",
        "7 guias técnicos passo a passo em Markdown (Assets/Docs) estruturados para as aulas ao vivo.",
      ],
      tags: ["Unity 6", "C#", "CharacterController", "UI & Áudio", "Documentação"],
      links: [
        {
          label: "Repositório",
          url: "https://github.com/Healzy1/unity-fps-parkour-grappling",
          primary: true,
        },
        {
          label: "7 Guias Técnicos",
          url: "https://github.com/Healzy1/unity-fps-parkour-grappling/tree/main/Assets/Docs",
          primary: false,
        },
      ],
    },
    {
      id: "auraware-endless-runner-unity",
      category: "Disciplina de Empreendedorismo · 2D",
      title: "AuraWare — Endless Runner 2D (PC & Mobile)",
      engine: "Unity 6 · C# · 2D",
      summary:
        "MVP de jogo arcade 2D entregue em 1 semana para uma disciplina de Empreendedorismo, escolhendo escopo enxuto de endless runner para validar um produto jogável em PC e Mobile dentro do prazo.",
      roleNote:
        "Meu papel: exclusivamente programação C# e integração na Unity. Arte 2D por Guilherme Henrique A.X.O (@minatsu_ka) e música por @mybladeistrue.",
      challenge:
        "Manter performance estável no mobile dentro do prazo de 1 semana — resolvido com Object Pooling tanto para obstáculos (GameManager) quanto para o Ghost Trail do slide, além de comunicação via eventos C# e inputs separados por plataforma (#if).",
      visual: {
        type: "image",
        src: "assets/images/auraware/gameplay_jump.png",
        alt: "Gameplay em Full HD do jogo AuraWare mostrando salto sobre obelisco e o serafim ao fundo",
      },
      highlights: [
        "Object Pooling e progressão contínua de velocidade/frequência de spawn sem Instantiate/Destroy durante a partida.",
        "Inputs dedicados para teclado (PC) e toque dividido por metade da tela (Android/iOS) no mesmo código.",
        "Rastreamento ocular do serafim via evento C# (OnPlayerStateChanged), parallax, menu de pausa, áudio, High Score e Revive.",
      ],
      tags: ["Unity 6", "C#", "Object Pooling", "Eventos C#", "PC & Mobile"],
      links: [
        {
          label: "Repositório",
          url: "https://github.com/Healzy1/auraware-endless-runner-unity",
          primary: true,
        },
      ],
    },
  ],

  skills: [
    {
      group: "Engine & Programação",
      tags: ["Unity 2022 LTS", "Unity 6", "C#", "POO & Eventos (Action)", "Object Pooling", "Coroutines", "2D & 3D"],
    },
    {
      group: "Interfaces & Experiência",
      tags: ["uGUI", "TextMeshPro", "Menus & HUD Dinâmico", "Acessibilidade Visual", "Animator", "Integração de Áudio", "Input PC & Mobile"],
    },
    {
      group: "Pipeline & Organização",
      tags: ["URP", "Git & GitHub", "Organização de Cenas & Prefabs", "Documentação Técnica", "Testes de Cenário"],
    },
  ],
};
