# Portfólio Unity — Healzy1

Site estático (HTML/CSS/JS puro, sem build) pronto para publicação no **GitHub Pages**, destacando projetos em **Unity (2022 LTS & Unity 6)**, **C#**, **URP/HLSL** e **aplicações interativas**.

## Publicar no GitHub Pages (1 minuto)
1. Crie um repositório público no GitHub (ex.: `portfolio-unity`).
2. Envie esta pasta para o repositório:
   ```powershell
   git remote add origin https://github.com/Healzy1/portfolio-unity.git
   git push -u origin main
   ```
3. No GitHub: **Settings → Pages → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
4. Seu link ficará ativo em: `https://healzy1.github.io/portfolio-unity/`

## Como adicionar novos projetos depois
Abra `projects.js` e adicione um novo objeto ao array `projects`:
```js
{
  id: "meu-novo-projeto",
  category: "Unity 6 · 3D",
  title: "Nome do Projeto",
  engine: "Unity 6 · C#",
  summary: "Resumo curto do projeto.",
  visual: {
    type: "image",
    src: "assets/images/meu-projeto/capa.png",
    alt: "Captura do projeto",
  },
  highlights: [
    "Destaque técnico 1",
    "Destaque técnico 2",
  ],
  tags: ["Unity", "C#", "UI"],
  links: [
    { label: "Ver Repositório", url: "https://github.com/Healzy1/...", primary: true },
  ],
}
```
Para atualizar seu **LinkedIn** e **e-mail**, basta preencher `linkedinUrl` e `email` no topo de `projects.js`.
