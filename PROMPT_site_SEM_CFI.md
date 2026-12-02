# Prompt — Website SEM (Ac4): CFI — Centro de Fabrico Inteligente

> Copy everything below into Claude Code (with `/ui-ux-pro-max`), alongside the 3 reference PDFs in `referencias/`:
> - `referencias/relatorio_CFI.pdf` (Relatório Final — Proposta IID-EM)
> - `referencias/guiao_SEM_2627.pdf` (Guião da UC Seminários em Engenharia Mecânica 2026/2027)
> - `referencias/poster_CFI.pdf` (Poster de revisão do estado da arte — Ag3)

---

## 1. Context & Evaluation Goal

Build a public research-project website for our university course **SEM — Seminários em Engenharia Mecânica** (Mestrado em Engenharia Mecânica, 2026/2027, Departamento de Engenharia Mecânica, **Universidade de Aveiro**). We are **Grupo 6** (6 students).

- **Language of the site:** European Portuguese (**PT-PT**). Use "equipa", "ecrã", "utilizador", "modelação", "planeamento", "fabrico", "inspeção", never Brazilian forms. Include the English title, abstract, and keywords where appropriate (e.g., an optional PT/EN summary toggle or bilingual metadata strip), since the proposal already provides both.
- **Audience:** **external evaluators** (industry & academic jury) and **course faculty** (Prof. Pedro André Dias Prates and Prof. Sérgio Manuel Oliveira Tavares).
- **Main goal (Ac4 — 10% of final grade, due 7 December):**
  > *"Espera-se que o projeto esteja devidamente ilustrado numa página pública, que deve ser capaz de permitir que elementos externos tenham uma visão global do projeto e a consigam discutir sem necessidade de ler a proposta escrita."*
  - Evaluators will visit this website **before our 2–3 minute elevator pitch (Ac5, 9 December)** to prepare questions.
  - **Crucial positioning:** This is a **scientific & technological R&D funding proposal (IID-EM, 1–4 M€ programme)**, **NOT** a startup/entrepreneurship pitch. The tone must be rigorous, credible, executive, and evidence-backed — balancing technical depth with fast scannability.

**The project — CFI (Centro de Fabrico Inteligente / Smart Manufacturing Center):**
- **Concept:** A community-accessible Smart Manufacturing Center combining an **AI-assisted digital platform** with a **hybrid manufacturing pilot cell** (additive + subtractive + 3D metrology). Non-specialist users submit photos, dimensions, and functional requirements; AI adapts **parametric CAD models** from engineer-designed base projects; engineers perform mandatory **CAD/CAE validation**; automated **CAM** selects and plans the process; the hybrid cell manufactures the part (**DED-laser + 5-axis milling, WAAM, 3-axis CNC, polymer AM**); and **3D dimensional inspection + in-situ ML** verifies conformity before delivery.
- **Core innovation gap:** Hybrid manufacturing, AI-for-CAD/inspection, and local Fab Labs already exist separately — **none integrate AI, mandatory engineering validation, hybrid manufacturing, and community access in one replicable local hub**.
- **Duration:** 24 months (`03/2027 – 02/2029`).
- **Total Budget:** **3 109 375 €** (Year 1: 2 548 375 € [82%] · Year 2: 561 000 € [18%]; Direct eligible: 2 487 500 € · Indirect 25%: 621 875 €).
- **Acronym note:** Use **CFI** throughout (as defined in Section 1.3 and all technical sections), and flag the cover discrepancy (`CMCI` vs `CFI`) in `docs/conteudo-em-falta.md` as `[A CONFIRMAR]`.

**Read all 3 PDFs in `referencias/` first** and use them as the single source of truth for all figures, tasks, deliverables, milestones, budget tables, risks, ethics, and state-of-the-art references. **Never invent missing data** — for sections still unfinished in the report (Section 1.9 team roles and Section 3 Vision / full State of the Art / SMART Objectives / Interdisciplinarity), use explicit, clean `[A CONFIRMAR: …]` placeholders.

---

## 2. Site Architecture & Navigation

Unlike a long linear scroll-only story, design this as an **Executive Landing Page + Dedicated Multi-Page / Tabbed Views** (with a clean, sticky top navigation bar and breadcrumb/section context), so an external evaluator can either:
- get the **complete executive picture in 2 minutes** on the home page, **or**
- jump directly to any evaluation criterion (**Fluxo & Célula**, **Plano & Orçamento**, **Impacto & Ética**, **Equipa**) in one click.

Use these **5 top-level views/pages**:

1. **Visão Geral** (Executive Home — `/` )
2. **Fluxo & Célula** (AI Platform, 7-Step Pipeline, Hybrid Cell & State of the Art — `/tecnologia`)
3. **Plano & Orçamento** (Work Plan A1–A6, Interactive Gantt, Milestones, Deliverables & 3,11 M€ Budget — `/plano-orcamento`)
4. **Impacto & Ética** (Long-term Impact, Innovation, Dissemination, Ethics & Risk Matrix — `/impacto-etica`)
5. **Equipa & Referências** (Grupo 6, Governance, CBL+ Methodology, Bibliography & Downloads — `/equipa`)

Include a subtle **"Ficha Rápida para Avaliadores"** (Quick Facts bar or modal/drawer) accessible from the header with the key KPIs (3,11 M€ · 24 meses · 4 Milestones · 164 PM · ≥30 peças piloto) and direct download links for the Poster PDF and Relatório Final PDF.

---

## 3. Page-by-Page Details

### 3.1 Visão Geral (Executive Home)
Designed for an external evaluator with limited time:
- **Hero (clean, authoritative, light scientific-industrial):**
  - Eyebrow badge: `PROPOSTA IID-EM · SEM 2026/2027 · DEM — UNIVERSIDADE DE AVEIRO`
  - Headline: **Centro de Fabrico Inteligente (CFI)**
  - Concise value proposition (2 lines): approximating advanced hybrid manufacturing and AI-assisted digital engineering to local communities, with mandatory engineering validation.
  - Primary CTAs: **"Explorar o Fluxo CFI"** (goes to `/tecnologia`) and **"Consultar Plano & Orçamento"** (goes to `/plano-orcamento`), plus a secondary **"Descarregar Poster (PDF)"** action.
  - Visual centerpiece: a crisp, custom **interactive SVG architectural schematic** of the CFI loop (User → AI → Engineering Validation → Hybrid Cell → 3D Metrology → Verified Part) — not a stock photo.
- **Executive KPI Strip** (5 scannable metrics with real units):
  - **3 109 375 €** — Orçamento total (dentro do limite 1–4 M€)
  - **24 meses** — Duração (03/2027 – 02/2029)
  - **7 etapas** — Fluxo integrado IA → CAD/CAE/CAM → Fabrico → Inspeção
  - **≥ 30 peças** — Piloto comunitário real (reparação, substituição, personalização)
  - **164 PM** — 9 perfis técnicos e científicos a contratar
- **Problema → Lacuna → Solução (3-column executive card grid):**
  - *O Problema:* escassez de componentes, longos prazos de substituição, desperdício material e barreiras técnicas ao fabrico avançado.
  - *A Lacuna:* existem células híbridas, IA para CAD e Fab Labs, mas sempre isolados.
  - *A Solução CFI:* uma célula piloto híbrida ligada a uma plataforma digital assistida por IA, com **validação humana de engenharia obrigatória** e modelo replicável.
- **Resumo Bilingue (PT-PT / EN toggle):**
  - Clean switchable card containing the official *Resumo* (Section 2.1) and *Abstract* (Section 2.2), plus *Palavras-chave / Keywords* and the 6 *Áreas Científicas Principais*.
- **Excelência Técnico-Científica (Preview / Placeholders):**
  - Dedicated structured cards for **3.1 Visão a Longo Prazo**, **3.3 Objetivos SMART**, and **3.4 Interdisciplinaridade**, clearly marked `[A CONFIRMAR: Secção 3 em finalização no relatório]` so the team can drop the final text into JSON without touching code.
- **Quick Navigation Cards** at the bottom leading to the 4 deep-dive pages.

### 3.2 Fluxo & Célula (`/tecnologia`)
The technical core of the proposal:
- **Interactive 7-Step CFI Pipeline (Graphical Abstract brought to life):**
  - An interactive diagram/stepper covering all 7 stages from Figure 1 of the report:
    1. **Necessidade do Utilizador** — Fotografias, dimensões e requisitos funcionais.
    2. **IA Gera / Adapta o Projeto** — Adaptação de modelos CAD paramétricos a partir de projetos-base concebidos por engenheiros (sem geração livre descontrolada).
    3. **CAD + CAE Validação de Engenharia** — Modelação 3D, simulação estrutural e **aprovação obrigatória por engenheiro** (destacar visualmente como "Controlo Humano Obrigatório").
    4. **CAM Planeamento** — Seleção automática do processo, estratégia de fabrico, percursos e parâmetros.
    5. **Fabrico Híbrido** — Produção/reparação na célula física (DED-laser, WAAM, CNC, Polímeros).
    6. **Inspeção e Controlo de Qualidade** — Medição dimensional 3D, monitorização *in situ* com ML, verificação de tolerâncias.
    7. **Peça Final** — Componente personalizado/reparado, verificado e pronto a utilizar.
  - Clicking each step updates a detail panel showing: *Entradas*, *Tecnologias/Ferramentas*, *Saídas*, *Papel da IA vs. Engenheiro*, and linked project tasks (`T3.1–T4.3`).
- **Explorador da Célula de Fabrico Híbrido (Interactive Equipment Matrix):**
  - Let evaluators filter/click the physical & digital infrastructure from **Tabela 7 (1 834 000 €)**:
    - *Centro híbrido DED-laser + fresagem 5 eixos* (classe DMG MORI LASERTEC 65 DED hybrid — 1 100 000 €) — núcleo de reparação e fabrico metálico numa só máquina.
    - *Célula WAAM robotizada* (robô, fonte CMT, posicionador — 220 000 €) — peças metálicas de maiores dimensões (>10 kg) a baixo custo.
    - *Centro de maquinagem CNC 3 eixos compacto* (85 000 €) — pedidos simples e acabamento.
    - *Frota de fabrico aditivo de polímero* (4 FDM, 1 SLS, 1 SLA — 85 000 €) — peças poliméricas acessíveis e protótipos.
    - *Scanner 3D metrológico e braço de medição portátil* (95 000 €) + *Monitorização in situ (térmica, ótica, DAQ)* (45 000 €).
    - *Infraestrutura Digital:* Servidor GPU (70 000 €), Licenças CAD/CAE/CAM 24 meses (80 000 €), 8 Estações de trabalho (24 000 €), Equipamento de segurança (30 000 €).
  - Include a clean slot for the DMG MORI LASERTEC 65 3D reference image (`public/media/tecnologia/lasertec_65_3d.webp`, credited to DMG MORI) and future pilot-cell renders.
- **Estado da Arte & Benchmarking (from Poster):**
  - Structured evidence cards citing the real benchmarks from the poster (with proper `[1]`–`[8]` references):
    - **DMG MORI LASERTEC 65 3D** [2] & **WAAM >10 kg** [3]
    - **GM / Autodesk Generative Design** (40% mais leve, 20% mais resistente, 8 peças → 1) [4]
    - **CADCrafter (CVPR 2025)** — CAD paramétrico editável a partir de fotografias [5]
    - **ML in-situ defect detection** [6]
    - **Fab Labs (>2 500 em 125 países)** [7] & **Deutsche Bahn** (100 000 peças impressas; prazo de caixa de engrenagens reduzido de 10 → 2 meses) [8]
  - A concise **Comparison Matrix** (Fab Labs vs. Centros Híbridos Industriais vs. Ferramentas IA CAD vs. **CFI**) visually proving the integration gap.
  - Note placeholder `[A CONFIRMAR: Secção 3.2 completa do relatório]` for any additional state-of-the-art expansion.

### 3.3 Plano & Orçamento (`/plano-orcamento`)
Evaluators look closely at feasibility, schedule realism, and budget justification:
- **Interactive 24-Month Gantt Chart (Months 1–24: 03/2027 – 02/2029):**
  - Render all **6 Activities (A1–A6)** and **17 Tasks (`T1.1`–`T6.3`)** from **Tabela 2 & Figura 2** as a crisp, responsive interactive Gantt (SVG or HTML grid — no blurry static screenshot).
  - Toggle button: **"Destacar Caminho Crítico"** (`T2.2 → T4.1 → T5.1 → T5.2`).
  - Hovering/clicking any task shows: duration (months), dependencies, and linked deliverables.
- **4 Milestones & Go/No-Go Decision Gates (Tabela 3):**
  - Visual horizontal timeline highlighting:
    - **M1 (31/08/2027 · Mês 6):** Requisitos e arquitetura do CFI aprovados (≥20 casos de uso, encomenda lançada).
    - **M2 (29/02/2028 · Mês 12) — `DECISÃO GO/NO-GO`:** Célula híbrida operacional e plataforma de IA v1 (≥15 projetos-base).
    - **M3 (31/08/2028 · Mês 18) — `DECISÃO GO/NO-GO`:** Primeira peça produzida de ponta a ponta (fluxo completo + CAE + inspeção 3D).
    - **M4 (28/02/2029 · Mês 24):** Piloto concluído (≥30 peças) e viabilidade técnica, económica e ambiental (ACV) avaliada.
- **Filterable Deliverables Table (Tabela 4 — E1.1 to E6.3):**
  - Filter by Activity (`A1`–`A6`) or Type (`Documento`, `Relatório`, `Protótipo`, `Demonstrador`, `Base de dados`, `Piloto`, `Website`, `Publicação`).
- **Interactive Budget Dashboard (3 109 375 € — Tabelas 5, 6, 7, 8):**
  - **Clean charts** (built with lightweight SVG or Chart.js/ECharts — crisp scientific styling, no flashy neon):
    1. *Distribuição por Rubrica* (Equipamento 1 834k € · RH 382k € · Outras 158,5k € · Matérias-Primas 80k € · Eventos 33k € · Custos Indiretos 25% 621,875k €).
    2. *Ano 1 vs. Ano 2* (2 548 375 € [82%] vs. 561 000 € [18%], Ano 3: 0 €), with callout explaining why Year 1 is infrastructure-heavy (74% of direct costs is the reusable hybrid pilot cell).
  - **Tabbed Detail Tables:**
    - *Resumo Orçamental* (Tabela 5)
    - *Recursos Humanos — 164 PM / 9 Perfis* (Tabela 6)
    - *Equipamento — 10 Itens* (Tabela 7)
    - *Fundamentação & Sustentabilidade Pós-Projeto* (Tabela 8 + post-funding sustainability model: serviços à comunidade/PME, formação, novos projetos I&D, menor custo de replicação).

### 3.4 Impacto & Ética (`/impacto-etica`)
- **Impacto a Longo Prazo & Economia Circular (Secção 4.1):**
  - 4 structured impact pillars: *Proximidade & Logística*, *Democratização Tecnológica*, *Economia Circular & Reparação*, *Sustentabilidade Ambiental (matérias-primas locais e ACV)*.
- **Potencial de Inovação & Replicabilidade (Secção 4.2):**
  - How the pilot cell + shared digital platform enables a decentralized network of local manufacturing hubs (particulares, PME, instituições).
- **Comunicação, Divulgação & Exploração (Secção 4.3):**
  - Targets: Website & materiais, ≥2 artigos científicos (3 em acesso aberto previstos no orçamento), 3 conferências internacionais, 3 feiras do setor (ex.: Formnext), 2 dias abertos / demonstrações comunitárias, proteção de PI (patente nacional + PCT), e plano de exploração/replicação.
- **Questões Éticas e Salvaguardas (Secção 1.8):**
  - Interactive 6-card grid/accordion covering: *Segurança dos componentes*, *Responsabilidade humana pela decisão (não atribuível à IA)*, *Proteção de dados (RGPD)*, *Propriedade intelectual*, *Acessibilidade e inclusão*, *Sustentabilidade*.
- **Matriz de Riscos e Planos de Contingência (Tabela 1):**
  - Interactive **Probability × Impact (3×3) matrix** + filterable table of all 7 risks (showing Activity, P, I, and Contingency Plan). Clicking a cell in the matrix filters the risks.

### 3.5 Equipa & Referências (`/equipa`)
- **Equipa Proponente — Grupo 6 (6 cards):**
  - David Coelho (`102612`), Diogo Pombo (`113742`), Diogo Castro (`113122`), Gonçalo Aguiar (`104058`), Pedro Lopes (`113527`), Rafael Morais (`112731`).
  - Each card has: circular portrait slot (`public/media/equipa/<nome>.webp`), student number, and explicit `[A CONFIRMAR: Atividade liderada (A1–A6), competências e % de envolvimento — Secção 1.9]` placeholders.
  - Note on **Qualidade da Equipa (Secção 5.2):** 6 MSc Mechanical Engineering students (UA), supported by 164 PM of specialized hires (AI, software, industrial operation), DEM-UA laboratories/faculty, and the Advisory Board.
- **Estrutura de Gestão em 3 Níveis (Secção 5.1):**
  - Simple clean diagram: *Coordenador* ↔ *Comité de Gestão (responsáveis A1–A6)* ↔ *Conselho Consultivo (comunidade + indústria)*, with meeting cadence (quinzenais técnicas, mensais Comité, semestrais Milestones).
- **Metodologia CBL+ & Design Thinking (do Guião & Poster):**
  - Brief horizontal progression: *1. Envolvimento (Semanas 1–4)* → *2. Investigação / SEM-Fair (Semanas 5–9)* → *3. Ação / Proposta IID-EM (Semanas 10–14)*.
- **Referências Bibliográficas:**
  - Full numbered list `[1]`–`[8]` from the Poster + ISO 23247-1 and Horizon Europe guide from the Report, formatted cleanly.
- **Área de Downloads & Transparência:**
  - Download cards for `downloads/poster_CFI.pdf` and `downloads/relatorio_CFI.pdf` (`[A CONFIRMAR: versão final]`), plus a brief note on the **Declaração de Uso de IA** (aligned with Section 8 of the report and Ac4 "IA Integrada").

---

## 4. Visual Design & Aesthetic Direction

**Deliberately distinct from dark space/Mars themes:** aim for a **Light Scientific-Industrial / European Research Institute** identity (inspired by **Fraunhofer, ETH Zürich, Horizon Europe portals, and precision German/Swiss industrial engineering**).

- **Color Palette:**
  - **Base canvas:** Crisp off-white (`#F8FAFC`) and pure white cards (`#FFFFFF`) with subtle hairline borders (`#E2E8F0`).
  - **Primary ink:** Deep slate/charcoal (`#0F172A`) for headings, `#334155` for body text, `#64748B` for technical metadata.
  - **Primary Accent:** **UA / DEM Scientific Green** (`#65A30D` / `#7CB342`, echoing the Universidade de Aveiro DEM report & poster identity, darkened where needed for WCAG AA contrast on white).
  - **Secondary Technical Accent:** **Deep Petrol / Industrial Navy** (`#0F4C5C` / `#0C3B4E`, echoing the CFI hub core in the Graphical Abstract) for interactive controls, charts, and active states.
  - **Semantic Status Colors:** Amber (`#D97706`) for *Go/No-Go* gates & medium risk, Crimson (`#DC2626`) for high-impact risk / mandatory safety checks, Emerald (`#059669`) for verified/approved states.
- **Typography:**
  - **Display / Headings:** Clean geometric or neo-grotesque sans-serif (e.g., `Plus Jakarta Sans`, `Space Grotesk`, or `IBM Plex Sans`).
  - **Body:** Highly legible editorial sans-serif (`Inter` or `IBM Plex Sans`).
  - **Technical Data / Figures / IDs:** `JetBrains Mono` or `IBM Plex Mono` for budget figures, task codes (`T4.1`), milestone IDs (`M2`), deliverables (`E5.1`), and units (`€`, `PM`, `kg`).
- **Visual Details with Purpose:**
  - Subtle technical blueprint hairlines, document-style section numbering (`01`, `02`, …), crisp tabular numerals (`font-variant-numeric: tabular-nums`) in all budget/Gantt tables.
  - Clean Lucide/Phosphor icons (no emojis as UI icons).
  - Subtle, restrained motion (smooth view transitions, gentle scroll reveals, interactive SVG highlights) — strictly respecting `prefers-reduced-motion`.
- **Accessibility:** WCAG AA contrast everywhere, semantic HTML, keyboard-accessible tabs/steppers/filters, descriptive `alt` texts, and clean print stylesheet (`@media print`) in case an evaluator prints a summary.

---

## 5. Placeholders & Missing Content

Use **only verified facts** from the 3 PDFs. Where data is missing or still being finalized:
- Use visible, styled placeholder badges: **`[A CONFIRMAR: descrição do que falta]`** (e.g., for Section 1.9 team roles/competencies, Section 3.1/3.2/3.3/3.4 unfinished texts, external partners if any, and `CFI` vs `CMCI` confirmation).
- For images not yet exported separately (team portraits from the poster, DMG MORI LASERTEC 65 3D reference photo, future pilot-cell renders), create clean styled frame placeholders with the **exact expected filename** (e.g., `public/media/equipa/rafael_morais.webp`) and suggested dimensions.
- Generate **`docs/conteudo-em-falta.md`** listing every `[A CONFIRMAR]` item and every media/download slot: `file/section → description → status → suggested format/dimensions`.

---

## 6. Technical Requirements

- **Stack:** **Vite + Vanilla JS** (or **Astro / React + Tailwind CSS** if you prefer for clean multi-view state and interactive charts — keep it lightweight, zero backend). Choose the cleanest stack for fast, reliable static builds.
- **Fully static** and ready for **GitHub Pages** (or Netlify/Vercel):
  - Include `.github/workflows/deploy.yml` configured with proper base path handling;
  - Include step-by-step deploy instructions in `README.md`.
- **Easy team editing (6 students):**
  - Store **all structured text and data in `src/content/*.json`** (e.g., `overview.json`, `workflow.json`, `equipment.json`, `plan.json`, `budget.json`, `impact_ethics_risks.json`, `team.json`, `references.json`), so any of the 6 team members can update `[A CONFIRMAR]` fields or numbers without touching UI code.
  - Document in `README.md` how to edit content, swap images, and update downloadable PDFs.
- **Responsive & Fast:**
  - Works seamlessly on desktop, tablet, and mobile (the Gantt and budget tables must scroll horizontally cleanly or adapt to stacked cards on mobile).
  - Modern image formats (WebP/AVIF) and lazy loading; Lighthouse ≥ 90 on desktop.
- **Folder structure:**
  - `src/content/` (all JSON data)
  - `public/media/{hero,tecnologia,equipa}/`
  - `public/downloads/` (Poster PDF, Relatório Final PDF)
  - `docs/conteudo-em-falta.md`

---

## 7. How to Work

1. **Read and verify.** Read all 3 PDFs in `referencias/` (`relatorio_CFI.pdf`, `guiao_SEM_2627.pdf`, `poster_CFI.pdf`) and confirm all numbers (budget tables, 17 tasks, 4 milestones, 19 deliverables, 7 risks, 6 ethics items, 6 team members).
2. **Propose before building.** Briefly present your **visual direction** (exact palette, fonts, layout sketch of the Executive Home & 7-step interactive pipeline) and chosen tech stack before writing code.
3. **Build in stages:**
   - Stage 1: Project setup, `src/content/*.json` populated from the PDFs, shell layout & navigation;
   - Stage 2: Visão Geral (Executive Home) + Fluxo & Célula (interactive 7-step pipeline + Hybrid Cell explorer);
   - Stage 3: Plano & Orçamento (interactive 24-month Gantt + Milestones + Deliverables + 3,11 M€ Budget Dashboard);
   - Stage 4: Impacto & Ética (interactive Risk Matrix + Ethics + Impact) + Equipa & Referências;
   - Stage 5: Responsive polish, accessibility check, `docs/conteudo-em-falta.md`, and deploy workflow.
4. **Test after each stage.** Run locally and verify desktop + mobile views, interactive filters/charts/stepper, and zero console errors.
5. **Hand over** with:
   - Local preview URL;
   - GitHub Pages deploy steps;
   - `docs/conteudo-em-falta.md` with every `[A CONFIRMAR]` item and missing media/PDF slot.

**Rule:** Never fabricate project figures, roles, dates, or references. Whenever something is not in the 3 PDFs, mark it clearly with `[A CONFIRMAR: …]`.
