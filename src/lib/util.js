// Utilitários partilhados: escape de HTML, placeholders [A CONFIRMAR], ícones Lucide, formatação PT-PT.
import ICONS from './icons.js';
import planData from '../content/plan.json';

export const BASE = import.meta.env.BASE_URL; // termina sempre em "/"

/** URL relativo à raiz do site (respeita o base path do GitHub Pages). */
export const url = (p = '') => BASE + String(p).replace(/^\//, '');

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ESC[c]);

const TBC = /\[A CONFIRMAR:?\s*([^\]]*)\]/g;

/** Texto seguro + realce automático de "[A CONFIRMAR: …]" como etiqueta visível. */
export const txt = (s) =>
  esc(s).replace(
    TBC,
    (_, what) =>
      `<span class="tbc" title="Conteúdo por confirmar pela equipa"><span class="tbc__tag">A confirmar</span>${what ? `<span class="tbc__what">${what}</span>` : ''}</span>`,
  );

export const isTBC = (s) => /\[A CONFIRMAR/.test(String(s ?? ''));


/** Ícone Lucide como SVG inline (decorativo por omissão). */
export function icon(name, { size = 20, cls = '', label = '' } = {}) {
  const node = ICONS[name];
  if (!node) return '';
  const inner = node
    .map(([tag, attrs]) => `<${tag} ${Object.entries(attrs).map(([k, v]) => `${k}="${v}"`).join(' ')}/>`)
    .join('');
  const a11y = label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true" focusable="false"';
  return `<svg class="icon ${cls}" ${a11y} xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
}

/** 3109375 → "3 109 375"; 9000 → "9 000" (espaço fino não separável, vírgula decimal). */
export const num = (n) => {
  const [int, dec] = String(Math.round(n * 100) / 100).split('.');
  return int.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (dec ? ',' + dec : '');
};
export const eur = (n) => `${num(n)} €`;
export const keur = (n) => `${num(Math.round(n / 100) / 10)} k€`;
export const pct = (v, total, d = 1) => `${(Math.round((v / total) * 100 * 10 ** d) / 10 ** d).toString().replace('.', ',')} %`;

/** Nome legível de uma tarefa/atividade/milestone do plano (o site não mostra os códigos T1.1, A1…). */
const PLAN_NAMES = Object.fromEntries(
  planData.atividades.flatMap((a) => [[a.id, a.curto], ...a.tarefas.map((t) => [t.id, t.curto])]),
);
export const planName = (id) => PLAN_NAMES[id] || id;

/** Cabeçalho de secção com numeração documental. */
export function sectionHead({ num: n, eyebrow, title, lead = '', id = '' }) {
  return `
  <header class="section-head reveal">
    ${eyebrow ? `<p class="kicker">${esc(eyebrow)}</p>` : ''}
    <h2 class="section-title"${id ? ` id="${id}"` : ''}>${esc(title)}</h2>
    ${lead ? `<p class="section-lead">${txt(lead)}</p>` : ''}
  </header>`;
}

/** Faixa de topo de cada página interna (breadcrumb + título). */
export function pageHero({ num: n, title, lead, crumbs = [], chips = [] }) {
  return `
  <section class="page-hero">
    <div class="container">
      <nav class="breadcrumb" aria-label="Localização">
        <ol>
          <li><a href="${url()}">Início</a></li>
          ${crumbs.map((c) => `<li aria-current="page">${esc(c)}</li>`).join('')}
        </ol>
      </nav>
      <div class="page-hero__row">
        <span class="page-hero__num" aria-hidden="true">${esc(n)}</span>
        <div>
          <h1 class="page-hero__title">${esc(title)}</h1>
          <p class="page-hero__lead">${txt(lead)}</p>
        </div>
      </div>
      ${chips.length ? `<ul class="jump-links" aria-label="Nesta página">${chips.map((c) => `<li><a href="#${c.id}">${esc(c.label)}</a></li>`).join('')}</ul>` : ''}
    </div>
  </section>`;
}

/** Moldura de imagem: mostra a imagem se existir, senão um placeholder com o nome do ficheiro esperado. */
export function mediaFrame({ src, alt, credito = '', dim = '', ratio = '4 / 3', round = false, cls = '' }) {
  const path = url(src);
  return `
  <figure class="media ${round ? 'media--round' : ''} ${cls}" style="--ratio:${ratio}">
    <div class="media__box">
      <img src="${path}" alt="${esc(alt)}" loading="lazy" decoding="async" onerror="this.parentElement.classList.add('is-missing');this.remove();" />
      <div class="media__ph" aria-hidden="true">
        ${icon('image-off', { size: round ? 22 : 28 })}
        ${round ? '' : `<span class="media__file">public/${esc(src)}</span><span class="media__dim">${esc(dim)}</span>`}
      </div>
    </div>
    ${credito ? `<figcaption class="media__credit">${esc(credito)}</figcaption>` : ''}
  </figure>`;
}

/** Revelação suave ao fazer scroll (desativada com prefers-reduced-motion). */
export function initReveal(root = document) {
  const els = root.querySelectorAll('.reveal:not(.is-in)');
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    els.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      }),
    { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
  );
  els.forEach((el) => io.observe(el));
}

/** Tabs acessíveis (WAI-ARIA): setas, Home/End. */
export function initTabs(root, onChange) {
  const tabs = [...root.querySelectorAll('[role="tab"]')];
  const select = (tab, focus = true) => {
    const panelOf = (t) => document.getElementById(t.getAttribute('aria-controls'));
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      if (!on && panelOf(t) && panelOf(t) !== panelOf(tab)) panelOf(t).hidden = true;
    });
    if (panelOf(tab)) panelOf(tab).hidden = false; // painel partilhado (stepper) ou dedicado
    if (focus) tab.focus();
    onChange?.(tab);
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t, false));
    t.addEventListener('keydown', (e) => {
      const k = e.key;
      let j = null;
      if (k === 'ArrowRight' || k === 'ArrowDown') j = (i + 1) % tabs.length;
      if (k === 'ArrowLeft' || k === 'ArrowUp') j = (i - 1 + tabs.length) % tabs.length;
      if (k === 'Home') j = 0;
      if (k === 'End') j = tabs.length - 1;
      if (j !== null) {
        e.preventDefault();
        select(tabs[j]);
      }
    });
  });
  return { select: (i) => select(tabs[i], false) };
}

// Garantir que nada fica invisível ao imprimir (conteúdo ainda por "revelar").
if (typeof window !== 'undefined') {
  window.addEventListener('beforeprint', () => document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-in')));
}

/** Imagem gerada por IA, sempre identificada como tal (regime "IA Integrada" da Ac4). */
export function aiFigure({ src, alt, w, h, cls = '', caption = '' }) {
  return `
  <figure class="aifig ${cls}">
    <img src="${url(src)}" alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy" decoding="async" />
    <figcaption><span class="aifig__tag">Imagem gerada por IA</span>${caption ? `<span>${esc(caption)}</span>` : ''}</figcaption>
  </figure>`;
}
