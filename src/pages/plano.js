// 03 · Plano & Orçamento
import plan from '../content/plan.json';
import budget from '../content/budget.json';
import wf from '../content/workflow.json';
import { esc, txt, icon, eur, pct, sectionHead, pageHero, initTabs } from '../lib/util.js';

const M = plan.meses;
const CRIT = new Set(plan.caminhoCritico);
const allTasks = plan.atividades.flatMap((a) => a.tarefas.map((t) => ({ ...t, act: a.id })));
const fmtMonth = new Intl.DateTimeFormat('pt-PT', { month: 'short', year: 'numeric' });
const monthDate = (m) => fmtMonth.format(new Date(2027, 2 + m - 1, 1)).replace('.', '');

/* ---------------- Gantt ---------------- */
function gantt() {
  const head = `
    <div class="g-row g-row--years" aria-hidden="true">
      <div class="g-label"></div>
      <div class="g-track">
        ${plan.anos.map((y) => `<div class="g-year" style="grid-column:${y.de} / ${y.ate + 1}">${esc(y.rotulo)} <span>(${esc(y.periodo)})</span></div>`).join('')}
      </div>
    </div>
    <div class="g-row g-row--months" aria-hidden="true">
      <div class="g-label g-label--head">Atividade / tarefa</div>
      <div class="g-track">${Array.from({ length: M }, (_, i) => `<div class="g-m">${i + 1}</div>`).join('')}</div>
    </div>`;

  const rows = plan.atividades
    .map(
      (a) => `
    <div class="g-row g-row--act" data-act="${a.id}">
      <div class="g-label"><span class="mono g-id">${a.id}</span>${esc(a.titulo)}</div>
      <div class="g-track"><div class="g-actbar" style="grid-column:${a.de} / ${a.ate + 1}" title="${a.id}: meses ${a.de}–${a.ate}"></div></div>
    </div>
    ${a.tarefas
      .map(
        (t) => `
      <div class="g-row g-row--task${CRIT.has(t.id) ? ' is-crit' : ''}" data-task="${t.id}">
        <div class="g-label"><span class="mono g-id">${t.id}</span>${esc(t.curto)}</div>
        <div class="g-track">
          <button type="button" class="g-bar" style="grid-column:${t.de} / ${t.ate + 1}" data-task="${t.id}"
            aria-label="${t.id} ${esc(t.titulo)}: meses ${t.de} a ${t.ate}${CRIT.has(t.id) ? ', caminho crítico' : ''}">
            <span class="g-bar__txt mono">${t.ate - t.de + 1}m</span>
          </button>
        </div>
      </div>`,
      )
      .join('')}`,
    )
    .join('');

  const ms = `
    <div class="g-row g-row--ms">
      <div class="g-label"><strong>Milestones</strong></div>
      <div class="g-track">
        ${plan.milestones
          .map(
            (m) => `<span class="g-ms${m.goNoGo ? ' is-gate' : ''}" style="grid-column:${m.mes} / ${m.mes + 1}" title="${m.id} · ${esc(m.titulo)} · ${m.data}"><span class="g-ms__d" aria-hidden="true"></span><span class="g-ms__l mono">${m.id}</span></span>`,
          )
          .join('')}
      </div>
    </div>`;

  return `
  <div class="gantt-tools no-print">
    <button type="button" class="btn btn--secondary btn--sm" aria-pressed="false" data-crit>${icon('route', { size: 18 })}Destacar Caminho Crítico</button>
    <p class="gantt-legend">
      <span><i class="lg lg--bar"></i>Tarefa</span>
      <span><i class="lg lg--act"></i>Atividade</span>
      <span><i class="lg lg--crit"></i>Caminho crítico</span>
      <span><i class="lg lg--ms"></i>Milestone</span>
      <span><i class="lg lg--gate"></i>Go/No-Go</span>
    </p>
  </div>
  <div class="crit-path" hidden data-crit-path>
    ${icon('route', { size: 18 })}
    <span>Caminho crítico:</span>
    ${['T2.2', 'T4.1', 'M2', 'T5.1', 'M3', 'T5.2'].map((x, i) => `${i ? '<span aria-hidden="true">→</span>' : ''}<span class="chip ${x.startsWith('M') ? 'chip--amber' : 'chip--crimson'}">${x}</span>`).join('')}
  </div>
  <div class="gantt-layout">
    <div class="gantt-scroll" tabindex="0" role="region" aria-label="Mapa de Gantt (deslize horizontalmente)">
      <div class="gantt">${head}${rows}${ms}</div>
    </div>
    <aside class="task-detail" aria-live="polite" data-task-detail>${taskDetail(null)}</aside>
  </div>
  <p class="gantt-hint">Meses 1–24 = 03/2027 – 02/2029. Clique (ou use Tab + Enter) numa barra para ver duração, dependências e entregáveis.</p>`;
}

function taskDetail(id) {
  if (!id) {
    return `<p class="eyebrow">Detalhe da tarefa</p><p class="task-detail__empty">Selecione uma tarefa no mapa de Gantt.</p>
      <div class="task-detail__deps"><p class="eyebrow">Dependências principais</p><p>${esc(plan.dependenciasTexto)}</p></div>`;
  }
  const t = allTasks.find((x) => x.id === id);
  const act = plan.atividades.find((a) => a.id === t.act);
  const dels = plan.entregaveis.filter((e) => e.tarefa.includes(id));
  const mss = plan.milestones.filter((m) => m.tarefas.includes(id));
  const dependents = allTasks.filter((x) => x.dep.includes(id)).map((x) => x.id);
  return `
    <p class="eyebrow">${esc(act.id)} · ${esc(act.titulo)}</p>
    <h3 class="task-detail__title"><span class="mono">${t.id}</span> ${esc(t.titulo)}</h3>
    ${CRIT.has(id) ? `<p><span class="chip chip--crimson">${icon('route', { size: 13 })}Caminho crítico</span></p>` : ''}
    <dl class="kv">
      <div><dt>Duração</dt><dd class="mono">${t.ate - t.de + 1} meses</dd></div>
      <div><dt>Período</dt><dd class="mono">M${t.de}–M${t.ate} · ${monthDate(t.de)} – ${monthDate(t.ate)}</dd></div>
      <div><dt>Depende de</dt><dd>${t.dep.length ? `<span class="chips">${t.dep.map((d) => `<span class="chip ${d.startsWith('M') ? 'chip--amber' : ''}">${d}</span>`).join('')}</span>` : '—'}</dd></div>
      <div><dt>Condiciona</dt><dd>${dependents.length ? `<span class="chips">${dependents.map((d) => `<span class="chip chip--neutral">${d}</span>`).join('')}</span>` : '—'}</dd></div>
      <div><dt>Entregáveis</dt><dd>${dels.length ? `<ul class="bul">${dels.map((e) => `<li><span class="mono">${e.id}</span> ${esc(e.titulo)} <span class="muted">(${e.data.join(', ')})</span></li>`).join('')}</ul>` : '—'}</dd></div>
      <div><dt>Milestones</dt><dd>${mss.length ? mss.map((m) => `<span class="chip ${m.goNoGo ? 'chip--amber' : 'chip--green'}">${m.id} · ${m.data}</span>`).join(' ') : '—'}</dd></div>
    </dl>`;
}

/* ---------------- Milestones ---------------- */
function milestones() {
  return `
  <div class="ms-line reveal" aria-hidden="true">
    <div class="ms-line__track">
      ${plan.milestones.map((m) => `<span class="ms-line__node${m.goNoGo ? ' is-gate' : ''}" style="left:${(m.mes / M) * 100}%"><span class="mono">${m.id}</span></span>`).join('')}
    </div>
    <div class="ms-line__scale mono"><span>Mês 1 · 03/2027</span><span>Mês 12</span><span>Mês 24 · 02/2029</span></div>
  </div>
  <ol class="ms-grid">
    ${plan.milestones
      .map(
        (m) => `
      <li class="ms-card${m.goNoGo ? ' is-gate' : ''} reveal">
        <div class="ms-card__top">
          <span class="ms-card__id mono">${m.id}</span>
          <span class="ms-card__date mono">${m.data} · Mês ${m.mes}</span>
        </div>
        ${m.goNoGo ? `<span class="chip chip--amber ms-card__gate">${icon('flag', { size: 13 })}DECISÃO GO/NO-GO</span>` : ''}
        <h3>${esc(m.titulo)}</h3>
        <p class="ms-card__ind mono">${esc(m.indicador)}</p>
        <p>${esc(m.descricao)}</p>
        <p class="ms-card__tasks">Fecha: ${m.tarefas.map((t) => `<span class="chip">${t}</span>`).join(' ')}</p>
      </li>`,
      )
      .join('')}
  </ol>`;
}

/* ---------------- Entregáveis ---------------- */
function deliverables() {
  const acts = plan.atividades.map((a) => a.id);
  const types = [...new Set(plan.entregaveis.map((e) => e.tipo))];
  const actOf = (e) => 'A' + e.id.slice(1, 2);
  return `
  <div class="filters" role="group" aria-label="Filtrar entregáveis">
    <div class="filter-group">
      <span class="filter-group__label">Atividade</span>
      <div class="filter-chips" data-filter="act">
        <button class="fchip" type="button" aria-pressed="true" data-v="all">Todas</button>
        ${acts.map((a) => `<button class="fchip" type="button" aria-pressed="false" data-v="${a}"><span class="mono">${a}</span></button>`).join('')}
      </div>
    </div>
    <div class="filter-group">
      <span class="filter-group__label">Tipo</span>
      <div class="filter-chips" data-filter="type">
        <button class="fchip" type="button" aria-pressed="true" data-v="all">Todos</button>
        ${types.map((t) => `<button class="fchip" type="button" aria-pressed="false" data-v="${esc(t)}">${esc(t)}</button>`).join('')}
      </div>
    </div>
  </div>
  <p class="result-count" aria-live="polite" data-del-count>${plan.entregaveis.length} de ${plan.entregaveis.length} entregáveis</p>
  <div class="table-wrap">
    <table class="table table--stack">
      <caption>Lista de entregáveis.</caption>
      <thead><tr><th scope="col">N.º</th><th scope="col">Tarefa</th><th scope="col">Título</th><th scope="col">Data</th><th scope="col">Tipo</th></tr></thead>
      <tbody>
        ${plan.entregaveis
          .map(
            (e) => `<tr data-act="${actOf(e)}" data-type="${esc(e.tipo)}">
              <td class="id" data-label="N.º">${e.id}</td>
              <td class="mono" data-label="Tarefa">${e.tarefa.join(', ')}</td>
              <td data-label="Título">${esc(e.titulo)}</td>
              <td class="num" data-label="Data">${e.data.join('<br>')}</td>
              <td data-label="Tipo"><span class="chip chip--neutral">${esc(e.tipo)}</span></td>
            </tr>`,
          )
          .join('')}
      </tbody>
    </table>
  </div>
  <p class="empty-state" hidden data-del-empty>Nenhum entregável corresponde aos filtros. <button type="button" class="linkish" data-del-reset>Limpar filtros</button></p>`;
}

/* ---------------- Orçamento ---------------- */
const CSSCOL = { equip: '#2747E8', indiretos: '#D6CCBD', rh: '#FF6B4A', outras: '#8D96B8', mat: '#F5B400', eventos: '#14161A' };

function chartRubricas() {
  const rows = [...budget.rubricas].sort((a, b) => b.total - a.total);
  const max = rows[0].total;
  return `
  <figure class="chart">
    <figcaption class="chart__cap"><span class="eyebrow">Gráfico 1</span><strong>Distribuição por rubrica</strong><span class="muted">Total ${eur(budget.total)}</span></figcaption>
    <ul class="hbar" aria-label="Distribuição do orçamento por rubrica">
      ${rows
        .map(
          (r) => `
        <li class="hbar__row">
          <span class="hbar__label">${esc(r.nome)}</span>
          <span class="hbar__track"><span class="hbar__fill${r.indireto ? ' is-hatch' : ''}" style="--w:${((r.total / max) * 100).toFixed(2)}%;--c:${CSSCOL[r.id]}"></span></span>
          <span class="hbar__val mono">${eur(r.total)} <span class="muted">${pct(r.total, budget.total)}</span></span>
        </li>`,
        )
        .join('')}
    </ul>
  </figure>`;
}

function chartAnos() {
  const order = ['equip', 'rh', 'outras', 'mat', 'eventos', 'indiretos'];
  const byId = Object.fromEntries(budget.rubricas.map((r) => [r.id, r]));
  const max = budget.anos[0].valor;
  const bar = (key, total) => {
    if (!total) return `<span class="sbar__track"><span class="sbar__zero mono">0 €</span></span>`;
    return `<span class="sbar__track"><span class="sbar__fill" style="width:${((total / max) * 100).toFixed(2)}%">${order
      .map((id) => {
        const v = byId[id][key];
        return `<span class="sbar__seg${id === 'indiretos' ? ' is-hatch' : ''}" style="flex:${v};--c:${CSSCOL[id]}" title="${esc(byId[id].nome)}: ${eur(v)}"></span>`;
      })
      .join('')}</span></span>`;
  };
  return `
  <figure class="chart">
    <figcaption class="chart__cap"><span class="eyebrow">Gráfico 2</span><strong>Ano 1 vs. Ano 2</strong><span class="muted">Composição por rubrica</span></figcaption>
    <ul class="sbar" aria-label="Despesa por ano">
      ${budget.anos
        .map(
          (a, i) => `
        <li class="sbar__row">
          <span class="sbar__label"><strong>${esc(a.rotulo)}</strong><span class="muted mono">${esc(a.periodo)}</span></span>
          ${bar(i === 0 ? 'ano1' : 'ano2', i < 2 ? a.valor : 0)}
          <span class="sbar__val mono">${eur(a.valor)} <span class="muted">${a.pct} %</span></span>
        </li>`,
        )
        .join('')}
    </ul>
    <ul class="legend">
      ${order.map((id) => `<li><i style="--c:${CSSCOL[id]}" class="${id === 'indiretos' ? 'is-hatch' : ''}"></i>${esc(byId[id].nome)}</li>`).join('')}
    </ul>
  </figure>`;
}

function tableResumo() {
  const r = (x, cls = '') =>
    `<tr class="${cls}"><td data-label="Rubrica">${esc(x.nome)}${x.descricao ? `<span class="desc">${esc(x.descricao)}</span>` : ''}</td><td class="num" data-label="Ano 1">${eur(x.ano1)}</td><td class="num" data-label="Ano 2">${eur(x.ano2)}</td><td class="num" data-label="Ano 3">–</td><td class="num" data-label="Total"><strong>${eur(x.total)}</strong></td></tr>`;
  const diretas = budget.rubricas.filter((x) => !x.indireto);
  const ind = budget.rubricas.find((x) => x.indireto);
  return `
  <div class="table-wrap"><table class="table table--stack">
    <caption>Quadro resumo do orçamento por rubrica e ano (euros). O projeto tem 24 meses, pelo que não há despesa no ano 3.</caption>
    <thead><tr><th scope="col">Rubrica de despesa</th><th scope="col" class="num">Ano 1</th><th scope="col" class="num">Ano 2</th><th scope="col" class="num">Ano 3</th><th scope="col" class="num">Total</th></tr></thead>
    <tbody>
      ${diretas.map((x) => r(x)).join('')}
      ${r({ nome: 'Subtotal (Despesas Elegíveis Diretas)', ...budget.subtotalDiretas }, 'is-sub')}
      ${r({ ...ind, descricao: '' })}
      ${r({ nome: 'TOTAL GERAL DO PROJETO', ...budget.totalGeral }, 'is-total')}
    </tbody>
  </table></div>`;
}

function tableRH() {
  const rh = budget.recursosHumanos;
  return `
  <div class="table-wrap"><table class="table table--stack">
    <caption>Recursos humanos (custo mensal com encargos da entidade empregadora).</caption>
    <thead><tr><th scope="col">Perfil</th><th scope="col">Tarefas</th><th scope="col">Meses</th><th scope="col" class="num">PM</th><th scope="col" class="num">€/mês</th><th scope="col" class="num">Total</th></tr></thead>
    <tbody>
      ${rh.perfis
        .map(
          (p) => `<tr><td data-label="Perfil">${esc(p.perfil)}</td><td class="mono" data-label="Tarefas">${esc(p.tarefas)}</td><td class="mono" data-label="Meses">${esc(p.meses)}</td><td class="num" data-label="PM">${p.pm}</td><td class="num" data-label="€/mês">${eur(p.mensal)}</td><td class="num" data-label="Total">${eur(p.total)}</td></tr>`,
        )
        .join('')}
      <tr class="is-total"><td data-label="Total">Total · ${rh.perfis.length} perfis</td><td></td><td></td><td class="num" data-label="PM">${rh.totalPM}</td><td></td><td class="num" data-label="Total">${eur(rh.total)}</td></tr>
    </tbody>
  </table></div>`;
}

function tableEquip() {
  const eq = wf.celula.equipamentos;
  return `
  <div class="table-wrap"><table class="table table--stack">
    <caption>Equipamento (valores de mercado estimados, a confirmar por cotação).</caption>
    <thead><tr><th scope="col">Equipamento</th><th scope="col">Tarefas</th><th scope="col" class="num">Valor</th><th scope="col" class="num">% equip.</th></tr></thead>
    <tbody>
      ${eq.map((e) => `<tr><td data-label="Equipamento">${esc(e.nome)}<span class="desc">${esc(e.classe)}</span></td><td class="mono" data-label="Tarefas">${e.tarefas.join(', ')}</td><td class="num" data-label="Valor">${eur(e.valor)}</td><td class="num" data-label="% equip.">${pct(e.valor, wf.celula.total)}</td></tr>`).join('')}
      <tr class="is-total"><td data-label="Total">Total · ${eq.length} itens</td><td></td><td class="num" data-label="Valor">${eur(wf.celula.total)}</td><td class="num">100 %</td></tr>
    </tbody>
  </table></div>`;
}

function fundamentacao() {
  const s = budget.sustentabilidade;
  return `
  <div class="fund">
    ${budget.fundamentacao
      .map(
        (f) => `
      <details class="fund__item">
        <summary><span>${esc(f.rubrica)}</span><span class="mono">${eur(f.total)}</span>${icon('chevron-down', { size: 18, cls: 'fund__chev' })}</summary>
        <div class="fund__body">
          <p>${txt(f.texto)}</p>
          ${f.itens.length ? `<ul class="fund__list">${f.itens.map((i) => `<li><span>${esc(i.item)}</span><span class="mono">${eur(i.valor)}</span></li>`).join('')}</ul>` : ''}
        </div>
      </details>`,
      )
      .join('')}
  </div>
  <h3 class="sub-title" style="margin-top:var(--s6)">${icon('recycle', { size: 20 })}${esc(s.titulo)}</h3>
  <p style="margin-bottom:var(--s4)">${esc(s.intro)}</p>
  <div class="grid grid--4">
    ${s.pilares.map((p) => `<div class="card card--flat"><span class="icon-badge icon-badge--green">${icon(p.icone, { size: 20 })}</span><h4 style="margin:var(--s3) 0 var(--s1)">${esc(p.titulo)}</h4><p style="font-size:.92rem">${esc(p.texto)}</p></div>`).join('')}
  </div>`;
}

function budgetDash() {
  const tabs = [
    { id: 'resumo', label: 'Resumo orçamental', html: tableResumo() },
    { id: 'rh', label: `Recursos Humanos — ${budget.recursosHumanos.totalPM} PM / 9 perfis`, html: tableRH() },
    { id: 'equip', label: 'Equipamento — 10 itens', html: tableEquip() },
    { id: 'fund', label: 'Fundamentação & Sustentabilidade', html: fundamentacao() },
  ];
  return `
  <div class="bkpis reveal">
    <div class="bkpi bkpi--main"><span class="bkpi__l">Orçamento total</span><span class="bkpi__v mono">${eur(budget.total)}</span><span class="bkpi__d">Dentro do intervalo de ${esc(budget.limitePrograma)} do programa</span></div>
    <div class="bkpi"><span class="bkpi__l">Despesas elegíveis diretas</span><span class="bkpi__v mono">${eur(budget.diretas)}</span></div>
    <div class="bkpi"><span class="bkpi__l">Custos indiretos (25 %)</span><span class="bkpi__v mono">${eur(budget.indiretos.valor)}</span></div>
    <div class="bkpi"><span class="bkpi__l">Ano 1 · Ano 2 · Ano 3</span><span class="bkpi__v mono">82 % · 18 % · 0 %</span></div>
  </div>
  <svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#F3EEE6"/><rect width="2" height="6" fill="#B9AE9C"/></pattern></defs></svg>
  <div class="charts reveal">
    ${chartRubricas()}
    ${chartAnos()}
  </div>
  <div class="callout reveal" style="margin-top:var(--s5)">${icon('info', { size: 20 })}<p>${esc(budget.callout)}</p></div>
  <details class="more reveal"><summary>Ver as tabelas do orçamento (RH, equipamento, fundamentação)<span class="more__hint">detalhe</span></summary><div class="more__body">
  <div class="budget-tabs">
    <div class="tablist" role="tablist" aria-label="Tabelas de orçamento">
      ${tabs.map((t, i) => `<button class="tab" role="tab" id="btab-${t.id}" aria-controls="bpanel-${t.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${esc(t.label)}</button>`).join('')}
    </div>
    ${tabs.map((t, i) => `<div class="tabpanel" role="tabpanel" id="bpanel-${t.id}" aria-labelledby="btab-${t.id}" tabindex="0" ${i ? 'hidden' : ''}>${t.html}</div>`).join('')}
  </div></div></details>`;
}

/* ---------------- Página ---------------- */
export function render() {
  return `
  ${pageHero({
    num: '03',
    title: 'Plano & Orçamento',
    crumbs: ['Plano & Orçamento'],
    lead: `24 meses (${plan.anos[0].periodo.split(' – ')[0]} – ${plan.anos[1].periodo.split(' – ')[1]}), 4 metas e ${eur(budget.total)} — com dois pontos de decisão go/no-go antes de avançar.`,
    chips: [
      { id: 'milestones', label: 'As metas' },
      { id: 'cronograma', label: 'Cronograma' },
      { id: 'orcamento', label: 'Orçamento' },
    ],
  })}
  <section class="section" aria-labelledby="milestones">
    <div class="container">
      ${sectionHead({ eyebrow: 'As metas', title: 'Quatro fases, quatro metas.', id: 'milestones', lead: 'Cada fase termina num milestone verificável. Nos meses 12 e 18 decide-se se o projeto avança (go/no-go).' })}
      <ol class="phases reveal">
        ${plan.fases.map((f) => `<li><span class="mono phases__n">(${f.n})</span><strong>${esc(f.titulo)}</strong><span class="muted mono">Meses ${esc(f.meses)}</span></li>`).join('')}
      </ol>
      ${milestones()}
    </div>
  </section>
  <section class="section section--alt" aria-labelledby="cronograma">
    <div class="container">
      ${sectionHead({ eyebrow: 'O cronograma', title: '6 atividades a correr em paralelo.', id: 'cronograma', lead: 'Plataforma digital e célula física são desenvolvidas ao mesmo tempo e só se juntam depois do mês 12. Toque numa barra para ver a tarefa.' })}
      ${gantt()}
      <details class="more reveal"><summary>Ver os ${plan.entregaveis.length} entregáveis<span class="more__hint">detalhe</span></summary><div class="more__body">${deliverables()}</div></details>
      <details class="more reveal"><summary>Como o projeto é gerido<span class="more__hint">ver</span></summary><div class="more__body"><p>${esc(plan.gestao)}</p></div></details>
    </div>
  </section>
  <section class="section" aria-labelledby="orcamento">
    <div class="container">
      ${sectionHead({ eyebrow: 'O orçamento', title: `${eur(budget.total)}, investidos sobretudo na célula.`, id: 'orcamento', lead: 'Cerca de 74 % das despesas diretas são equipamento: a célula piloto continua a funcionar depois do projeto e é a base física do CFI.' })}
      ${budgetDash()}
    </div>
  </section>`;
}

export function mount(root) {
  /* Gantt */
  const detail = root.querySelector('[data-task-detail]');
  let pinned = null;
  const setActive = (id) => root.querySelectorAll('.g-bar').forEach((b) => b.classList.toggle('is-active', b.dataset.task === id));
  root.querySelectorAll('.g-bar').forEach((b) => {
    const id = b.dataset.task;
    b.addEventListener('click', () => {
      pinned = id;
      setActive(id);
      detail.innerHTML = taskDetail(id);
    });
    b.addEventListener('mouseenter', () => (detail.innerHTML = taskDetail(id)));
    b.addEventListener('focus', () => (detail.innerHTML = taskDetail(id)));
    b.addEventListener('mouseleave', () => (detail.innerHTML = taskDetail(pinned)));
  });
  const critBtn = root.querySelector('[data-crit]');
  const gEl = root.querySelector('.gantt');
  const critPath = root.querySelector('[data-crit-path]');
  critBtn.addEventListener('click', () => {
    const on = critBtn.getAttribute('aria-pressed') !== 'true';
    critBtn.setAttribute('aria-pressed', on);
    gEl.classList.toggle('show-crit', on);
    critPath.hidden = !on;
  });

  /* Entregáveis */
  const state = { act: 'all', type: 'all' };
  const rows = root.querySelectorAll('tbody tr[data-act]');
  const count = root.querySelector('[data-del-count]');
  const empty = root.querySelector('[data-del-empty]');
  const apply = () => {
    let n = 0;
    rows.forEach((r) => {
      const on = (state.act === 'all' || r.dataset.act === state.act) && (state.type === 'all' || r.dataset.type === state.type);
      r.hidden = !on;
      if (on) n++;
    });
    count.textContent = `${n} de ${rows.length} entregáveis`;
    empty.hidden = n > 0;
  };
  root.querySelectorAll('[data-filter]').forEach((g) => {
    g.addEventListener('click', (e) => {
      const b = e.target.closest('.fchip');
      if (!b) return;
      state[g.dataset.filter] = b.dataset.v;
      g.querySelectorAll('.fchip').forEach((c) => c.setAttribute('aria-pressed', c === b));
      apply();
    });
  });
  root.querySelector('[data-del-reset]').addEventListener('click', () => {
    state.act = state.type = 'all';
    root.querySelectorAll('[data-filter] .fchip').forEach((c) => c.setAttribute('aria-pressed', c.dataset.v === 'all'));
    apply();
  });

  /* Orçamento */
  initTabs(root.querySelector('.budget-tabs .tablist'));
}
