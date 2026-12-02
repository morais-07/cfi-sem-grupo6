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
        <dl class="member__dl">
          <div><dt>Atividade liderada</dt><dd>${txt(m.atividade)}</dd></div>
          <div><dt>Competências</dt><dd>${txt(m.competencias)}</dd></div>
          <div><dt>Envolvimento</dt><dd>${txt(m.envolvimento)}</dd></div>
        </dl>
        <p class="member__file mono">public/${esc(m.foto)}</p>
      </li>`,
      )
      .join('')}
  </ul>`;
}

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
    title: 'Equipa & Referências',
    crumbs: ['Equipa & Referências'],
    lead: team.intro,
    chips: [
      { id: 'equipa', label: 'Grupo 6' },
      { id: 'gestao', label: 'Gestão' },
      { id: 'metodologia', label: 'Metodologia CBL+' },
      { id: 'referencias', label: 'Referências' },
      { id: 'downloads', label: 'Downloads' },
    ],
  })}
  <section class="section" aria-labelledby="equipa">
    <div class="container">
      ${sectionHead({ num: '05.1', eyebrow: 'Secção 1.9 · Equipa proponente', title: 'Grupo 6', id: 'equipa' })}
      ${members()}
      <div class="quality reveal">
        <div>
          <h3 class="sub-title">${icon('badge-check', { size: 20 })}${esc(q.titulo)} <span class="eyebrow" style="margin-left:4px">Secção 5.2</span></h3>
          <p>${esc(q.texto)}</p>
          <p style="margin-top:var(--s3)">${txt(q.parceiros)}</p>
        </div>
        <ul class="quality__list">
          ${q.reforcos.map((r) => `<li><span class="icon-badge icon-badge--green">${icon(r.icone, { size: 18 })}</span><div><strong>${esc(r.titulo)}</strong><p>${esc(r.texto)}</p></div></li>`).join('')}
        </ul>
      </div>
    </div>
  </section>

  <section class="section section--alt" aria-labelledby="gestao">
    <div class="container">
      ${sectionHead({ num: '05.2', eyebrow: 'Secção 5.1', title: team.gestao.titulo, id: 'gestao' })}
      ${governance()}
    </div>
  </section>

  <section class="section" aria-labelledby="metodologia">
    <div class="container">
      ${sectionHead({ num: '05.3', eyebrow: 'Guião SEM · Poster', title: team.metodologia.titulo, id: 'metodologia', lead: team.metodologia.intro })}
      ${method()}
    </div>
  </section>

  <section class="section section--alt" aria-labelledby="referencias">
    <div class="container">
      ${sectionHead({ num: '05.4', eyebrow: 'Bibliografia do Poster', title: 'Referências bibliográficas', id: 'referencias' })}
      <ol class="refs reveal">
        ${refs.referencias
          .map(
            (r) => `<li id="ref-${r.n}"><span class="refs__n mono">[${r.n}]</span><span>${esc(r.texto)}${r.url ? ` <a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer" aria-label="Abrir ${esc(r.url)} (nova janela)">${icon('external-link', { size: 14 })}</a>` : ''}</span></li>`,
          )
          .join('')}
      </ol>
      <p style="margin-top:var(--s4)">${txt(refs.relatorioPendente)}</p>
    </div>
  </section>

  <section class="section" aria-labelledby="downloads">
    <div class="container">
      ${sectionHead({ num: '05.5', eyebrow: 'Transparência', title: 'Downloads & declaração de uso de IA', id: 'downloads' })}
      <div class="grid grid--2">
        ${refs.downloads
          .map((dl) =>
            dl.estado === 'disponivel'
              ? `<a class="dl reveal" href="${url(dl.ficheiro)}" download>
                  <span class="dl__icon">${icon('file-text', { size: 26 })}<span class="mono">${esc(dl.formato)}</span></span>
                  <span class="dl__body"><strong>${esc(dl.titulo)}</strong><span>${esc(dl.sub)}</span><span class="mono muted">${esc(dl.ficheiro)}</span></span>
                  <span class="dl__go">${icon('download', { size: 20 })}</span>
                </a>`
              : `<div class="dl dl--pending reveal" aria-disabled="true">
                  <span class="dl__icon">${icon('file-text', { size: 26 })}<span class="mono">${esc(dl.formato)}</span></span>
                  <span class="dl__body"><strong>${esc(dl.titulo)}</strong><span>${esc(dl.sub)}</span><span>${txt(dl.nota)}</span><span class="mono muted">public/${esc(dl.ficheiro)}</span></span>
                </div>`,
          )
          .join('')}
      </div>
      <div class="card ai-decl reveal">
        <h3 class="sub-title">${icon('cpu', { size: 20 })}${esc(refs.declaracaoIA.titulo)}</h3>
        <p>${esc(refs.declaracaoIA.texto)}</p>
        <p style="margin-top:var(--s3)">${txt(refs.declaracaoIA.pendente)}</p>
      </div>
    </div>
  </section>`;
}
