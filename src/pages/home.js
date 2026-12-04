// 01 · Início — página em formato pitch (apresentação do projeto, pouca densidade de texto)
import ov from '../content/overview.json';
import wf from '../content/workflow.json';
import team from '../content/team.json';
import { esc, icon, url, initTabs, aiFigure } from '../lib/util.js';

const P = ov.pitch;
const SHORT = ['Necessidade', 'IA adapta', 'Engenheiro valida', 'CAM', 'Fabrico híbrido', 'Inspeção 3D', 'Peça final'];
const posterRef = (n) => `<a class="ref" href="${url('equipa/')}#ref-p${n}" aria-label="Referência P${n} do Poster">[P${n}]</a>`;

/** Rótulo do Venn em duas linhas (1.ª palavra / resto), para caber dentro do círculo. */
const vLabel = (t, x, y) => {
  const [w1, ...rest] = String(t).split(' ');
  const lines = rest.length ? [w1, rest.join(' ')] : [w1];
  return `<text x="${x}" y="${y}" text-anchor="middle" class="venn__l">${lines.map((l, i) => `<tspan x="${x}" dy="${i ? '1.15em' : 0}">${esc(l)}</tspan>`).join('')}</text>`;
};

/** Ilustração própria: três capacidades isoladas que só o CFI junta. */
function venn() {
  const [a, b, c] = P.problema.circulos;
  return `
  <svg class="venn" viewBox="0 0 420 380" role="img" aria-labelledby="venn-t">
    <title id="venn-t">${esc(a)}, ${esc(b)} e ${esc(c)} existem em separado; o CFI fica na interseção das três.</title>
    <circle class="venn__c venn__c--1" cx="150" cy="140" r="112"/>
    <circle class="venn__c venn__c--2" cx="270" cy="140" r="112"/>
    <circle class="venn__c venn__c--3" cx="210" cy="244" r="112"/>
    ${vLabel(a, 112, 104)}
    ${vLabel(b, 308, 104)}
    ${vLabel(c, 210, 296)}
    <circle cx="210" cy="176" r="34" class="venn__hub"/>
    <text x="210" y="184" text-anchor="middle" class="venn__hub-t">CFI</text>
  </svg>`;
}

function hero() {
  const h = P.hero;
  return `
  <section class="phero">
    <div class="container phero__grid">
      <div class="phero__copy">
        <p class="kicker">${esc(h.kicker)}</p>
        <h1 class="phero__title">${esc(h.titulo)} <span class="phero__hl">${esc(h.destaque)}</span></h1>
        <p class="phero__lead">${esc(h.lead)}</p>
        <div class="phero__ctas">
          <a class="btn btn--primary btn--lg" href="${url('tecnologia/')}">Ver como funciona ${icon('arrow-right', { size: 18 })}</a>
          <a class="btn btn--secondary btn--lg" href="${url('downloads/poster_CFI.pdf')}" download>${icon('download', { size: 18 })}Poster (PDF)</a>
        </div>
      </div>
      <div class="phero__visual" aria-label="Do pedido à peça, em quatro passos">
        <div class="phero__blob" aria-hidden="true"></div>
        <figure class="phero__img">
          <img src="${url(h.imagem.src)}" alt="${esc(h.imagem.alt)}" width="1400" height="708" fetchpriority="high" />
          <figcaption title="${esc(h.imagem.credito)}"><span class="aifig__tag">Imagem gerada por IA</span><span class="sr-only">${esc(h.imagem.credito)}</span></figcaption>
        </figure>
        <ol class="phero__steps">
          ${h.cartoes
            .map(
              (c, i) => `<li class="pstep pstep--${i + 1}${c.humano ? ' is-human' : ''}"><span class="pstep__i">${icon(c.icone, { size: 18 })}</span><span>${esc(c.texto)}</span></li>`,
            )
            .join('')}
        </ol>
      </div>
    </div>
  </section>`;
}

function numbers() {
  return `
  <section class="nband" aria-label="O projeto em números">
    <div class="container">
      <ul class="nband__list">
        ${P.numeros.map((n) => `<li class="reveal"><strong>${esc(n.valor)}</strong><span>${esc(n.rotulo)}</span></li>`).join('')}
      </ul>
    </div>
  </section>`;
}

function problem() {
  const p = P.problema;
  return `
  <section class="section" aria-labelledby="prob-t">
    <div class="container split">
      <div class="reveal">
        <p class="kicker">${esc(p.kicker)}</p>
        <h2 class="section-title" id="prob-t">${esc(p.titulo)}</h2>
        <p class="section-lead">${esc(p.lead)}</p>
        <ul class="proofs">
          ${p.provas.map((x) => `<li><strong>${esc(x.valor)}</strong><span>${esc(x.texto)} ${posterRef(x.ref)}</span></li>`).join('')}
        </ul>
      </div>
      <div class="reveal">${venn()}</div>
    </div>
  </section>`;
}

function vision() {
  return `
  <section class="section section--tight" aria-label="Como será o CFI">
    <div class="container">
      ${aiFigure({ src: 'media/ia/comunidade_plataforma.webp', alt: 'Cena ilustrativa: utilizadores e engenheiros numa célula de fabrico, com um ecrã da plataforma digital e peças metálicas reparadas sobre a bancada', w: 1600, h: 900, cls: 'aifig--wide reveal', caption: 'Como imaginamos o CFI: plataforma digital, célula híbrida e engenharia lado a lado.' })}
    </div>
  </section>`;
}

function how() {
  return `
  <section class="section section--alt" aria-labelledby="how-t">
    <div class="container">
      <header class="section-head reveal">
        <p class="kicker">A solução</p>
        <h2 class="section-title" id="how-t">Da fotografia à peça, em 7 passos.</h2>
        <p class="section-lead">Uma plataforma digital e uma célula de fabrico híbrido trabalham como um só sistema.</p>
      </header>
      <ol class="steps7">
        ${wf.etapas
          .map(
            (s, i) => `
          <li class="reveal">
            <a class="s7${s.controloHumano ? ' is-human' : ''}" href="${url('tecnologia/')}#etapa-${s.n}">
              <span class="s7__n">${s.n}</span>
              <span class="s7__img"><img src="${url(`media/poster/passo_${s.n}.webp`)}" alt="" width="320" height="230" loading="lazy" decoding="async" /><span class="s7__i">${icon(s.icone, { size: 18 })}</span></span>
              <strong>${esc(SHORT[i])}</strong>
              <span class="s7__d">${esc(s.curto)}</span>
            </a>
          </li>`,
          )
          .join('')}
      </ol>
      <p class="steps7__note"><span class="aifig__tag">Imagens geradas por IA</span> Ilustrações do poster inicial do grupo: a mesma peça, do pedido à entrega.</p>
      <div class="promise reveal">
        <span class="promise__i">${icon('shield-check', { size: 28 })}</span>
        <div><h3>${esc(P.garantia.titulo)}</h3><p>${esc(P.garantia.texto)}</p></div>
        <a class="btn btn--secondary" href="${url('tecnologia/')}">Explorar o fluxo ${icon('arrow-right', { size: 18 })}</a>
      </div>
    </div>
  </section>`;
}

function roadmap() {
  return `
  <section class="section section--night" aria-labelledby="road-t">
    <div class="container">
      <header class="section-head reveal">
        <p class="kicker">O plano</p>
        <h2 class="section-title" id="road-t">24 meses. 4 metas verificáveis.</h2>
        <p class="section-lead">Dois pontos de decisão go/no-go (meses 12 e 18) protegem o investimento.</p>
      </header>
      <ol class="road">
        ${P.metas
          .map(
            (m, i) => `
          <li class="road__m reveal${i === 1 || i === 2 ? ' is-gate' : ''}">
            <span class="road__dot" aria-hidden="true"></span>
            <span class="road__when">Mês ${m.mes}${i === 1 || i === 2 ? ' · go/no-go' : ''}</span>
            <strong class="road__v">${esc(m.valor)}</strong>
            <span class="road__t">${esc(m.texto)}</span>
          </li>`,
          )
          .join('')}
      </ol>
      <p class="road__cta reveal"><a class="btn btn--accent" href="${url('plano-orcamento/')}">Ver plano e orçamento ${icon('arrow-right', { size: 18 })}</a></p>
    </div>
  </section>`;
}

function impact() {
  return `
  <section class="section" aria-labelledby="imp-t">
    <div class="container">
      <header class="section-head reveal">
        <p class="kicker">O impacto</p>
        <h2 class="section-title" id="imp-t">Reparar, produzir e partilhar — localmente.</h2>
        <p class="section-lead">${esc(P.rede)}</p>
      </header>
      <div class="imp-split">
      ${aiFigure({ src: 'media/ia/pecas_reparadas.webp', alt: 'Cena ilustrativa: peças metálicas reparadas e aprovadas numa bancada de inspeção, com uma técnica a usar a plataforma digital', w: 1400, h: 788, cls: 'reveal', caption: 'Peças reparadas e aprovadas, em vez de deitadas fora.' })}
      <ul class="impact4 impact4--2">
        ${P.impacto
          .map(
            (x, i) => `<li class="imp imp--${i + 1} reveal"><span class="imp__i">${icon(x.icone, { size: 26 })}</span><h3>${esc(x.titulo)}</h3><p>${esc(x.texto)}</p></li>`,
          )
          .join('')}
      </ul>
      </div>
      <p class="center-cta reveal"><a class="link-arrow" href="${url('impacto-etica/')}">Impacto, ética e riscos ${icon('arrow-right', { size: 16 })}</a></p>
    </div>
  </section>`;
}

function people() {
  return `
  <section class="section section--alt" aria-labelledby="team-t">
    <div class="container">
      <header class="section-head reveal">
        <p class="kicker">A equipa</p>
        <h2 class="section-title" id="team-t">Seis engenheiros mecânicos. Três grupos.</h2>
        <p class="section-lead">O Grupo 6 coordena; dois grupos parceiros reforçam a maquinação inteligente e a monitorização com IA.</p>
      </header>
      <ul class="faces">
        ${team.membros
          .map(
            (m) => `
          <li class="face reveal">
            <img src="${url(m.foto)}" alt="" width="160" height="160" loading="lazy" />
            <strong>${esc(m.nome)}</strong>
            <span>${esc(m.funcao)}</span>
          </li>`,
          )
          .join('')}
      </ul>
      <p class="center-cta reveal">
        <span class="chip chip--green">${icon('handshake', { size: 14 })}Consórcio: Grupo 6 · Grupo X · Grupo 10</span>
        <a class="link-arrow" href="${url('equipa/')}">Conhecer a equipa ${icon('arrow-right', { size: 16 })}</a>
      </p>
    </div>
  </section>`;
}

function abstract() {
  const res = ov.resumo;
  return `
  <section class="section section--tight" aria-label="Resumo da proposta">
    <div class="container">
      <details class="more reveal">
        <summary>Resumo da proposta (PT / EN)<span class="more__hint">para avaliadores</span></summary>
        <div class="more__body abstract">
          <div class="abstract__bar">
            <div class="seg" role="tablist" aria-label="Idioma do resumo">
              <button class="tab" role="tab" id="tab-pt" aria-controls="panel-pt" aria-selected="true" tabindex="0">PT</button>
              <button class="tab" role="tab" id="tab-en" aria-controls="panel-en" aria-selected="false" tabindex="-1">EN</button>
            </div>
          </div>
          ${['pt', 'en']
            .map(
              (l) => `
            <div class="abstract__panel" role="tabpanel" id="panel-${l}" aria-labelledby="tab-${l}" tabindex="0" ${l === 'en' ? 'hidden lang="en"' : ''}>
              <h3 class="abstract__title">${esc(res[l].titulo)}</h3>
              <p class="abstract__text">${esc(res[l].texto)}</p>
              <ul class="chips" style="list-style:none;margin-top:12px">${res[l].palavras.map((w) => `<li class="chip">${esc(w)}</li>`).join('')}</ul>
            </div>`,
            )
            .join('')}
        </div>
      </details>
    </div>
  </section>`;
}

function finalCta() {
  const cards = [
    { href: 'tecnologia/', icone: 'workflow', t: 'Como funciona', d: 'O fluxo, a célula e o estado da arte' },
    { href: 'plano-orcamento/', icone: 'chart-gantt', t: 'Plano & Orçamento', d: 'Cronograma, metas e 3,1 M€' },
    { href: 'impacto-etica/', icone: 'scale', t: 'Impacto & Ética', d: 'Benefícios, salvaguardas e riscos' },
    { href: 'equipa/', icone: 'users', t: 'Equipa', d: 'Pessoas, consórcio e referências' },
  ];
  return `
  <section class="section section--cobalt" aria-labelledby="cta-t">
    <div class="container">
      <header class="section-head reveal">
        <p class="kicker">Saber mais</p>
        <h2 class="section-title" id="cta-t">Explore a proposta.</h2>
      </header>
      <div class="cta4">
        ${cards.map((c) => `<a class="cta-card reveal" href="${url(c.href)}">${icon(c.icone, { size: 26 })}<strong>${c.t}</strong><span>${c.d}</span>${icon('arrow-up-right', { size: 20, cls: 'cta-card__go' })}</a>`).join('')}
      </div>
    </div>
  </section>`;
}

export function render() {
  return hero() + numbers() + problem() + vision() + how() + roadmap() + impact() + people() + abstract() + finalCta();
}

export function mount(root) {
  initTabs(root.querySelector('.abstract .seg'));
}
