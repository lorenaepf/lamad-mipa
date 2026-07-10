# LAMAD — MIPA Digital

Site do Museu Itinerante de Paleontologia e Arqueologia com visualização 3D e Realidade Aumentada.

## Estrutura

```
lamad-mipa/
├── index.html          ← Home
├── acervo.html         ← Acervo (grid de artefatos)
├── artefato.html       ← Detalhe do artefato (model-viewer + AR)
├── sobre.html          ← Sobre nós
├── vercel.json         ← Configuração de deploy
└── assets/
    ├── models/         ← Coloque os .glb aqui
    │   ├── Eremotherium.glb
    │   └── Big_catnew.glb
    ├── images/         ← Imagens estáticas (hero, etc.)
    └── css/
        ├── style.css       ← Design system completo
        └── components.js   ← Header, menu, footer (reutilizáveis)
```

## Como adicionar um novo artefato

1. Coloque o arquivo `.glb` em `assets/models/`
2. Adicione um card em `acervo.html` seguindo o padrão dos existentes
3. Adicione o objeto no array `ARTIFACTS` dentro de `artefato.html`:

```javascript
{
  id: 'meu-artefato',          // identificador único (sem espaços)
  name: 'Nome do Artefato',
  model: 'assets/models/meu-artefato.glb',
  material: 'Material',
  period: '~ X anos a.C.',
  origin: 'Origem',
  type: 'Paleontologia ou Arqueologia',
  description: 'Descrição completa do artefato.',
},
```

## Deploy na Vercel

### Primeira vez

1. Instale o Vercel CLI:
```bash
npm install -g vercel
```

2. Na pasta do projeto:
```bash
vercel
```

3. Siga as instruções (login, nome do projeto). Pronto!

### Atualizações futuras

```bash
vercel --prod
```

### Ou via GitHub (recomendado)

1. Crie um repositório no GitHub e suba o projeto:
```bash
git init
git add .
git commit -m "primeiro deploy"
git remote add origin https://github.com/SEU_USUARIO/lamad-mipa.git
git push -u origin main
```

2. No site da Vercel, conecte o repositório → deploy automático a cada push!

## Tecnologias

- HTML5 + CSS3 + JavaScript puro
- [`<model-viewer>`](https://modelviewer.dev/) para 3D e AR
- Deploy: [Vercel](https://vercel.com)

## Observações

- AR funciona em **Android** (Chrome) via WebXR/Scene Viewer
- AR funciona em **iOS** (Safari) via Quick Look (`.usdz` opcional)
- Os modelos `.glb` são carregados de forma lazy para não afetar performance
