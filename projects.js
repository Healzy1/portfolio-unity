/**
 * ============================================================================
 * SHARED PORTFOLIO DATA (URLS, ASSETS & CODE SNIPPETS) — ÍCARO REIS (@Healzy1)
 * ============================================================================
 * Localized public copy lives in i18n.js (pt-BR and en).
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Ícaro Reis",
    handle: "@Healzy1",
    githubUsername: "Healzy1",
    githubUrl: "https://github.com/Healzy1",
    linkedinUrl: "https://www.linkedin.com/in/%C3%ADcaro-reis-1b8311269/",
    email: "icaroreis2004@gmail.com",
  },

  projects: [
    {
      id: "unity-fps-parkour-grappling",
      visual: {
        type: "image",
        src: "assets/images/fps_parkour/grappling.png",
      },
      links: [
        {
          key: "repo",
          url: "https://github.com/Healzy1/unity-fps-parkour-grappling",
          primary: true,
        },
        {
          key: "docs",
          url: "https://github.com/Healzy1/unity-fps-parkour-grappling/tree/main/Assets/Docs",
          primary: false,
        },
      ],
    },
    {
      id: "auraware-endless-runner-unity",
      visual: {
        type: "image",
        src: "assets/images/auraware/gameplay_jump.png",
      },
      links: [
        {
          key: "repo",
          url: "https://github.com/Healzy1/auraware-endless-runner-unity",
          primary: true,
        },
      ],
    },
  ],

  featuredTcc: {
    repoUrl: "https://github.com/Healzy1/tcc-acessibilidade-daltonismo-unity",
    shaderUrl:
      "https://github.com/Healzy1/tcc-acessibilidade-daltonismo-unity/blob/main/Assets/AccessibilityPrototype/Shaders/Filter/FilterAssist.shader",
    views: [
      {
        id: "trial-a",
        image: "assets/images/tcc/trial_a.png",
      },
      {
        id: "trial-b",
        image: "assets/images/tcc/trial_b.png",
      },
      {
        id: "accessibility-menu",
        image: "assets/images/tcc/accessibility_menu.png",
      },
    ],
    codeSnippets: [
      {
        id: "condition",
        label: "ConditionManager.cs",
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
};
