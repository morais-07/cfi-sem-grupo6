# CFI — Centro de Fabrico Inteligente · Website do projeto

Website público da proposta IID-EM **CFI — Centro de Fabrico Inteligente** (Grupo 6, SEM 2026/2027, DEM — Universidade de Aveiro), feito para a componente **Ac4 — Webpage de projeto**.

- **Stack:** Vite + JavaScript (sem framework) e CSS próprio. É um site 100 % estático, sem backend.
- **5 páginas:** `/` Visão Geral · `/tecnologia/` Fluxo & Célula · `/plano-orcamento/` Plano & Orçamento · `/impacto-etica/` Impacto & Ética · `/equipa/` Equipa & Referências.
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
| `src/content/overview.json` | Hero, KPIs, Problema/Lacuna/Solução, Resumo PT/EN, Secção 3 (Visão, SMART…), Ficha Rápida |
| `src/content/workflow.json` | As 7 etapas do fluxo, os equipamentos da célula (Tabela 7), estado da arte e matriz comparativa |
| `src/content/plan.json` | Atividades e tarefas (Gantt), milestones, entregáveis, caminho crítico |
| `src/content/budget.json` | Tabelas 5, 6 e 8, gráficos e sustentabilidade pós-projeto |
| `src/content/impact_ethics_risks.json` | Impacto, inovação, divulgação, ética e riscos (Tabela 1) |
| `src/content/team.json` | Equipa, gestão, metodologia CBL+ |
| `src/content/references.json` | Bibliografia, downloads e declaração de uso de IA |

**Regras:**

1. Mude apenas os **valores** (o texto à direita dos `:`), nunca as **chaves**.
2. Qualquer texto `[A CONFIRMAR: …]` aparece no site como uma etiqueta amarela. Substitua-o pelo texto final e a etiqueta desaparece.
3. O JSON é exigente: use aspas duplas, vírgulas entre elementos e nenhuma vírgula depois do último. Se o site ficar em branco, abra a consola do browser (F12) para ver o erro.
4. Os valores em euros são números simples (`1834000`), sem espaços nem €. O site formata-os sozinho.
5. Antes de editar, veja a lista de pendentes em [`docs/conteudo-em-falta.md`](docs/conteudo-em-falta.md).

Exemplo, para preencher a atividade de um elemento em `team.json`:

```json
"atividade": "A3 — Plataforma digital assistida por IA",
```

---

## 3. Trocar imagens

Basta guardar o ficheiro com **o nome exato** que a moldura mostra no site:

| Imagem | Caminho | Dimensões |
|---|---|---|
| Fotografias da equipa | `public/media/equipa/<nome_apelido>.webp` (ex.: `rafael_morais.webp`) | 400×400 px |
| LASERTEC 65 3D | `public/media/tecnologia/lasertec_65_3d.webp` | 1200×900 px |
| Render da célula piloto | `public/media/tecnologia/celula_piloto_render.webp` | 1600×900 px |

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
│   ├── media/{hero,tecnologia,equipa}/
│   └── downloads/          # poster_CFI.pdf, relatorio_CFI.pdf
├── docs/conteudo-em-falta.md
└── .github/workflows/deploy.yml
```

**Design:** IBM Plex Sans + IBM Plex Mono (alojadas localmente) · verde UA/DEM `#65A30D` (texto em `#4D7C0F`, contraste AA) · petróleo `#0F4C5C` · âmbar para os pontos go/no-go · carmim para o controlo humano obrigatório. Ícones [Lucide](https://lucide.dev). O site respeita `prefers-reduced-motion` e tem estilos próprios para impressão.

Para adicionar um ícone, junte o nome em `src/lib/icons.js` (lista explícita, para o bundle ficar pequeno).
