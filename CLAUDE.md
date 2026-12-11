# CLAUDE.md — LAMAD / MIPA

Contexto persistente para o Claude Code trabalhar neste projeto. Leia antes de fazer alterações.

## O projeto

Site do **MIPA** (Museu Itinerante de Paleontologia e Arqueologia), projeto do **LAMAD**
(Laboratório de Modelagem e Análise de Dados), vinculado ao **LABBAT** (Laboratório de
Bioarqueologia Translacional), do **NPDM** (Núcleo de Pesquisa e Desenvolvimento de
Medicamentos) da **UFC**.

**Objetivo:** digitalizar o acervo físico do MIPA (artefatos arqueológicos e
paleontológicos que o museu leva a escolas/espaços públicos), permitindo visualização
3D e Realidade Aumentada direto no navegador, sem app.

**Desenvolvedora/designer:** Lorena Emanuele Pinheiro Ferreira — UX/UI designer formada
em engenharia de software, está aprendendo desenvolvimento na prática. **Por isso:**
código sempre claro, comentado, fácil de manter. Evite abstrações/complexidade
desnecessárias.

## Stack

- HTML + CSS + JavaScript puro — **site estático, sem framework**
- `<model-viewer>` v3.4.0 (Google) para 3D/AR com arquivos `.glb`
- Deploy: Vercel (`vercel.json`)
- Mobile-first, responsivo (768px tablet, 1024px desktop, 1280px wide)

## Estrutura

```
lamad-mipa/
├── index.html            ← Home
├── acervo.html           ← Grid de artefatos com busca
├── artefato.html         ← Detalhe do artefato (model-viewer + AR)
├── sobre.html            ← Sobre NPDM / LAMAD / MIPA + equipe
├── cartilha.html         ← Cartilha "Museu vai à escola" (leitor folheável + PDF)
├── vercel.json
└── assets/
    ├── models/            *.glb
    ├── images/            logos e imagens (logos reais já inseridas)
    ├── cartilha/          páginas da cartilha (paginas/*.webp) + PDF
    ├── vendor/            page-flip.browser.js (StPageFlip, MIT)
    └── css/
        ├── style.css      ← design system completo
        └── components.js  ← header, menu drawer, parceiros, footer
```

## Design system (style.css)

```css
--green-primary: #00A991
--green-active:  #007B6A
--gray-800: #27272A   /* texto principal */
--gray-400: #A1A1AA   /* texto secundário */
--gray-200: #E4E4E7   /* bordas */
--gray-50:  #FAFAFA   /* fundos suaves */
```
- Breakpoints: 768px (tablet), 1024px (desktop), 1280px (wide)
- Tipografia: Inter — 800 títulos, 700 destaques, 600 labels, 400 corpo
- Raios: `--radius-sm: 4px`, `--radius-lg: 16px`, `--radius-xl: 24px`

## Arquitetura — components.js

`assets/css/components.js` exporta funções injetadas via JS em todas as páginas:

- `renderHeader(activePage)` — logo + nav desktop + menu drawer mobile
- `renderPartners()` — seção de parceiros (logos reais, fallback placeholder cinza)
- `renderFooter()` — footer com logo, links e copyright
- `initMenu()` — lógica do drawer (open/close, overlay, Escape, foco)

Cada página chama no final do `<body>`:

```js
document.getElementById('header-root').innerHTML = renderHeader('pagina.html');
document.getElementById('partners-root').innerHTML = renderPartners(); // só Home e Sobre
document.getElementById('footer-root').innerHTML = renderFooter();
initMenu();
```

⚠️ **Não altere esse padrão de injeção via JS sem revisar as 5 páginas** (index, acervo,
artefato, sobre, cartilha) — todas dependem da mesma estrutura de `#header-root` / `#footer-root`.

## Como adicionar um novo artefato

1. Colocar o `.glb` em `assets/models/`
2. Adicionar o card correspondente em `acervo.html`
3. Adicionar um objeto no array `ARTIFACTS` em `artefato.html`

## Cartilha

`cartilha.html` mostra a cartilha "Museu vai à escola" (fonte: repo
OdimarFalcao/CartilhaNPDM) com efeito de virar página (StPageFlip, em
`assets/vendor/`). Cada página é uma imagem em `assets/cartilha/paginas/`.
Para atualizar: troque as imagens/PDF e, se o número de páginas mudar, ajuste a lista
de `.cartilha-pagina` no HTML. `#pagina-N` no link abre direto numa página.

## Botão de AR

O botão nativo do `<model-viewer>` é escondido via
`::part(default-ar-button) { display: none }`. Usamos um botão customizado via
`slot="ar-button"` dentro do `<model-viewer>`.

## Parceiros (ordem hierárquica, maior → menor)

| Sigla  | Nome completo                                      | Arquivo            |
|--------|-----------------------------------------------------|--------------------|
| UFC    | Universidade Federal do Ceará                       | logo-ufc.png       |
| NPDM   | Núcleo de Pesquisa e Desenvolvimento de Medicamentos| logo-npdm.webp     |
| LABBAT | Laboratório de Bioarqueologia Translacional         | logo-labbat.webp   |
| MIPA   | Museu Itinerante de Paleontologia e Arqueologia     | logo-mipa.svg      |

## Artefatos atuais

| ID            | Nome         | Arquivo              | Período              | Tipo          |
|---------------|--------------|-----------------------|-----------------------|---------------|
| eremotherium  | Eremotherium | Eremotherium.glb      | ~11.000 a.C.          | Paleontologia |
| smilodon      | Smilodon     | Big_catnew.glb        | ~10.000 a.C.          | Paleontologia |
| pampatherium  | Pampatherium | Pampatherium.glb      | ~10.000 a.C.          | Paleontologia |
| gastornis     | Gastornis    | Gastornis.glb         | ~55 milhões de anos  | Paleontologia |
| trilobita     | Trilobita    | Trilobita.glb         | ~400 milhões de anos | Paleontologia |
| cranio-lucy         | Crânio de Lucy         | CranioLucy.glb         | ~3,2 milhões de anos | Evolução humana |
| cranio-neandertal   | Crânio de Neandertal   | CranioNeandertal.glb   | ~70 a 50 mil anos    | Evolução humana |
| cranio-paranthropus | Crânio de Paranthropus | CranioParanthropus.glb | ~2 a 1,5 milhões     | Evolução humana |
| pedra-do-alexandre  | Pedra do Alexandre     | PedraDoAlexandre.glb   | ~9 mil anos          | Arqueologia     |
| peixe-araripe       | Peixe fóssil do Araripe| PeixeAraripe.glb       | ~110 milhões de anos | Paleontologia   |

Os 5 últimos são modelos de terceiros do Sketchfab (licença CC BY 4.0). Cada um tem um
campo `credit` no array `ARTIFACTS` (autor, link e licença), mostrado na página do
artefato — **obrigatório** para qualquer modelo que não seja do LAMAD. Antes de
adicionar, reduza o arquivo (alvo: até ~5 MB), por exemplo com `gltf-transform`
(simplify + texturas 2048px em JPEG + Draco).

## Equipe LAMAD

- **Odimar Sousa Falcão Filho** — LAMAD · NPDM
- **Lorena Emanuele Pinheiro Ferreira** — UX/UI Design · Modelagem 3D · LAMAD

## Observações importantes

- `eremotherium.png` (hero da Home) tem fundo preto — CSS usa `mix-blend-mode` ou
  posicionamento absoluto para encaixar no gradiente verde da hero.
- Logos dos parceiros já existem em `assets/images/`; o `onerror` no HTML é só
  fallback de segurança (placeholder cinza).
- Nem todo artefato precisa ter `.usdz`: o objeto em `ARTIFACTS` (artefato.html) pode
  omitir `iosSrc` que o código em `init()` já trata isso (só chama
  `setAttribute('ios-src', ...)` se `artifact.iosSrc` existir).
- `acervo.html` segue o mesmo padrão das demais páginas — grid de cards com busca por
  texto, 1 coluna mobile / 2 colunas tablet / 3 colunas desktop.
- `acervo.html` tem um banner fixo (`.ar-info-banner`, classe em `style.css`) entre a
  busca e o grid, avisando que nem todo dispositivo roda AR. Não é um card de artefato
  (não entra no array de busca/filtro nem tem link) — é só um aviso estático.
