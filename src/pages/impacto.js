// 04 · Impacto & Ética
import d from '../content/impact_ethics_risks.json';
import { esc, txt, icon, sectionHead, pageHero } from '../lib/util.js';

const R = d.riscos;
const lvl = (v, arr) => arr.indexOf(v); // 0 baixa/o · 1 média/o · 2 alta/o
const sev = (p, i) => p + i; // 0–4
const sevClass = (s) => (s >= 3 ? 'hi' : s === 2 ? 'mid' : 'lo');
const chipFor = (v) => (/Alt/.test(v) ? 'chip--crimson' : /Méd/.test(v) ? 'chip--amber' : 'chip--green');

function matrix() {
  const cells = [];
  for (let p = 2; p >= 0; p--) {
    for (let i = 0; i <= 2; i++) {
      const items = R.itens.filter((r) => lvl(r.p, R.niveisP) === p && lvl(r.i, R.niveisI) === i);
      const label = `Probabilidade ${R.niveisP[p]}, impacto ${R.niveisI[i]}: ${items.length} risco${items.length === 1 ? '' : 's'}`;
      cells.push(`
        <button type="button" class="rm__cell rm__cell--${sevClass(sev(p, i))}" data-p="${R.niveisP[p]}" data-i="${R.niveisI[i]}" aria-pressed="false" aria-label="${label}" ${items.length ? '' : 'disabled'}>
          ${items.length ? `<span class="rm__count mono">${items.length}</span><span class="rm__ids mono">${items.map((r) => r.id).join(' ')}</span>` : '<span class="rm__none">—</span>'}
        </button>`);
    }
  }
  return `
  <div class="rm reveal">
    <div class="rm__ylab" aria-hidden="true">Probabilidade →</div>
    <div class="rm__yticks mono" aria-hidden="true">${[...R.niveisP].reverse().map((x) => `<span>${x}</span>`).join('')}</div>
    <div class="rm__grid" role="group" aria-label="Matriz probabilidade × impacto — clique numa célula para filtrar">${cells.join('')}</div>
    <div></div><div></div>
    <div class="rm__xticks mono" aria-hidden="true">${R.niveisI.map((x) => `<span>${x}</span>`).join('')}</div>
    <div></div><div></div>
    <div class="rm__xlab" aria-hidden="true">Impacto →</div>
  </div>
  <p class="rm__legend"><span><i class="rm-l rm-l--lo"></i>Baixo</span><span><i class="rm-l rm-l--mid"></i>Moderado</span><span><i class="rm-l rm-l--hi"></i>Elevado</span></p>`;
}

function riskTable() {
  return `
  <div class="rt-bar">
    <p class="result-count" aria-live="polite" data-risk-count>${R.itens.length} riscos</p>
    <button type="button" class="btn btn--ghost btn--sm" data-risk-reset hidden>${icon('x', { size: 16 })}Mostrar todos</button>
  </div>
  <div class="table-wrap">
    <table class="table table--stack">
      <caption>Tabela 1 — Principais riscos do projeto e planos de contingência (${esc(R.legenda)})</caption>
      <thead><tr><th scope="col">#</th><th scope="col">Risco</th><th scope="col">Ativ.</th><th scope="col">P</th><th scope="col">I</th><th scope="col">Plano de contingência</th></tr></thead>
      <tbody>
        ${R.itens
          .map(
            (r) => `<tr data-p="${r.p}" data-i="${r.i}">
            <td class="id" data-label="#">${r.id}</td>
            <td data-label="Risco"><strong style="color:var(--ink-900);font-weight:500">${esc(r.risco)}</strong></td>
            <td class="mono" data-label="Atividade">${esc(r.atividade)}</td>
            <td data-label="Probabilidade"><span class="chip ${chipFor(r.p)}">${esc(r.p)}</span></td>
            <td data-label="Impacto"><span class="chip ${chipFor(r.i)}">${esc(r.i)}</span></td>
            <td data-label="Contingência">${txt(r.contingencia)}</td>
          </tr>`,
          )
          .join('')}
      </tbody>
    </table>
  </div>`;
}

export function render() {
  return `
  ${pageHero({
    num: '04',
    title: 'Impacto & Ética',
    crumbs: ['Impacto & Ética'],
    lead: d.impacto.intro,
    chips: [
      { id: 'impacto', label: 'Impacto a longo prazo' },
      { id: 'inovacao', label: 'Inovação & replicabilidade' },
      { id: 'divulgacao', label: 'Divulgação' },
      { id: 'etica', label: 'Questões éticas' },
      { id: 'riscos', label: 'Matriz de riscos' },
    ],
  })}
  <section class="section" aria-labelledby="impacto">
    <div class="container">
      ${sectionHead({ num: '04.1', eyebrow: 'Secção 4.1', title: 'Impacto a longo prazo & economia circular', id: 'impacto' })}
      <div class="grid grid--4">
        ${d.impacto.pilares
          .map(
            (p, i) => `
          <article class="card pillar reveal">
            <div class="pillar__top"><span class="icon-badge ${i % 2 ? 'icon-badge--green' : ''}">${icon(p.icone, { size: 20 })}</span><span class="mono muted">0${i + 1}</span></div>
            <h3>${esc(p.titulo)}</h3>
            <p>${txt(p.texto)}</p>
          </article>`,
          )
          .join('')}
      </div>
    </div>
  </section>

  <section class="section section--alt" aria-labelledby="inovacao">
    <div class="container">
      ${sectionHead({ num: '04.2', eyebrow: 'Secção 4.2', title: 'Potencial de inovação & replicabilidade', id: 'inovacao', lead: d.inovacao.texto })}
      <div class="innov reveal">
        <div class="innov__col">
          <p class="eyebrow">Integra numa só plataforma</p>
          <ul class="innov__list">${d.inovacao.integra.map((x) => `<li>${icon('check', { size: 16 })}${esc(x)}</li>`).join('')}</ul>
        </div>
        <div class="innov__net" aria-hidden="true">${networkSVG()}</div>
        <div class="innov__col">
          <p class="eyebrow">Públicos</p>
          <ul class="innov__aud">${d.inovacao.publicos.map((p) => `<li><span class="icon-badge">${icon(p.icone, { size: 18 })}</span>${esc(p.titulo)}</li>`).join('')}</ul>
        </div>
      </div>
      <div class="callout callout--green reveal" style="margin-top:var(--s5)">${icon('share-2', { size: 20 })}<p>${esc(d.inovacao.rede)}</p></div>
    </div>
  </section>

  <section class="section" aria-labelledby="divulgacao">
    <div class="container">
      ${sectionHead({ num: '04.3', eyebrow: 'Secção 4.3 · Tabela 8', title: 'Comunicação, divulgação & exploração', id: 'divulgacao', lead: d.divulgacao.intro })}
      <ul class="dissem">
        ${d.divulgacao.metas
          .map(
            (m) => `
          <li class="dissem__item reveal">
            <span class="icon-badge">${icon(m.icone, { size: 18 })}</span>
            <span class="dissem__v mono">${esc(m.valor)}</span>
            <span class="dissem__l">${esc(m.rotulo)}</span>
            <span class="dissem__r mono">${esc(m.ref)}</span>
          </li>`,
          )
          .join('')}
      </ul>
      <p style="margin-top:var(--s5);max-width:75ch">${esc(d.divulgacao.exploracao)}</p>
    </div>
  </section>

  <section class="section section--alt" aria-labelledby="etica">
    <div class="container">
      ${sectionHead({ num: '04.4', eyebrow: 'Secção 1.8', title: 'Questões éticas e salvaguardas', id: 'etica', lead: d.etica.intro })}
      <div class="ethics">
        ${d.etica.itens
          .map(
            (e, i) => `
          <details class="ethic reveal"${i === 0 ? ' open' : ''}>
            <summary>
              <span class="icon-badge ${i < 2 ? 'icon-badge--crimson' : ''}">${icon(e.icone, { size: 20 })}</span>
              <span class="ethic__t">${esc(e.titulo)}</span>
              ${icon('chevron-down', { size: 18, cls: 'ethic__chev' })}
            </summary>
            <div class="ethic__body">
              <p>${txt(e.texto)}</p>
              <p class="ethic__guard">${icon('shield-check', { size: 16 })}<span><strong>Salvaguarda no projeto:</strong> ${txt(e.salvaguarda)}</span></p>
            </div>
          </details>`,
          )
          .join('')}
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="riscos">
    <div class="container">
      ${sectionHead({ num: '04.5', eyebrow: 'Tabela 1', title: 'Matriz de riscos & planos de contingência', id: 'riscos', lead: 'Clique numa célula da matriz para filtrar os riscos correspondentes.' })}
      <div class="risk-layout">
        <div>${matrix()}</div>
        <div>${riskTable()}</div>
      </div>
    </div>
  </section>`;
}

function networkSVG() {
  // Rede descentralizada: hub piloto + nós replicados (ilustrativo)
  const nodes = [
    [60, 40], [200, 30], [250, 120], [210, 210], [70, 200], [20, 120],
  ];
  return `
  <svg viewBox="0 0 270 240" class="net">
    ${nodes.map(([x, y]) => `<line x1="135" y1="120" x2="${x}" y2="${y}" class="net__l"/>`).join('')}
    ${nodes.map(([x, y], i) => `<line x1="${x}" y1="${y}" x2="${nodes[(i + 1) % nodes.length][0]}" y2="${nodes[(i + 1) % nodes.length][1]}" class="net__l net__l--d"/>`).join('')}
    ${nodes.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" class="net__n"/>`).join('')}
    <circle cx="135" cy="120" r="34" class="net__hub"/>
    <text x="135" y="117" text-anchor="middle" class="net__t">CFI</text>
    <text x="135" y="133" text-anchor="middle" class="net__s">piloto</text>
  </svg>`;
}

export function mount(root) {
  const cells = root.querySelectorAll('.rm__cell');
  const rows = root.querySelectorAll('tbody tr[data-p]');
  const count = root.querySelector('[data-risk-count]');
  const reset = root.querySelector('[data-risk-reset]');
  const apply = (p, i) => {
    let n = 0;
    rows.forEach((r) => {
      const on = !p || (r.dataset.p === p && r.dataset.i === i);
      r.hidden = !on;
      if (on) n++;
    });
    cells.forEach((c) => c.setAttribute('aria-pressed', !!p && c.dataset.p === p && c.dataset.i === i));
    count.textContent = p ? `${n} risco${n === 1 ? '' : 's'} · P ${p} × I ${i}` : `${rows.length} riscos`;
    reset.hidden = !p;
  };
  cells.forEach((c) =>
    c.addEventListener('click', () => {
      const same = c.getAttribute('aria-pressed') === 'true';
      same ? apply() : apply(c.dataset.p, c.dataset.i);
    }),
  );
  reset.addEventListener('click', () => apply());
}
