# CFI — Centro de Fabrico Inteligente · Website do projeto

Website público da proposta IID-EM **CFI — Centro de Fabrico Inteligente** (Grupo 6, SEM 2026/2027, DEM — Universidade de Aveiro), feito para a componente **Ac4 — Webpage de projeto**.

- **Stack:** Vite + JavaScript (sem framework) e CSS próprio. É um site 100 % estático, sem backend.
- **5 páginas:** `/` Início · `/tecnologia/` Como funciona · `/plano-orcamento/` Plano & Orçamento · `/impacto-etica/` Impacto & Ética · `/equipa/` Equipa.
- **Todo o conteúdo está em `src/content/*.json`.** Pode editá-lo sem mexer no código.

---

## 1. Correr localmente

Precisa de [Node.js](https://nodejs.org) 18 ou superior.

```powershell
npm install
```

```powershell
npm run dev
```

Abra http://localhost:5173. As alterações aos JSON aparecem logo no browser.

Para testar a versão final (igual à que vai para o GitHub Pages):

```powershell
npm run build
```

```powershell
npm run preview
```

---

## 2. Editar conteúdo (sem tocar no código)

| Ficheiro | O que contém |
|---|---|
| `src/content/overview.json` | Textos do pitch da página inicial (`pitch`), KPIs, Problema/Lacuna/Solução, Resumo PT/EN, Secção 3 (Visão, SMART…), Ficha Rápida |
| `src/content/workflow.json` | As 7 etapas do fluxo, os equipamentos da célula (Tabela 7), avanços científicos (Secção 3.2), estado da arte do poster e matriz comparativa |
| `src/content/plan.json` | Atividades e tarefas (Gantt), milestones, entregáveis, caminho crítico |
| `src/content/budget.json` | Tabelas 5, 6 e 8, gráficos e sustentabilidade pós-projeto |
| `src/content/impact_ethics_risks.json` | Impacto, inovação, divulgação, ética e riscos (Tabela 1) |
| `src/content/team.json` | Equipa (Secção 1.9), consórcio, gestão, metodologia CBL+ |
| `src/content/references.json` | Bibliografia (relatório [1]–[7] e poster [P1]–[P8]), downloads e declaração de uso de IA |

**Regras:**

1. Mude apenas os **valores** (o texto à direita dos `:`), nunca as **chaves**.
2. Qualquer texto `[A CONFIRMAR: …]` aparece no site como uma etiqueta amarela. Use-o só durante o trabalho: a versão entregue não tem nenhum.
3. O JSON é exigente: use aspas duplas, vírgulas entre elementos e nenhuma vírgula depois do último. Se o site ficar em branco, abra a consola do browser (F12) para ver o erro.
4. Os valores em euros são números simples (`1834000`), sem espaços nem €. O site formata-os sozinho.
5. Antes de editar, veja a lista de pendentes em [`docs/conteudo-em-falta.md`](docs/conteudo-em-falta.md).

Exemplo, para mudar a função de um elemento em `team.json`:

```json
"funcao": "Programação CAM e trajetórias CNC",
```

---

## 3. Trocar imagens

Basta guardar o ficheiro com **o nome exato** que a moldura mostra no site:

| Imagem | Caminho | Dimensões |
|---|---|---|
| Fotografias da equipa | `public/media/equipa/<nome_apelido>.webp` (extraídas do poster; a de Rafael Morais é uma foto nova) | 400×400 px |
| Hero (célula híbrida) | `public/media/poster/celula_hibrida.webp` (gerada por IA, Nano Banana) | 1600×893 px |
| 7 passos (página inicial) | `public/media/poster/passo_1.webp` … `passo_7.webp` (geradas por IA, Nano Banana) | 800×597 px (4:3) |
| LASERTEC 65 (célula) | `public/media/tecnologia/lasertec_65.webp` (do poster, © DMG MORI) | 1200×700 px |
| Resumo visual (Figura 1) | `public/media/tecnologia/resumo_visual.webp` (do relatório) | 1000 px |
| Imagens geradas por IA | `public/media/ia/comunidade_plataforma.webp`, `pecas_reparadas.webp`, `celula_piloto.webp` (Nano Banana; sempre com a etiqueta "Imagem gerada por IA", via `aiFigure()` em `src/lib/util.js`) | 1600×893 px |

Para gerar imagens novas e mais profissionais, use os prompts de [`docs/prompts-nano-banana.md`](docs/prompts-nano-banana.md).

Use WebP (por exemplo com [Squoosh](https://squoosh.app)) e mantenha cada ficheiro abaixo de 200 KB. Para mudar um caminho, edite o campo `foto` / `src` no JSON correspondente.

## 4. Atualizar os PDF

- Poster: substitua `public/downloads/poster_CFI.pdf`.
- Relatório: copie a versão final para `public/downloads/relatorio_CFI.pdf` e, em `src/content/references.json`, mude o download do relatório de `"estado": "pendente"` para `"estado": "disponivel"`.

---

## 5. Publicar no GitHub Pages

1. Crie um repositório no GitHub (ex.: `cfi-sem-grupo6`) e envie o projeto:

   ```powershell
   git init
   ```

   ```powershell
   git add .
   ```

   ```powershell
   git commit -m "Website CFI"
   ```

   ```powershell
   git branch -M main
   ```

   ```powershell
   git remote add origin https://github.com/<utilizador>/cfi-sem-grupo6.git
   ```

   ```powershell
   git push -u origin main
   ```

2. No GitHub, abra **Settings → Pages → Build and deployment → Source** e escolha **GitHub Actions**.
3. O workflow `.github/workflows/deploy.yml` corre a cada push para `main`. Ao fim de 1–2 minutos o site fica em `https://<utilizador>.github.io/cfi-sem-grupo6/`.
4. O caminho base (`/<repositorio>/`) é definido automaticamente a partir do nome do repositório. Se usar um domínio próprio ou um repositório `<utilizador>.github.io`, mude `BASE_PATH` no workflow para `/`.

**Netlify / Vercel:** comando de build `npm run build`, pasta de publicação `dist`. Não é preciso definir `BASE_PATH`.

> **Atenção:** a pasta `referencias/` contém os PDF de trabalho, incluindo o relatório ainda em rascunho. Se o repositório for público, considere acrescentar `referencias/` ao `.gitignore`.

---

## 6. Estrutura

```
├── index.html, tecnologia/, plano-orcamento/, impacto-etica/, equipa/   # 5 páginas (entradas Vite)
├── src/
│   ├── content/*.json      # TODO o conteúdo editável
│   ├── pages/*.js          # renderização de cada página
│   ├── lib/                # shell (header/footer/Ficha Rápida), utilitários, ícones Lucide
│   └── styles/             # tokens de design + estilos das páginas
├── public/
│   ├── media/{poster,tecnologia,equipa,ia}/
│   └── downloads/          # poster_CFI.pdf, relatorio_CFI.pdf
├── docs/conteudo-em-falta.md
└── .github/workflows/deploy.yml
```

**Design — identidade "Oficina Comunitária":** creme `#FAF7F2` · azul-cobalto `#2747E8` (marca; texto em `#1F3AC4`) · coral `#FF6B4A` (controlo humano, destaques; texto em `#C2401F`) · amarelo `#FFC94D` (metas e go/no-go) · noite `#14161A`. Títulos em Bricolage Grotesque, texto em Inter (alojadas localmente). Logótipo: porca hexagonal + faísca de deposição laser (`src/lib/shell.js` e `public/favicon.svg`). A página inicial é um pitch (`src/pages/home.js`, textos em `overview.json → pitch`); o detalhe das outras páginas fica em blocos "Ver detalhe" (`<details class="more">`). Ícones [Lucide](https://lucide.dev). O site respeita `prefers-reduced-motion` e tem estilos próprios para impressão.

Para adicionar um ícone, junte o nome em `src/lib/icons.js` (lista explícita, para o bundle ficar pequeno).
