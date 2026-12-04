// 05 · Equipa & Referências
import team from '../content/team.json';
import refs from '../content/references.json';
import { esc, txt, icon, url, sectionHead, pageHero, mediaFrame } from '../lib/util.js';

function members() {
  return `
  <ul class="team">
    ${team.membros
      .map(
        (m) => `
      <li class="member reveal">
        ${mediaFrame({ src: m.foto, alt: `Fotografia de ${m.nome}`, round: true, ratio: '1 / 1', cls: 'member__photo' })}
        <div class="member__id">
          <h3>${esc(m.nome)}</h3>
          <p class="mono muted">N.º Mec. ${esc(m.numero)}</p>
        </div>
        <p class="member__role">${esc(m.funcao)}</p>
        <p class="member__skills">${esc(m.competencias)}</p>
        <details class="member__more">
          <summary>Funções e envolvimento · <span class="mono">${m.envolvimento} %</span></summary>
          <p>${esc(m.descricao)}</p>
          <ul class="bul bul--tight">${m.topicos.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        </details>
      </li>`,
      )
      .join('')}
  </ul>`;
}

function consortium() {
  const c = team.consorcio;
  return `
  <div class="consortium reveal">
    <div class="consortium__bar" role="img" aria-label="Envolvimento global: ${c.entidades.map((e) => `${e.nome} ${e.envolvimento} %`).join(', ')}">
      ${c.entidades.map((e) => `<span class="consortium__seg consortium__seg--${e.n}" style="flex:${e.envolvimento}"><span class="mono">${e.envolvimento} %</span> ${esc(e.nome)}</span>`).join('')}
    </div>
    <div class="grid grid--2">
      ${c.entidades
        .filter((e) => e.n > 1)
        .map(
          (e) => `
        <article class="card partner">
          <div class="partner__head"><span class="icon-badge icon-badge--petrol">${icon('handshake', { size: 20 })}</span><div><h3>${esc(e.nome)}</h3><p class="eyebrow">${esc(e.papel)}</p></div><span class="partner__pct mono">${e.envolvimento} %</span></div>
          ${e.nomeNota ? `<p>${txt(e.nomeNota)}</p>` : ''}
          <p>${esc(e.descricao)}</p>
          <p class="muted"><strong>Competências:</strong> ${esc(e.competencias)}</p>
          <ul class="bul bul--tight">${e.topicos.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        </article>`,
        )
        .join('')}
    </div>
  </div>`;
}

const refItem = (r, prefix) =>
  `<li id="ref-${prefix.toLowerCase()}${r.n}"><span class="refs__n mono">[${prefix}${r.n}]</span><span>${esc(r.texto)}${r.url ? ` <a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer" aria-label="Abrir ${esc(r.url)} (nova janela)">${icon('external-link', { size: 14 })}</a>` : ''}</span></li>`;

function governance() {
  const g = team.gestao;
  return `
  <div class="gov reveal">
    ${g.niveis
      .map(
        (n, i) => `
      ${i ? `<div class="gov__link" aria-hidden="true">${icon('arrow-right', { size: 20 })}</div>` : ''}
      <div class="gov__node gov__node--${i}">
        <span class="mono gov__lvl">Nível ${i + 1}</span>
        <h3>${esc(n.titulo)}</h3>
        <p class="gov__sub">${esc(n.sub)}</p>
        <p>${esc(n.texto)}</p>
      </div>`,
      )
      .join('')}
  </div>
  <div class="cadence reveal">
    ${g.cadencia.map((c) => `<div class="cadence__i"><span class="mono">${esc(c.freq)}</span><span>${esc(c.texto)}</span></div>`).join('')}
  </div>
  <p class="muted" style="margin-top:var(--s3)">${esc(g.reporte)}</p>`;
}

function method() {
  const m = team.metodologia;
  return `
  <ol class="cbl reveal">
    ${m.fases
      .map(
        (f) => `
      <li class="cbl__step">
        <div class="cbl__head"><span class="cbl__n mono">${f.n}</span><div><h3>${esc(f.titulo)}</h3><p class="mono muted">${esc(f.semanas)}</p></div></div>
        <p>${esc(f.texto)}</p>
      </li>`,
      )
      .join('')}
  </ol>`;
}

export function render() {
  const q = team.qualidade;
  return `
  ${pageHero({
    num: '05',
    title: 'A equipa',
    crumbs: ['Equipa'],
    lead: team.intro,
    chips: [
      { id: 'equipa', label: 'Grupo 6' },
      { id: 'consorcio', label: 'Consórcio' },
      { id: 'downloads', label: 'Downloads' },
    ],
  })}
  <section class="section" aria-labelledby="equipa">
    <div class="container">
      ${sectionHead({ eyebrow: 'Grupo 6 · promotor', title: 'Seis perfis, um fluxo completo.', id: 'equipa', lead: 'Cada elemento cobre uma parte do fluxo — da coordenação à IA, do CAD/CAE ao CAM, ao fabrico e à metrologia.' })}
      ${members()}
      <div class="quality reveal">
        <div>
          <h3 class="sub-title">${icon('badge-check', { size: 20 })}${esc(q.titulo)}</h3>
          <p>${esc(q.texto)}</p>
        </div>
        <ul class="quality__list">
          ${q.reforcos.map((r) => `<li><span class="icon-badge icon-badge--green">${icon(r.icone, { size: 18 })}</span><div><strong>${esc(r.titulo)}</strong><p>${esc(r.texto)}</p></div></li>`).join('')}
        </ul>
      </div>
    </div>
  </section>

  <section class="section section--alt" aria-labelledby="consorcio">
    <div class="container">
      ${sectionHead({ eyebrow: 'O consórcio', title: team.consorcio.titulo, id: 'consorcio', lead: team.consorcio.intro })}
      ${consortium()}
    </div>
  </section>

  <section class="section" aria-labelledby="como">
    <div class="container">
      ${sectionHead({ eyebrow: 'Como trabalhamos', title: 'Gestão, método e fontes.', id: 'como' })}
      <details class="more reveal" id="gestao"><summary>${esc(team.gestao.titulo)}<span class="more__hint">ver</span></summary><div class="more__body">${governance()}</div></details>
      <details class="more reveal" id="metodologia"><summary>${esc(team.metodologia.titulo)}<span class="more__hint">Guião SEM</span></summary><div class="more__body"><p style="margin-bottom:var(--s4)">${esc(team.metodologia.intro)}</p>${method()}</div></details>
      <details class="more reveal" id="referencias"><summary>Referências bibliográficas<span class="more__hint">Projeto [1]–[7] · Poster [P1]–[P8]</span></summary><div class="more__body">
      <h3 class="sub-title">${icon('file-text', { size: 20 })}Referências bibliográficas</h3>
      <ol class="refs reveal">${refs.relatorio.map((r) => refItem(r, '')).join('')}</ol>
      <h3 class="sub-title" style="margin-top:var(--s6)">${icon('file-text', { size: 20 })}Poster Ag3 — estado da arte</h3>
      <ol class="refs reveal">${refs.poster.map((r) => refItem(r, 'P')).join('')}</ol>
      </div></details>
    </div>
  </section>

  <section class="section section--alt" aria-labelledby="downloads">
    <div class="container">
      ${sectionHead({ eyebrow: 'Downloads', title: 'Leve a proposta consigo.', id: 'downloads' })}
      <div class="grid grid--2">
        ${refs.downloads
          .map((dl) =>
            dl.estado === 'disponivel'
              ? `<a class="dl reveal" href="${url(dl.ficheiro)}" download>
                  <span class="dl__icon">${icon('file-text', { size: 26 })}<span class="mono">${esc(dl.formato)}</span></span>
                  <span class="dl__body"><strong>${esc(dl.titulo)}</strong><span>${esc(dl.sub)}</span></span>
                  <span class="dl__go">${icon('download', { size: 20 })}</span>
                </a>`
              : `<div class="dl dl--pending reveal" aria-disabled="true">
                  <span class="dl__icon">${icon('file-text', { size: 26 })}<span class="mono">${esc(dl.formato)}</span></span>
                  <span class="dl__body"><strong>${esc(dl.titulo)}</strong><span>${esc(dl.sub)}</span></span>
                  <span class="dl__soon">${icon('clock', { size: 16 })}Em breve</span>
                </div>`,
          )
          .join('')}
      </div>
      <div class="card ai-decl reveal">
        <h3 class="sub-title">${icon('cpu', { size: 20 })}${esc(refs.declaracaoIA.titulo)}</h3>
        <p>${esc(refs.declaracaoIA.texto)}</p>
      </div>
    </div>
  </section>`;
}

export function mount(root) {
  // Abre o bloco recolhido quando se chega por uma ligação (ex.: citação [3] → #ref-3).
  const openTarget = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    const el = id && root.querySelector(`[id="${id}"]`);
    if (!el) return;
    let d = el.closest('details');
    while (d) { d.open = true; d = d.parentElement.closest('details'); }
    el.scrollIntoView({ block: 'center' });
  };
  openTarget();
  window.addEventListener('hashchange', openTarget);
}
