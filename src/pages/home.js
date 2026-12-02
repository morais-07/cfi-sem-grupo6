// 01 · Visão Geral (página executiva)
import ov from '../content/overview.json';
import wf from '../content/workflow.json';
import { esc, txt, icon, url, sectionHead, initTabs } from '../lib/util.js';

const SHORT = ['Necessidade', 'IA adapta', 'CAD + CAE', 'CAM', 'Fabrico híbrido', 'Inspeção 3D', 'Peça final'];

/** Esquema SVG interativo do ciclo CFI (7 etapas em torno do núcleo). */
function loopSVG() {
  const W = 740, H = 600, cx = 370, cy = 296, R = 212, r = 30;
  const steps = wf.etapas;
  const n = steps.length;
  const pos = steps.map((_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    return { a, x: cx + R * Math.cos(a), y: cy + R * Math.sin(a) };
  });
  // arcos entre nós consecutivos (sem sobrepor os círculos)
  const gap = (r + 9) / R;
  const arcs = pos
    .map((p, i) => {
      const a0 = p.a + gap;
      const a1 = pos[(i + 1) % n].a + (i + 1 === n ? 2 * Math.PI : 0) - gap;
      const x0 = cx + R * Math.cos(a0), y0 = cy + R * Math.sin(a0);
      const x1 = cx + R * Math.cos(a1), y1 = cy + R * Math.sin(a1);
      return `<path class="loop__arc" d="M${x0.toFixed(1)} ${y0.toFixed(1)} A${R} ${R} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" marker-end="url(#seta)"/>`;
    })
    .join('');
  const nodes = steps
    .map((s, i) => {
      const { x, y, a } = pos[i];
      const lx = cx + (R + r + 22) * Math.cos(a);
      const ly = cy + (R + r + 22) * Math.sin(a);
      const c = Math.cos(a);
      const anchor = Math.abs(c) < 0.25 ? 'middle' : c > 0 ? 'start' : 'end';
      const dy = Math.sin(a) < -0.6 ? -4 : Math.sin(a) > 0.6 ? 14 : 5;
      const human = s.controloHumano;
      return `
      <a class="loop__node${human ? ' is-human' : ''}" href="${url('tecnologia/')}#etapa-${s.n}" data-step="${i}"
         aria-label="Etapa ${s.n}: ${esc(s.titulo)}${human ? ' — controlo humano obrigatório' : ''}">
        <circle class="loop__halo" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r + 8}"/>
        <circle class="loop__dot" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>
        <text class="loop__n" x="${x.toFixed(1)}" y="${(y + 6).toFixed(1)}" text-anchor="middle">${s.n}</text>
        <text class="loop__label" x="${lx.toFixed(1)}" y="${(ly + dy).toFixed(1)}" text-anchor="${anchor}">${esc(SHORT[i])}</text>
        ${human ? `<g transform="translate(${(x + r * 0.62).toFixed(1)} ${(y - r * 0.95).toFixed(1)})"><circle r="11" class="loop__shield-bg"/><path class="loop__shield" d="M0 -6 L5 -4 V0.5 C5 3.5 2.6 5.4 0 6.4 C-2.6 5.4 -5 3.5 -5 0.5 V-4 Z"/></g>` : ''}
      </a>`;
    })
    .join('');

  return `
  <svg class="loop" viewBox="0 0 ${W} ${H}" role="group" aria-labelledby="loop-title loop-desc">
    <title id="loop-title">Fluxo do Centro de Fabrico Inteligente</title>
    <desc id="loop-desc">Ciclo de 7 etapas: necessidade do utilizador, adaptação do projeto por IA, validação de engenharia CAD e CAE com aprovação humana obrigatória, planeamento CAM, fabrico híbrido, inspeção 3D e peça final verificada.</desc>
    <defs>
      <marker id="seta" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M1 1 L8 5 L1 9" fill="none" stroke="#2A7488" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      </marker>
      <radialGradient id="hubg" cx="50%" cy="40%" r="65%">
        <stop offset="0" stop-color="#155E70"/><stop offset="1" stop-color="#0C3B4E"/>
      </radialGradient>
    </defs>
    <circle class="loop__orbit" cx="${cx}" cy="${cy}" r="${R - 58}"/>
    <circle class="loop__orbit loop__orbit--outer" cx="${cx}" cy="${cy}" r="${R + 58}"/>
    ${arcs}
    <g class="loop__hub">
      <circle cx="${cx}" cy="${cy}" r="104" fill="url(#hubg)"/>
      <circle cx="${cx}" cy="${cy}" r="104" fill="none" stroke="#A3E635" stroke-opacity=".35" stroke-width="1"/>
      <text x="${cx}" y="${cy - 30}" text-anchor="middle" class="loop__hub-acr">CFI</text>
      <text x="${cx}" y="${cy + 2}" text-anchor="middle" class="loop__hub-t">Centro de Fabrico</text>
      <text x="${cx}" y="${cy + 22}" text-anchor="middle" class="loop__hub-t">Inteligente</text>
      <rect x="${cx - 26}" y="${cy + 36}" width="52" height="3" rx="1.5" fill="#84CC16"/>
      <text x="${cx}" y="${cy + 60}" text-anchor="middle" class="loop__hub-s">IA + célula híbrida</text>
    </g>
    ${nodes}
  </svg>`;
}

export function render() {
  const h = ov.hero;
  const res = ov.resumo;
  return `
  <section class="hero blueprint">
    <div class="container hero__grid">
      <div class="hero__copy">
        <p class="hero__eyebrow">${esc(h.eyebrow)}</p>
        <h1 class="hero__title">${esc(h.titulo)} <span class="hero__acr">(${esc(h.acronimo)})</span></h1>
        <p class="hero__en">${esc(ov.projeto.tituloEN)}</p>
        <p class="hero__lead">${esc(h.proposta)}</p>
        <div class="hero__ctas">
          <a class="btn btn--primary" href="${url(h.ctaPrimario.href)}">${esc(h.ctaPrimario.label)}${icon('arrow-right', { size: 18 })}</a>
          <a class="btn btn--secondary" href="${url(h.ctaSecundario.href)}">${esc(h.ctaSecundario.label)}</a>
          <a class="btn btn--ghost" href="${url(h.ctaPoster.href)}" download>${icon('download', { size: 18 })}${esc(h.ctaPoster.label)}</a>
        </div>
        <p class="hero__note">${icon('shield-check', { size: 18 })}<span><strong>Controlo humano obrigatório:</strong> a IA adapta projetos-base concebidos por engenheiros; nenhuma peça é fabricada sem validação CAE e aprovação de engenharia.</span></p>
      </div>
      <div class="hero__visual">
        ${loopSVG()}
        <p class="loop__caption" aria-live="polite"><span class="mono">7 etapas</span> · selecione uma etapa para ver o detalhe</p>
      </div>
    </div>
  </section>

  <section class="kpis" aria-label="Indicadores-chave">
    <div class="container">
      <dl class="kpi-strip">
        ${ov.kpis
          .map(
            (k) => `
          <div class="kpi reveal">
            <dt class="kpi__label">${esc(k.rotulo)}</dt>
            <dd class="kpi__value">${esc(k.valor)}</dd>
            <dd class="kpi__detail">${esc(k.detalhe)}</dd>
          </div>`,
          )
          .join('')}
      </dl>
    </div>
  </section>

  <section class="section" aria-labelledby="pls-title">
    <div class="container">
      ${sectionHead({ num: '01.1', eyebrow: 'Enquadramento', title: 'Problema → Lacuna → Solução', id: 'pls-title', lead: 'As capacidades tecnológicas já existem. O que falta é integrá-las num local acessível, com engenharia responsável em cada decisão.' })}
      <ol class="pls">
        ${ov.problemaLacunaSolucao
          .map(
            (c, i) => `
          <li class="pls__card pls__card--${c.id} reveal">
            <div class="pls__top"><span class="icon-badge ${i === 0 ? 'icon-badge--amber' : i === 1 ? '' : 'icon-badge--green'}">${icon(c.icone, { size: 20 })}</span><span class="pls__step mono">0${i + 1}</span></div>
            <h3>${esc(c.titulo)}</h3>
            <p>${txt(c.texto)}</p>
          </li>`,
          )
          .join('')}
      </ol>
    </div>
  </section>

  <section class="section section--alt" aria-labelledby="resumo-title">
    <div class="container">
      ${sectionHead({ num: '01.2', eyebrow: 'Secções 1.4–1.6 · 2.1–2.2', title: 'Resumo da proposta', id: 'resumo-title' })}
      <div class="abstract reveal">
        <div class="abstract__bar">
          <div class="seg" role="tablist" aria-label="Idioma do resumo">
            <button class="tab" role="tab" id="tab-pt" aria-controls="panel-pt" aria-selected="true" tabindex="0">PT</button>
            <button class="tab" role="tab" id="tab-en" aria-controls="panel-en" aria-selected="false" tabindex="-1">EN</button>
          </div>
          <span class="chip chip--neutral">${icon('clock', { size: 14 })}${ov.projeto.duracaoMeses} meses · ${esc(ov.projeto.periodo)}</span>
        </div>
        ${['pt', 'en']
          .map(
            (l) => `
          <div class="abstract__panel" role="tabpanel" id="panel-${l}" aria-labelledby="tab-${l}" tabindex="0" ${l === 'en' ? 'hidden lang="en"' : ''}>
            <div class="abstract__grid">
              <div>
                <p class="eyebrow">${esc(res[l].rotulo)}</p>
                <h3 class="abstract__title">${esc(res[l].titulo)}</h3>
                <p class="abstract__text">${esc(res[l].texto)}</p>
              </div>
              <aside class="abstract__meta">
                <div>
                  <p class="eyebrow">${esc(res[l].rotuloPalavras)}</p>
                  <ul class="chips" style="list-style:none;margin-top:8px">${res[l].palavras.map((w) => `<li class="chip">${esc(w)}</li>`).join('')}</ul>
                </div>
                <div>
                  <p class="eyebrow">${esc(res[l].rotuloAreas)}</p>
                  <ol class="areas" lang="pt-PT">${res.areas.map((a) => `<li>${esc(a)}</li>`).join('')}</ol>
                </div>
              </aside>
            </div>
          </div>`,
          )
          .join('')}
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="exc-title">
    <div class="container">
      ${sectionHead({ num: '01.3', eyebrow: 'Secção 3', title: 'Excelência técnico-científica', id: 'exc-title', lead: ov.excelencia.nota })}
      <div class="grid grid--4">
        ${ov.excelencia.blocos
          .map(
            (b) => `
          <article class="card exc reveal">
            <div class="exc__head"><span class="section-num">${esc(b.num)}</span><span class="eyebrow">${esc(b.limite)}</span></div>
            <h3>${esc(b.titulo)}</h3>
            <p class="exc__text">${txt(b.texto)}</p>
          </article>`,
          )
          .join('')}
      </div>
    </div>
  </section>

  <section class="section section--alt quicknav" aria-labelledby="qn-title">
    <div class="container">
      ${sectionHead({ num: '01.4', eyebrow: 'Aprofundar', title: 'Explorar por critério de avaliação', id: 'qn-title' })}
      <div class="grid grid--4">
        ${ov.navegacao
          .map(
            (n) => `
          <a class="qn-card reveal" href="${url(n.href)}">
            <span class="qn-card__num mono">${esc(n.num)}</span>
            <span class="icon-badge">${icon(n.icone, { size: 20 })}</span>
            <span class="qn-card__title">${esc(n.titulo)}</span>
            <span class="qn-card__text">${esc(n.texto)}</span>
            <span class="qn-card__go">Abrir ${icon('arrow-right', { size: 16 })}</span>
          </a>`,
          )
          .join('')}
      </div>
    </div>
  </section>`;
}

export function mount(root) {
  initTabs(root.querySelector('.abstract .seg'));

  // Legenda dinâmica do esquema
  const cap = root.querySelector('.loop__caption');
  const base = cap.innerHTML;
  const show = (i) => {
    const s = wf.etapas[i];
    cap.innerHTML = `<span class="mono">Etapa ${s.n}</span> <strong>${esc(s.titulo)}</strong> — ${esc(s.curto)}${s.controloHumano ? ' · <span class="chip chip--crimson">Controlo humano obrigatório</span>' : ''}`;
  };
  root.querySelectorAll('.loop__node').forEach((a) => {
    const i = +a.dataset.step;
    a.addEventListener('mouseenter', () => show(i));
    a.addEventListener('focus', () => show(i));
    a.addEventListener('mouseleave', () => (cap.innerHTML = base));
    a.addEventListener('blur', () => (cap.innerHTML = base));
  });
}
