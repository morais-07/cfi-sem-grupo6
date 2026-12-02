// 02 · Fluxo & Célula
import wf from '../content/workflow.json';
import { esc, txt, icon, url, eur, pct, sectionHead, pageHero, mediaFrame, initTabs } from '../lib/util.js';

const refLink = (n) => `<a class="ref" href="${url('equipa/')}#ref-${n}" aria-label="Referência ${n}">[${n}]</a>`;
const list = (arr) => `<ul class="bul">${arr.map((x) => `<li>${txt(x)}</li>`).join('')}</ul>`;
const taskChip = (t) => `<a class="chip" href="${url('plano-orcamento/')}#cronograma" title="Ver no cronograma">${esc(t)}</a>`;

function pipeline() {
  const steps = wf.etapas;
  return `
  <div class="pipe reveal">
    <ol class="pipe__rail" role="tablist" aria-label="Etapas do fluxo CFI">
      ${steps
        .map(
          (s, i) => `
        <li role="presentation" class="pipe__item${s.controloHumano ? ' is-human' : ''}">
          <button class="pipe__step" role="tab" id="etapa-${s.n}" aria-controls="painel-etapa" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">
            <span class="pipe__dot">${icon(s.icone, { size: 20 })}</span>
            <span class="pipe__n mono">${String(s.n).padStart(2, '0')}</span>
            <span class="pipe__t">${esc(s.titulo)}</span>
            ${s.controloHumano ? `<span class="pipe__gate">${icon('shield-check', { size: 13 })}Controlo humano</span>` : ''}
          </button>
        </li>`,
        )
        .join('')}
    </ol>
    <div class="pipe__panel" id="painel-etapa" role="tabpanel" tabindex="0" aria-live="polite"></div>
  </div>`;
}

function stepDetail(s) {
  return `
    <div class="step${s.controloHumano ? ' step--human' : ''}">
      <header class="step__head">
        <div>
          <p class="eyebrow">Etapa ${s.n} de ${wf.etapas.length} · ${esc(s.curto)}</p>
          <h3 class="step__title">${esc(s.titulo)}</h3>
        </div>
        <div class="chips">${s.tarefas.map(taskChip).join('')}</div>
      </header>
      ${s.controloHumano ? `<div class="gate">${icon('shield-check', { size: 22 })}<div><strong>Controlo Humano Obrigatório</strong><span>Nenhuma peça avança para fabrico sem validação CAE e aprovação explícita de um engenheiro. A responsabilidade não é atribuível à IA.</span></div></div>` : ''}
      <p class="step__desc">${txt(s.descricao)}</p>
      <div class="step__grid">
        <section class="step__block"><h4>${icon('arrow-down', { size: 16 })}Entradas</h4>${list(s.entradas)}</section>
        <section class="step__block"><h4>${icon('cpu', { size: 16 })}Tecnologias / Ferramentas</h4>${list(s.tecnologias)}</section>
        <section class="step__block"><h4>${icon('arrow-right', { size: 16 })}Saídas</h4>${list(s.saidas)}</section>
      </div>
      <div class="roles">
        <div class="role role--ai"><h4>${icon('brain-circuit', { size: 16 })}Papel da IA</h4><p>${s.papelIA === '—' ? '<span class="muted">Sem intervenção da IA nesta etapa.</span>' : txt(s.papelIA)}</p></div>
        <div class="role role--eng"><h4>${icon('user-check', { size: 16 })}Papel do Engenheiro</h4><p>${txt(s.papelEngenheiro)}</p></div>
      </div>
      <div class="step__nav no-print">
        <button class="btn btn--ghost btn--sm" type="button" data-step-go="${s.n - 2}" ${s.n === 1 ? 'disabled hidden' : ''}>← Etapa anterior</button>
        <button class="btn btn--secondary btn--sm" type="button" data-step-go="${s.n}" ${s.n === wf.etapas.length ? 'disabled hidden' : ''}>Etapa seguinte →</button>
      </div>
    </div>`;
}

function cell() {
  const c = wf.celula;
  const catName = Object.fromEntries(c.categorias.map((k) => [k.id, k.nome]));
  const counts = Object.fromEntries(c.categorias.map((k) => [k.id, c.equipamentos.filter((e) => e.categoria === k.id).length]));
  return `
  <div class="cell-summary reveal">
    <div><span class="cell-summary__v mono">${eur(c.total)}</span><span class="cell-summary__l">Equipamento (Tabela 7)</span></div>
    <div><span class="cell-summary__v mono">${c.equipamentos.length}</span><span class="cell-summary__l">Itens de infraestrutura</span></div>
    <div><span class="cell-summary__v mono">≈ 74 %</span><span class="cell-summary__l">Das despesas diretas</span></div>
    <div><span class="cell-summary__v mono">T4.1</span><span class="cell-summary__l">Aquisição e comissionamento · meses 5–12</span></div>
  </div>
  <div class="filters" role="group" aria-label="Filtrar equipamentos por categoria">
    <div class="filter-group">
      <span class="filter-group__label">Categoria</span>
      <div class="filter-chips">
        <button class="fchip" type="button" aria-pressed="true" data-cat="all">Todos <span class="mono">${c.equipamentos.length}</span></button>
        ${c.categorias.map((k) => `<button class="fchip" type="button" aria-pressed="false" data-cat="${k.id}">${esc(k.nome)} <span class="mono">${counts[k.id]}</span></button>`).join('')}
      </div>
    </div>
  </div>
  <p class="result-count" aria-live="polite" data-eq-count>${c.equipamentos.length} de ${c.equipamentos.length} itens · ${eur(c.total)}</p>
  <div class="eq-grid">
    ${c.equipamentos
      .map(
        (e) => `
      <article class="eq${e.imagem ? ' eq--feature' : ''}" data-cat="${e.categoria}" data-val="${e.valor}">
        ${e.imagem ? `<div class="eq__media">${mediaFrame({ ...e.imagem, ratio: '4 / 3' })}</div>` : ''}
        <div class="eq__body">
          <div class="eq__top">
            <span class="chip chip--neutral">${esc(catName[e.categoria])}</span>
            <span class="eq__val mono">${eur(e.valor)}</span>
          </div>
          <h3 class="eq__name">${esc(e.nome)}</h3>
          <p class="eq__class">${esc(e.classe)}</p>
          <div class="eq__bar" role="img" aria-label="${pct(e.valor, c.total)} do equipamento"><span style="width:${((e.valor / c.total) * 100).toFixed(2)}%"></span></div>
          <p class="eq__share mono">${pct(e.valor, c.total)} do equipamento</p>
          <p class="eq__role">${txt(e.papel)}</p>
          <div class="chips">${e.tarefas.map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</div>
        </div>
      </article>`,
      )
      .join('')}
  </div>
  <div class="render-slot reveal">
    ${mediaFrame({ src: c.renders.src, alt: c.renders.alt, dim: c.renders.dim, ratio: '16 / 6' })}
    <p class="render-slot__note">${txt(c.renders.nota)}</p>
  </div>`;
}

function sota() {
  const s = wf.estadoArte;
  const m = s.matriz;
  const cellIcon = (v) =>
    v === true
      ? `<span class="mx mx--yes">${icon('check', { size: 18 })}<span class="sr-only">${m.legenda.true}</span></span>`
      : v === false
        ? `<span class="mx mx--no">${icon('minus', { size: 18 })}<span class="sr-only">${m.legenda.false}</span></span>`
        : `<span class="mx mx--na" aria-label="${m.legenda.null}">n/a</span>`;
  return `
  <div class="sota-grid">
    ${s.cartoes
      .map(
        (c) => `
      <article class="card sota reveal">
        <p class="eyebrow">${esc(c.eixo)}</p>
        <h3>${esc(c.titulo)} ${c.refs.map(refLink).join('')}</h3>
        <p class="sota__metric mono">${esc(c.metrica)}</p>
        <p>${txt(c.texto)}</p>
      </article>`,
      )
      .join('')}
  </div>
  <h3 class="sub-title" style="margin-top:var(--s7)">${icon('layers', { size: 20 })}Matriz comparativa — a lacuna de integração</h3>
  <div class="table-wrap reveal">
    <table class="table matrix">
      <caption>${esc(m.nota)} Legenda: ✓ ${esc(m.legenda.true)} · — ${esc(m.legenda.false)} · n/a ${esc(m.legenda.null)}.</caption>
      <thead><tr><th scope="col">Capacidade</th>${m.colunas.map((c, i) => `<th scope="col" class="${i === m.colunas.length - 1 ? 'is-cfi' : ''}">${esc(c)}</th>`).join('')}</tr></thead>
      <tbody>
        ${m.linhas
          .map(
            (l) => `<tr><th scope="row">${esc(l.capacidade)}</th>${l.valores.map((v, i) => `<td class="${i === l.valores.length - 1 ? 'is-cfi' : ''}">${cellIcon(v)}</td>`).join('')}</tr>`,
          )
          .join('')}
      </tbody>
    </table>
  </div>
  <p style="margin-top:var(--s4)">${txt(s.pendente)}</p>`;
}

export function render() {
  return `
  ${pageHero({
    num: '02',
    title: 'Fluxo & Célula',
    crumbs: ['Fluxo & Célula'],
    lead: wf.intro,
    chips: [
      { id: 'fluxo', label: 'Fluxo em 7 etapas' },
      { id: 'celula', label: 'Célula de fabrico híbrido' },
      { id: 'estado-arte', label: 'Estado da arte' },
    ],
  })}
  <section class="section" aria-labelledby="fluxo">
    <div class="container">
      ${sectionHead({ num: '02.1', eyebrow: 'Figura 1 · Resumo visual', title: 'Fluxo CFI em 7 etapas', id: 'fluxo', lead: 'Selecione uma etapa para ver entradas, ferramentas, saídas, a divisão de papéis entre IA e engenheiro e as tarefas do plano de trabalhos associadas.' })}
      ${pipeline()}
    </div>
  </section>
  <section class="section section--alt" aria-labelledby="celula">
    <div class="container">
      ${sectionHead({ num: '02.2', eyebrow: 'Tabela 7 · Equipamento', title: wf.celula.titulo, id: 'celula', lead: wf.celula.intro })}
      ${cell()}
    </div>
  </section>
  <section class="section" aria-labelledby="estado-arte">
    <div class="container">
      ${sectionHead({ num: '02.3', eyebrow: 'Poster Ag3 · Referências [1]–[8]', title: wf.estadoArte.titulo, id: 'estado-arte', lead: wf.estadoArte.intro })}
      ${sota()}
    </div>
  </section>`;
}

export function mount(root) {
  // Stepper
  const panel = root.querySelector('#painel-etapa');
  const tabsApi = initTabs(root.querySelector('.pipe__rail'), (tab) => {
    const i = [...tab.parentElement.parentElement.children].indexOf(tab.parentElement);
    panel.innerHTML = stepDetail(wf.etapas[i]);
    panel.setAttribute('aria-labelledby', tab.id);
    root.querySelectorAll('.pipe__item').forEach((li, j) => li.classList.toggle('is-done', j < i));
  });
  panel.addEventListener('click', (e) => {
    const b = e.target.closest('[data-step-go]');
    if (!b) return;
    const i = +b.dataset.stepGo;
    tabsApi.select(i);
    root.querySelector(`#etapa-${i + 1}`).focus();
  });
  const m = location.hash.match(/^#etapa-(\d)$/);
  tabsApi.select(m ? Math.min(+m[1], wf.etapas.length) - 1 : 0);

  // Filtro de equipamentos
  const chips = root.querySelectorAll('[data-cat]');
  const cards = root.querySelectorAll('.eq');
  const count = root.querySelector('[data-eq-count]');
  root.querySelector('.filter-chips').addEventListener('click', (e) => {
    const b = e.target.closest('.fchip');
    if (!b) return;
    const cat = b.dataset.cat;
    chips.forEach((c) => c.matches('.fchip') && c.setAttribute('aria-pressed', c === b));
    let n = 0, sum = 0;
    cards.forEach((card) => {
      const on = cat === 'all' || card.dataset.cat === cat;
      card.hidden = !on;
      if (on) {
        n++;
        sum += +card.dataset.val;
      }
    });
    count.textContent = `${n} de ${cards.length} itens · ${eur(sum)}`;
  });
}
