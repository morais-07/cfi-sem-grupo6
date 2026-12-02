# Conteúdo em falta e pontos a confirmar

Tudo o que aparece no site com a etiqueta amarela **A CONFIRMAR** vem de um texto `[A CONFIRMAR: …]` num ficheiro JSON em `src/content/`. Quando substituir esse texto pelo conteúdo final, a etiqueta desaparece sozinha.

Fontes usadas no site: `referencias/relatorio_CFI.pdf` (Relatório Final, versão de 02/12/2026), `referencias/poster_CFI.pdf` (Poster Ag3) e `referencias/guiao_SEM_2627.pdf`.

Estados: **Em falta** = conteúdo inexistente · **Confirmar** = existe, mas há uma dúvida ou discrepância · **Corrigido no site** = corrigido no site, mas convém corrigir também no relatório.

---

## 1. Textos e dados

| Ficheiro / secção | Descrição | Estado | Formato sugerido |
|---|---|---|---|
| `overview.json` → `projeto.notaAcronimo` | A capa do relatório diz **"PROJETO \| CMCI"**; a Secção 1.3 e todo o resto usam **CFI**. O site usa CFI. Corrigir a capa ou confirmar o acrónimo. | Confirmar | Texto |
| `overview.json` → `excelencia.blocos[0]` | **3.1 Visão a longo prazo**: a secção está vazia no relatório. | Em falta | Até 3000 caracteres |
| `overview.json` → `excelencia.blocos[1]` · `workflow.json` → `estadoArte.pendente` | **3.2 Avanços científicos e tecnológicos / estado da arte**: vazia no relatório. Por agora o site usa a síntese do Poster. | Em falta | Até 5000 caracteres |
| `overview.json` → `excelencia.blocos[2]` | **3.3 Objetivos SMART**: vazia no relatório. | Em falta | Até 1000 caracteres |
| `overview.json` → `excelencia.blocos[3]` | **3.4 Interdisciplinaridade**: vazia no relatório. | Em falta | Até 1000 caracteres |
| `team.json` → `membros[*].atividade` | **Secção 1.9**: atividade (A1–A6) liderada por cada um dos 6 elementos. A Secção 5.2 diz que "cada elemento lidera uma atividade". | Em falta | ex.: `"A3 — Plataforma digital assistida por IA"` |
| `team.json` → `membros[*].competencias` | Secção 1.9: competências de cada elemento. | Em falta | 1–2 linhas |
| `team.json` → `membros[*].envolvimento` | Secção 1.9: tópicos e percentagem global de envolvimento. | Em falta | ex.: `"17 % — orçamento, Gantt"` |
| `team.json` → `qualidade.parceiros` | Parceiros externos ou consórcio (Secção 1.9), se existirem. Se não houver, apague a linha ou escreva "Sem parceiros externos". | Em falta | Texto |
| `references.json` → `relatorioPendente` | A **Secção 7** do relatório ainda tem as entradas de exemplo do modelo LaTeX (Silva et al. 2025, ISO 23247-1, guia Horizon Europe) e o próprio modelo pede que sejam removidas. Por decisão da equipa, o site lista apenas as referências [1]–[8] do Poster. | Em falta | Lista numerada |
| `references.json` → `declaracaoIA.pendente` | As tabelas 9 e 10 (Secções 8.1/8.2) ainda têm as linhas de exemplo do modelo ("Ex.: ChatGPT… dd/mm/aaaa"). | Em falta | Tabela ferramenta/data/finalidade |
| `references.json` → `downloads[1]` | Versão final do Relatório em PDF. Copie-a para `public/downloads/relatorio_CFI.pdf` e mude `"estado": "pendente"` para `"disponivel"`. | Em falta | PDF |

## 2. Discrepâncias encontradas nas fontes

| Onde | Observação | Estado |
|---|---|---|
| Relatório 1.5 (Keywords) | "Digital **engeneering**": no site já está corrigido para "Digital Engineering". | Corrigido no site |
| Relatório 2.2 (Abstract) vs 1.2 | O abstract diz "Intelligent Manufacturing Centre"; o título em inglês (1.2) é "Smart Manufacturing Center". O site mantém o abstract tal como está. Uniformizar no relatório? | Confirmar |
| Relatório Tabela 1 (risco R1) | "Encomenda logo após o caderno de encargos (**M5**)": deve querer dizer *mês 5* (início de T4.1), mas confunde-se com os milestones M1–M4. Sugestão: escrever "(mês 5)". | Confirmar |
| Relatório Secção 3 | Há um texto solto "Gonçalo David" por baixo do título (parece uma nota de atribuição interna). | Confirmar |
| Relatório Secção 1.9 | As tabelas de caracterização dos proponentes estão vazias. | Em falta |
| Relatório capa | Diz "Ac5"; o website corresponde à componente Ac4. Não é um erro, fica só a nota. | — |

## 3. Imagens e ficheiros (slots de media)

Enquanto um ficheiro não existir, o site mostra uma moldura tracejada com o caminho esperado.

| Caminho do ficheiro | Usado em | Estado | Formato / dimensões |
|---|---|---|---|
| `public/media/equipa/david_coelho.webp` | Equipa | Em falta | WebP, quadrado, 400×400 px (recorte circular automático) |
| `public/media/equipa/diogo_pombo.webp` | Equipa | Em falta | WebP, 400×400 px |
| `public/media/equipa/diogo_castro.webp` | Equipa | Em falta | WebP, 400×400 px |
| `public/media/equipa/goncalo_aguiar.webp` | Equipa | Em falta | WebP, 400×400 px |
| `public/media/equipa/pedro_lopes.webp` | Equipa | Em falta | WebP, 400×400 px |
| `public/media/equipa/rafael_morais.webp` | Equipa | Em falta | WebP, 400×400 px |
| `public/media/tecnologia/lasertec_65_3d.webp` | Fluxo & Célula → Centro híbrido DED | Em falta | WebP, 1200×900 px (4:3), crédito "© DMG MORI" já incluído |
| `public/media/tecnologia/celula_piloto_render.webp` | Fluxo & Célula → render da célula piloto | Em falta | WebP, 1600×900 px |
| `public/media/hero/` | (reservado; o hero usa um esquema SVG gerado em código) | Opcional | — |
| `public/downloads/poster_CFI.pdf` | Downloads, Ficha Rápida, hero | ✅ Disponível | PDF |
| `public/downloads/relatorio_CFI.pdf` | Downloads, Ficha Rápida | Em falta | PDF (versão final) |

> As fotografias da equipa e a imagem da LASERTEC já estão dentro do PDF do poster. Pode exportá-las de lá, por exemplo com `pdfimages -png referencias/poster_CFI.pdf out` e depois converter para WebP.

## 4. Valores verificados (sem ação necessária)

- Orçamento: 3 109 375 € = 2 487 500 € (diretas) + 621 875 € (indiretos 25 %). Ano 1 2 548 375 € (82 %), Ano 2 561 000 € (18 %).
- Rubricas: RH 382 000 € · Equipamento 1 834 000 € · Matérias-primas 80 000 € · Eventos 33 000 € · Outras 158 500 €. As somas das Tabelas 5–8 batem certo.
- RH: 9 perfis, 164 PM, 382 000 € (Tabela 6, verificado linha a linha).
- Plano: 6 atividades, 17 tarefas, 4 milestones (M2 e M3 go/no-go), 19 entregáveis, 7 riscos, 6 questões éticas, 6 elementos da equipa.
