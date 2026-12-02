// Cabeçalho fixo, navegação, gaveta "Ficha Rápida" e rodapé (comuns a todas as páginas).
import overview from '../content/overview.json';
import refs from '../content/references.json';
import { esc, txt, icon, url } from './util.js';

export const NAV = [
  { key: 'home', num: '01', label: 'Visão Geral', href: '' },
  { key: 'tecnologia', num: '02', label: 'Fluxo & Célula', href: 'tecnologia/' },
  { key: 'plano', num: '03', label: 'Plano & Orçamento', href: 'plano-orcamento/' },
  { key: 'impacto', num: '04', label: 'Impacto & Ética', href: 'impacto-etica/' },
  { key: 'equipa', num: '05', label: 'Equipa & Referências', href: 'equipa/' },
];

export const brandMark = (cls = 'brand__mark') => `
  <svg class="${cls}" viewBox="0 0 34 34" aria-hidden="true" focusable="false">
    <rect width="34" height="34" rx="7" fill="#0F4C5C"/>
    <circle cx="17" cy="17" r="9" fill="none" stroke="#A3E635" stroke-width="2.4"/>
    <circle cx="17" cy="17" r="3.2" fill="#fff"/>
    <path d="M17 4.5v4.2M17 25.3v4.2M4.5 17h4.2M25.3 17h4.2" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
  </svg>`;

function header(page) {
  return `
  <header class="site-header">
    <div class="container site-header__bar">
      <a class="brand" href="${url()}" aria-label="CFI — Centro de Fabrico Inteligente, página inicial">
        ${brandMark()}
        <span class="brand__text"><span class="brand__acr">CFI</span><span class="brand__name">Centro de Fabrico Inteligente</span></span>
      </a>
      <nav class="nav" id="nav-principal" aria-label="Navegação principal">
        <ul class="nav__list">
          ${NAV.map(
            (n) => `<li><a class="nav__link" href="${url(n.href)}"${n.key === page ? ' aria-current="page"' : ''}><span class="nav__num">${n.num}</span>${esc(n.label)}</a></li>`,
          ).join('')}
        </ul>
      </nav>
      <div class="header-actions">
        <button class="btn btn--secondary btn--sm btn--facts" type="button" data-open-facts aria-haspopup="dialog">
          ${icon('clipboard-list', { size: 18 })}<span>Ficha<span class="btn__label-long"> Rápida</span></span>
        </button>
        <button class="btn btn--ghost btn--icon menu-toggle" type="button" aria-expanded="false" aria-controls="nav-principal" aria-label="Abrir menu">
          ${icon('menu', { size: 22 })}
        </button>
      </div>
    </div>
  </header>`;
}

function drawer() {
  const f = overview.fichaRapida;
  const [poster, relatorio] = refs.downloads;
  const dl = (d) =>
    d.estado === 'disponivel'
      ? `<a class="btn btn--primary" href="${url(d.ficheiro)}" download>${icon('file-down', { size: 18 })}${esc(d.titulo.split(' — ')[0])} (${d.formato})</a>`
      : `<span class="btn btn--secondary" aria-disabled="true">${icon('file-down', { size: 18 })}${esc(d.titulo.split(' — ')[0])} (${d.formato}) — em breve</span>`;
  return `
  <dialog class="drawer" id="ficha-rapida" aria-labelledby="ficha-titulo">
    <div class="drawer__head">
      <h2 id="ficha-titulo">${esc(f.titulo)}</h2>
      <button class="btn btn--ghost btn--icon" type="button" data-close-facts aria-label="Fechar ficha rápida">${icon('x', { size: 22 })}</button>
    </div>
    <div class="drawer__body">
      <p style="font-size:.95rem"><strong style="color:var(--ink-900)">${esc(overview.projeto.tituloPT)} (${esc(overview.projeto.acronimo)})</strong> — ${esc(overview.projeto.tituloEN)}. ${esc(overview.projeto.programa)}, ${esc(overview.projeto.grupo)}, ${esc(overview.projeto.uc)}.</p>
      <div class="facts">
        ${f.itens.map((i) => `<div class="fact"><div class="fact__v">${esc(i.valor)}</div><div class="fact__l">${esc(i.rotulo)}</div></div>`).join('')}
      </div>
      <div>
        <h3 class="eyebrow" style="margin-bottom:var(--s3)">Downloads</h3>
        <div class="dl-row">${dl(poster)}${dl(relatorio)}</div>
        ${relatorio.estado !== 'disponivel' ? `<p style="margin-top:var(--s2);font-size:.85rem">${txt(relatorio.nota)}</p>` : ''}
      </div>
      <div>
        <h3 class="eyebrow" style="margin-bottom:var(--s3)">Perguntas a que este site responde</h3>
        <ul class="drawer__list">
          ${f.perguntas.map((q) => `<li>${icon('chevron-right', { size: 16 })}<span>${esc(q)}</span></li>`).join('')}
        </ul>
      </div>
      <div>
        <h3 class="eyebrow" style="margin-bottom:var(--s3)">Ir para</h3>
        <ul class="drawer__list">
          ${NAV.slice(1).map((n) => `<li>${icon('arrow-right', { size: 16 })}<a href="${url(n.href)}">${n.num} · ${esc(n.label)}</a></li>`).join('')}
        </ul>
      </div>
    </div>
  </dialog>`;
}

function footer() {
  const p = overview.projeto;
  return `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-brand">${brandMark('brand__mark')}<div><strong>CFI</strong><div style="font-size:.85rem;color:#cbd5e1">${esc(p.tituloPT)} · ${esc(p.tituloEN)}</div></div></div>
          <p class="footer-small">${esc(p.programa)} desenvolvida no âmbito da UC ${esc(p.uc)}, Mestrado em Engenharia Mecânica, ${esc(p.instituicao)}.</p>
        </div>
        <div>
          <h2 class="footer-title">Navegação</h2>
          <ul class="footer-list">${NAV.map((n) => `<li><a href="${url(n.href)}">${esc(n.label)}</a></li>`).join('')}</ul>
        </div>
        <div>
          <h2 class="footer-title">Projeto</h2>
          <ul class="footer-list footer-small">
            <li>${esc(p.grupo)} · 6 elementos</li>
            <li>${p.duracaoMeses} meses · ${esc(p.periodo)}</li>
            <li>Docentes: Prof. Pedro André Dias Prates, Prof. Sérgio Manuel Oliveira Tavares</li>
            <li><a href="${url('downloads/poster_CFI.pdf')}">Poster (PDF)</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>Conteúdos baseados no Relatório Final (Proposta IID-EM) e no Poster Ag3 do Grupo 6.</span>
        <span>SEM 2026/2027 · DEM — Universidade de Aveiro</span>
      </div>
    </div>
  </footer>`;
}

export function renderShell(page) {
  document.getElementById('site-header').outerHTML = header(page) + drawer();
  document.getElementById('site-footer').outerHTML = footer();

  // Menu mobile
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('nav-principal');
  const setMenu = (open) => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    toggle.innerHTML = icon(open ? 'x' : 'menu', { size: 22 });
  };
  toggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      setMenu(false);
      toggle.focus();
    }
  });
  matchMedia('(min-width: 1121px)').addEventListener('change', (m) => m.matches && setMenu(false));

  // Ficha Rápida
  const dlg = document.getElementById('ficha-rapida');
  let opener = null;
  document.addEventListener('click', (e) => {
    const o = e.target.closest('[data-open-facts]');
    if (o) {
      opener = o;
      setMenu(false);
      dlg.showModal();
    }
    if (e.target.closest('[data-close-facts]')) dlg.close();
  });
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg) dlg.close(); // clique no fundo
  });
  dlg.addEventListener('close', () => opener?.focus());
}
