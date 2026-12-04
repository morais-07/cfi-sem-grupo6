# Conteúdo em falta e pontos a confirmar

O site já não mostra etiquetas **A CONFIRMAR** nem refere secções, tabelas ou figuras do relatório, porque é entregue antes dele. O mecanismo continua a existir: um texto `[A CONFIRMAR: …]` num JSON de `src/content/` aparece como etiqueta amarela. Use-o só durante o trabalho e não o deixe na versão entregue.

Fontes usadas no site: `referencias/relatorio_CFI.pdf` (versão de 04/12/2026), `referencias/poster_CFI.pdf` (Poster Ag3) e `referencias/guiao_SEM_2627.pdf`.

---

## 1. Por fazer

| Onde | O quê |
|---|---|
| `team.json` → `consorcio.entidades[1].nome` | O site mostra **"Grupo X"**, tal como o relatório. Quando souberem o número, escrevam-no aqui (ex.: `"nome": "Grupo 3"`). |
| Download do relatório | O cartão mostra **"Em breve"**. Quando o relatório estiver pronto, copiem-no para `public/downloads/relatorio_CFI.pdf` e, em `references.json` → `downloads[1]`, mudem `"estado": "pendente"` para `"disponivel"`. |
| Relatório (não é o site) | A capa ainda diz "PROJETO \| CMCI"; a Secção 7 tem as entradas de exemplo [8]–[10]; as tabelas das Secções 8.1/8.2 têm as linhas de exemplo. |

## 2. Discrepâncias encontradas nas fontes

| Onde | Observação | Estado |
|---|---|---|
| Relatório 1.5 (Keywords) | "Digital **engeneering**": no site já está corrigido para "Digital Engineering". | Corrigido no site |
| Relatório 2.2 (Abstract) vs 1.2 | O abstract diz "Intelligent Manufacturing Centre"; o título em inglês (1.2) é "Smart Manufacturing Center". O site mantém o abstract tal como está. Uniformizar no relatório? | Confirmar |
| Relatório Tabela 1 (risco R1) | "Encomenda logo após o caderno de encargos (**M5**)": deve querer dizer *mês 5* (início de T4.1), mas confunde-se com os milestones M1–M4. Sugestão: escrever "(mês 5)". | Confirmar |
| Relatório Secção 3 | Continua um texto solto "Gonçalo David" por baixo do título (parece uma nota de atribuição interna). | Confirmar |
| Relatório Secção 3.2 | Duas referências cruzadas partidas: "**Figura ??**" (1.º parágrafo e fim de "Modelação, simulação e planeamento"). Deviam apontar para a Figura 1. | Confirmar |
| Relatório Secções 3.1–3.4 | Ficaram no texto as instruções do modelo ("Máx. 3000 caracteres", "Incluir estado da arte (máx. 5000 caracteres)", a explicação dos objetivos SMART, "Aspetos interdisciplinares… (Máx. 1000 caracteres)"). Apagar antes da entrega. | Confirmar |
| Relatório Secção 1.9 | O texto introdutório do modelo ("Caracterizar a equipa e o consórcio…") continua no documento. | Confirmar |
| Relatório 1.9 vs 5.2 | A 5.2 diz que "cada elemento lidera uma atividade", mas a 1.9 descreve funções (CAD/CAE, CAM, metrologia…) sem as ligar a A1–A6. O site mostra as funções da 1.9. | Confirmar |
| Relatório 1.9 (consórcio) | Envolvimento: Grupo 6 = 6 × 10 % = 60 %, Grupo X = 20 %, Grupo 10 = 20 % (total 100 %). As tarefas dos grupos parceiros não aparecem no plano de trabalhos (Tabela 2) nem no orçamento. | Confirmar |
| Relatório Secção 7 vs Poster | As referências do relatório ([1]–[7]) e do Poster ([1]–[8]) têm numerações diferentes. No site, as do Poster aparecem como **[P1]–[P8]**. | — |
| Relatório capa | Diz "Ac5"; o website corresponde à componente Ac4. Não é um erro, fica só a nota. | — |

## 3. Imagens e ficheiros

| Caminho | Usado em | Estado |
|---|---|---|
| `public/media/equipa/*.webp` (6) | Início, Equipa | ✅ Extraídas do poster. **Rafael Morais**: original com só 87×98 px — substituir por uma foto melhor (400×400). |
| `public/media/tecnologia/resumo_visual.webp` | Como funciona | ✅ Figura 1 do relatório. |
| Esquema da célula piloto | Como funciona | ✅ Ilustração própria em SVG (código). Pode ser trocado por um render CAD real. |
| `public/media/ia/*.webp` (3) | Início (2), Como funciona, Impacto & Ética | ✅ Geradas por IA no Canva e exportadas (designs "só imagem" ficaram na conta Canva). Todas têm a etiqueta **"Imagem gerada por IA"**. Atenção: têm texto inventado nos ecrãs (ex.: "PILOT CELL 01: ACTIVE", "QA PASS #842") — confirmar se a equipa as aceita. |
| `public/media/poster/celula_hibrida.webp` | Início (hero) | ✅ Imagem principal do poster inicial do grupo (Canva "SEM-Apresentação1"). Parece gerada por IA, por isso tem a etiqueta **"Imagem gerada por IA"**: confirmar a origem. Tem texto em inglês na máquina ("AI HYBRID MANUFACTURING CELL"). |
| `public/media/poster/passo_1…7.webp` | Início (7 passos) | ✅ Miniaturas dos 7 passos do poster inicial (fundo azul-claro trocado por branco). São pequenas no original (≈250 px), por isso ficam ligeiramente suaves. Podem ser substituídas pelos prompts de `docs/prompts-nano-banana.md`. |
| `public/media/tecnologia/lasertec_65.webp` | Como funciona | Deixou de estar no hero da página inicial; continua na página "Como funciona". |
| `public/downloads/relatorio_CFI.pdf` | Downloads, Ficha Rápida | Em falta (versão final). |

## 4. Valores verificados (sem ação necessária)

- Orçamento: 3 109 375 € = 2 487 500 € (diretas) + 621 875 € (indiretos 25 %). Ano 1 2 548 375 € (82 %), Ano 2 561 000 € (18 %).
- Rubricas: RH 382 000 € · Equipamento 1 834 000 € · Matérias-primas 80 000 € · Eventos 33 000 € · Outras 158 500 €. As somas das Tabelas 5–8 batem certo.
- RH: 9 perfis, 164 PM, 382 000 € (Tabela 6, verificado linha a linha).
- As Secções 2, 4, 5 e 6 do relatório de 04/12 são idênticas às da versão anterior (comparação de texto).
- Plano: 6 atividades, 17 tarefas, 4 milestones (M2 e M3 go/no-go), 19 entregáveis, 7 riscos, 6 questões éticas, 6 elementos da equipa + 2 grupos parceiros no consórcio.
