// Opening figure. Four sheets stand for the four document types the paper scores: Brazilian forms, identity
// documents, clean prose and degraded scans. One thread per engine crosses the four sheets, high where the engine
// reads well and low where it does not (Table 3: FVR on forms and identity documents, NED on prose and degraded
// scans, each axis on its own scale). A green scan bar sweeps each sheet as the threads reach it. At the end the
// twelve engines that change places fade, and the two that hold up on all four stay lit: the OCR engine Surya and
// the vision-language model Qwen2.5-VL. Hovering an engine in the list or on its thread reads its four scores.
// Schematic: the sheets are drawings. Every position of a thread is a number of the paper.
import { ligar, esc, contar, svgEl, quebrar, COR } from './cap-base.js';

const DIC = {
  en: {
    docs: ['Brazilian forms', 'Identity documents', 'Clean prose', 'Degraded scans'],
    metrica: ['Field-value recall', 'Field-value recall', 'Normalized edit distance (%)', 'Normalized edit distance (%)'],
    metricaCurta: ['FVR', 'FVR', 'NED %', 'NED %'],
    curtos: ['Forms', 'Identity', 'Prose', 'Degraded'],
    grupoVlm: 'Vision-language models', grupoOcr: 'OCR engines',
    tipoVlm: 'vision-language model', tipoOcr: 'OCR engine',
    vazia: 'Point at an engine to read its four scores.',
    n1: 'open OCR engines scored on one consumer machine, 8 vision-language models and 6 OCR engines.',
    n2: 'engines hold up on all four document types, Surya and Qwen2.5-VL.',
    n3: 'field-value recall for Surya on identity photos, more than any vision-language model.',
    esquema: 'Schematic',
    legenda: 'Each thread is one engine read across the four document types, and each axis has its own scale. The sheets are a schematic, the scores are the paper\u2019s (Table 3).',
    replay: 'Play again',
    alt: 'Four sheets stand for four document types, Brazilian forms, identity documents, clean prose and degraded scans. One thread per engine crosses the four scores, 14 engines in all. Most engines change places depending on what they are asked to read. Only two stay high on all four, the OCR engine Surya and the vision-language model Qwen2.5-VL. Surya recovers 0.921 of the fields on identity documents, more than any vision-language model.',
  },
  pt: {
    docs: ['Formulários brasileiros', 'Documentos de identidade', 'Prosa limpa', 'Digitalizações degradadas'],
    metrica: ['Recall de valores de campo', 'Recall de valores de campo', 'Distância de edição normalizada (%)', 'Distância de edição normalizada (%)'],
    metricaCurta: ['FVR', 'FVR', 'NED %', 'NED %'],
    curtos: ['Formulários', 'Identidade', 'Prosa', 'Degradadas'],
    grupoVlm: 'Modelos de visão e linguagem', grupoOcr: 'Motores de OCR',
    tipoVlm: 'modelo de visão e linguagem', tipoOcr: 'motor de OCR',
    vazia: 'Aponte um motor para ler as quatro pontuações.',
    n1: 'motores de OCR abertos avaliados em uma única máquina de consumo, 8 modelos de visão e linguagem e 6 motores de OCR.',
    n2: 'motores se sustentam nos quatro tipos de documento, o Surya e o Qwen2.5-VL.',
    n3: 'de recall de valores de campo do Surya nas fotos de identidade, mais do que qualquer modelo de visão e linguagem.',
    esquema: 'Esquema',
    legenda: 'Cada fio é um motor lido nos quatro tipos de documento, e cada eixo tem escala própria. As folhas são um esquema, as pontuações são as do artigo (Tabela 3).',
    replay: 'Ver de novo',
    alt: 'Quatro folhas representam quatro tipos de documento, formulários brasileiros, documentos de identidade, prosa limpa e digitalizações degradadas. Um fio por motor cruza as quatro pontuações, 14 motores no total. A maioria dos motores troca de posição conforme o que precisa ler. Só dois ficam no alto nos quatro, o motor de OCR Surya e o modelo de visão e linguagem Qwen2.5-VL. O Surya recupera 0,921 dos campos nos documentos de identidade, mais do que qualquer modelo de visão e linguagem.',
  },
  es: {
    docs: ['Formularios brasileños', 'Documentos de identidad', 'Prosa limpia', 'Escaneos degradados'],
    metrica: ['Recall de valores de campo', 'Recall de valores de campo', 'Distancia de edición normalizada (%)', 'Distancia de edición normalizada (%)'],
    metricaCurta: ['FVR', 'FVR', 'NED %', 'NED %'],
    curtos: ['Formularios', 'Identidad', 'Prosa', 'Degradados'],
    grupoVlm: 'Modelos de visión y lenguaje', grupoOcr: 'Motores de OCR',
    tipoVlm: 'modelo de visión y lenguaje', tipoOcr: 'motor de OCR',
    vazia: 'Apunta a un motor para leer sus cuatro puntuaciones.',
    n1: 'motores de OCR abiertos evaluados en una sola máquina de consumo, 8 modelos de visión y lenguaje y 6 motores de OCR.',
    n2: 'motores se sostienen en los cuatro tipos de documento, Surya y Qwen2.5-VL.',
    n3: 'de recall de valores de campo de Surya en las fotos de identidad, más que cualquier modelo de visión y lenguaje.',
    esquema: 'Esquema',
    legenda: 'Cada hilo es un motor leído en los cuatro tipos de documento, y cada eje tiene su propia escala. Las hojas son un esquema, las puntuaciones son las del artículo (Tabla 3).',
    replay: 'Ver otra vez',
    alt: 'Cuatro hojas representan cuatro tipos de documento, formularios brasileños, documentos de identidad, prosa limpia y escaneos degradados. Un hilo por motor cruza las cuatro puntuaciones, 14 motores en total. La mayoría de los motores cambia de posición según lo que se les pide leer. Solo dos se mantienen arriba en los cuatro, el motor de OCR Surya y el modelo de visión y lenguaje Qwen2.5-VL. Surya recupera 0,921 de los campos en los documentos de identidad, más que cualquier modelo de visión y lenguaje.',
  },
};

const DOCS = ['forms', 'ids', 'rib', 'hyb'];
const RANGO = { forms: [0.75, 1.0], ids: [0.2, 1.0], rib: [80, 100], hyb: [70, 100] };
const TOPO_BASE = { forms: '1.00', ids: '1.0', rib: '100', hyb: '100' };

function geometria(bucket) {
  if (bucket === 'largo') {
    return { W: 1000, H: 486, xs: [124, 334, 544, 754], cw: 170, ch: 118, esc: 1, cardY: 6, nomeY: 148, nomeF: 17, metY: 170, metF: 14,
      yTop: 214, yBot: 452, tickF: 13.5, valF: 13.5, endF: 17, maxChars: 24, curta: false };
  }
  return { W: 440, H: 474, xs: [50, 146, 242, 338], cw: 170, ch: 118, esc: 0.5, cardY: 4, nomeY: 84, nomeF: 12.5, metY: 128, metF: 11.5,
    yTop: 176, yBot: 420, tickF: 12, valF: 12, endF: 13.5, maxChars: 12, curta: true };
}

const RESTO = 0.3;   // opacity of the twelve threads once the two that hold up are lit
const decimais = (v) => (String(v).split('.')[1] || '').length;

export function iniciar(figura, site) {
  const F = site.fatos;
  const ENG = F.engines;
  const pronto = () => site.reduzido || !figura._tl || figura._tl.progress() === 1;
  let sel = null, fixo = null;      // engine under the pointer, engine pinned by a click or tap
  let refs = null;

  const cfg = {
    nome: 'abertura', css: ['cap-abertura'], dic: DIC, classe: 'cc-placa',
    bucket: (W) => (W >= 1150 ? 'largo' : W >= 860 ? 'medio' : 'estreito'),
    texto: ({ t }) => ({ alt: t.alt, legenda: t.legenda }),

    montar({ vista, t, bucket }) {
      const G = geometria(bucket === 'estreito' ? 'estreito' : 'largo');
      // the header (names and metrics) takes as many lines as the language needs, and the axes start below it
      const nomesL = t.docs.map((d) => quebrar(d, G.maxChars));
      const metL = t.docs.map((d, c) => (G.curta ? [t.metricaCurta[c]] : quebrar(t.metrica[c], 30)));
      const maxN = Math.max(...nomesL.map((l) => l.length)), maxM = Math.max(...metL.map((l) => l.length));
      const metIni = G.nomeY + (maxN - 1) * G.nomeF * 1.12 + G.metF + 6;
      const cabFim = metIni + (maxM - 1) * G.metF * 1.15;
      const eixoLen = G.yBot - G.yTop;
      G.yTop = Math.round(cabFim + 42);
      G.yBot = G.yTop + eixoLen;
      G.H = Math.round(G.yBot + G.tickF + 24);
      const fv = (d, v) => site.fmt(v, decimais(v));
      const yDe = (d, v) => G.yBot - ((v - RANGO[d][0]) / (RANGO[d][1] - RANGO[d][0])) * (G.yBot - G.yTop);
      const grupo = (tipo) => ENG.filter((e) => e.type === tipo);
      const marcaLeg = (e) => (e.type === 'vlm'
        ? `<svg class="ab-leg-mk" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="4.6" fill="var(--azul)"/></svg>`
        : `<svg class="ab-leg-mk" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><rect x="1.6" y="1.6" width="8.8" height="8.8" fill="var(--laranja)"/></svg>`);
      const itemLeg = (e) => `<li><button type="button" class="ab-leg-item${e.allrounder ? ' ab-leg-ar' : ''}" data-id="${e.id}">${marcaLeg(e)}<span>${esc(e.name)}</span></button></li>`;

      vista.innerHTML = `
        <div class="ab-corpo">
          <div class="ab-quadro">
            <svg class="ab-svg" viewBox="0 0 ${G.W} ${G.H}" role="presentation" focusable="false"></svg>
            <span class="cc-esquema ab-esquema">${esc(t.esquema)}</span>
          </div>
          <div class="ab-lado">
            <div class="ab-leg">
              <h4>${esc(t.grupoVlm)}</h4><ul>${grupo('vlm').map(itemLeg).join('')}</ul>
              <h4>${esc(t.grupoOcr)}</h4><ul>${grupo('ocr').map(itemLeg).join('')}</ul>
            </div>
            <div class="ab-leitura" aria-live="polite"></div>
          </div>
        </div>
        <ul class="ab-numeros">
          <li><span class="ab-n-linha"><span class="ab-n-num"><b class="ab-n ab-n1 cc-num">${site.fmt(F.setup.engines)}</b></span><span class="ab-n-txt">${esc(t.n1)}</span></span></li>
          <li><span class="ab-n-linha"><span class="ab-n-num"><b class="ab-n ab-n2 cc-num">${site.fmt(F.setup.allRounders)}</b></span><span class="ab-n-txt">${esc(t.n2)}</span></span></li>
          <li><span class="ab-n-linha"><span class="ab-n-num"><b class="ab-n ab-n3 cc-num">${site.fmt(0.921, 3)}</b></span><span class="ab-n-txt">${esc(t.n3)}</span></span></li>
        </ul>`;
      const svg = vista.querySelector('.ab-svg');
      const defs = svgEl('defs', {}, svg);
      const gr = svgEl('linearGradient', { id: 'ab-feixe-g', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
      svgEl('stop', { offset: '0', 'stop-color': `rgb(${COR.verde})`, 'stop-opacity': 0 }, gr);
      svgEl('stop', { offset: '0.82', 'stop-color': `rgb(${COR.verde})`, 'stop-opacity': 0.34 }, gr);
      svgEl('stop', { offset: '1', 'stop-color': `rgb(${COR.verde})`, 'stop-opacity': 0.9 }, gr);
      const blur = svgEl('filter', { id: 'ab-borra', x: '-5%', y: '-5%', width: '110%', height: '110%' }, defs);
      svgEl('feGaussianBlur', { stdDeviation: 0.9 }, blur);

      const gGrade = svgEl('g', { class: 'ab-grade' }, svg);
      const gDocs = svgEl('g', { class: 'ab-docs' }, svg);
      const gEixos = svgEl('g', { class: 'ab-eixos' }, svg);
      const gLinhas = svgEl('g', { class: 'ab-linhas' }, svg);
      const gRotulos = svgEl('g', { class: 'ab-rotulos' }, svg);

      // sheets, names and axes
      const docsEl = [], nomesEl = [], feixes = [], eixos = [], ticks = [];
      DOCS.forEach((d, c) => {
        const x = G.xs[c];
        const g = svgEl('g', { class: 'ab-doc', transform: `translate(${x - (G.cw * G.esc) / 2} ${G.cardY}) scale(${G.esc})` }, gDocs);
        desenharDoc(d, g, G.esc);
        const feixe = svgEl('rect', { class: 'ab-feixe', x: 0, y: -14, width: G.cw, height: 14, fill: 'url(#ab-feixe-g)', opacity: 0 }, g);
        feixes.push(feixe);
        docsEl.push(g);
        const nome = svgEl('text', { class: 'ab-nome', x, y: G.nomeY, 'text-anchor': 'middle', 'font-size': G.nomeF }, gDocs);
        nomesL[c].forEach((l, i) => { const ts = svgEl('tspan', { x, dy: i ? G.nomeF * 1.12 : 0 }, nome); ts.textContent = l; });
        const met = svgEl('text', { class: 'ab-metrica', x, y: metIni, 'text-anchor': 'middle', 'font-size': G.metF }, gDocs);
        metL[c].forEach((l, i) => { const ts = svgEl('tspan', { x, dy: i ? G.metF * 1.15 : 0 }, met); ts.textContent = l; });
        nomesEl.push(nome, met);
        // axis, faint mid line and the two end labels
        const ax = svgEl('line', { class: 'ab-eixo', x1: x, y1: G.yTop, x2: x, y2: G.yBot }, gEixos);
        eixos.push(ax);
        const meio = svgEl('line', { class: 'ab-eixo-m', x1: x - 7, y1: (G.yTop + G.yBot) / 2, x2: x + 7, y2: (G.yTop + G.yBot) / 2 }, gEixos);
        ticks.push(meio);
        const topo = svgEl('text', { class: 'ab-tick', x, y: G.yTop - 24, 'text-anchor': 'middle', 'font-size': G.tickF }, gEixos);
        topo.textContent = site.fmt(RANGO[d][1], d === 'forms' ? 2 : d === 'ids' ? 1 : 0);
        const base = svgEl('text', { class: 'ab-tick', x, y: G.yBot + G.tickF + 8, 'text-anchor': 'middle', 'font-size': G.tickF }, gEixos);
        base.textContent = site.fmt(RANGO[d][0], d === 'forms' ? 2 : d === 'ids' ? 1 : 0);
        ticks.push(topo, base);
      });

      // threads
      const linhas = {};
      const mks = [[], [], [], []], segs = [[], [], []];
      const ordem = [...ENG].sort((a, b) => (a.allrounder ? 1 : 0) - (b.allrounder ? 1 : 0));
      ordem.forEach((e) => {
        const cor = e.type === 'vlm' ? 'azul' : 'laranja';
        const pts = DOCS.map((d, c) => [G.xs[c], yDe(d, e[d][0])]);
        const g = svgEl('g', { class: `ab-linha ab-${e.type}${e.allrounder ? ' ab-ar' : ''}`, 'data-id': e.id }, gLinhas);
        const dentro = svgEl('g', { class: 'ab-lin' }, g);
        for (let c = 0; c < 3; c++) {
          const s = svgEl('path', { class: 'ab-seg', d: `M${pts[c][0]} ${pts[c][1].toFixed(1)} L${pts[c + 1][0]} ${pts[c + 1][1].toFixed(1)}`, stroke: `var(--${cor})` }, dentro);
          segs[c].push(s);
        }
        pts.forEach((p, c) => {
          const m = e.type === 'vlm'
            ? svgEl('circle', { class: 'ab-mk', cx: p[0], cy: p[1].toFixed(1), r: e.allrounder ? 6 : 4.4, fill: `var(--${cor})` }, dentro)
            : svgEl('rect', { class: 'ab-mk', x: p[0] - (e.allrounder ? 5.6 : 4), y: (p[1] - (e.allrounder ? 5.6 : 4)).toFixed(1), width: e.allrounder ? 11.2 : 8, height: e.allrounder ? 11.2 : 8, fill: `var(--${cor})` }, dentro);
          mks[c].push(m);
        });
        const dedo = svgEl('path', { class: 'ab-dedo', d: 'M' + pts.map((p) => `${p[0]} ${p[1].toFixed(1)}`).join(' L'), fill: 'none' }, g);
        linhas[e.id] = { g, dentro, e, pts, dedo };
        g.addEventListener('pointerenter', () => escolher(e.id));
        g.addEventListener('pointerleave', () => escolher(fixo));
        g.addEventListener('click', () => { fixo = fixo === e.id ? null : e.id; escolher(fixo); });
      });

      // value labels and end labels of the two engines that hold up
      const rot = [];
      const ars = ENG.filter((e) => e.allrounder);
      DOCS.forEach((d, c) => {
        const [a, b] = yDe(d, ars[0][d][0]) < yDe(d, ars[1][d][0]) ? [ars[0], ars[1]] : [ars[1], ars[0]];   // a is the higher one
        [[a, -1], [b, 1]].forEach(([e, lado]) => {
          const y = yDe(d, e[d][0]);
          const cor = e.type === 'vlm' ? 'azul-escuro' : 'laranja-escuro';
          if (c < 3) {
            const tx = svgEl('text', { class: 'ab-val', x: G.xs[c], y: (y + lado * (G.valF * 0.95 + 7)).toFixed(1), 'text-anchor': 'middle', 'font-size': G.valF, fill: `var(--${cor})` }, gRotulos);
            tx.textContent = fv(d, e[d][0]);
            rot.push(tx);
          } else {
            const tx = svgEl('text', { class: 'ab-fim-rot', x: G.xs[c] + 16, y: (y + G.endF * 0.34).toFixed(1), 'text-anchor': 'start', 'font-size': G.endF, fill: `var(--${cor})` }, gRotulos);
            const n = svgEl('tspan', { 'font-weight': 650 }, tx); n.textContent = e.name;
            const v = svgEl('tspan', { dx: 6, 'font-size': G.endF * 0.86 }, tx); v.textContent = fv(d, e[d][0]);
            rot.push(tx);
          }
        });
      });

      // reading panel and selection
      const leitura = vista.querySelector('.ab-leitura');
      const leg = [...vista.querySelectorAll('.ab-leg-item')];
      const mostrarLeitura = (id) => {
        if (!id) { leitura.innerHTML = `<p class="ab-vazia">${esc(t.vazia)}</p>`; return; }
        const e = ENG.find((x) => x.id === id);
        leitura.innerHTML = `<p class="ab-l-cab"><b>${esc(e.name)}</b><span>${esc(e.type === 'vlm' ? t.tipoVlm + ', ' + e.params : t.tipoOcr)}</span></p>
          <dl class="ab-l-grade">${DOCS.map((d, c) => `<div><dt>${esc(t.curtos[c])}</dt><dd class="cc-num">${fv(d, e[d][0])}</dd></div>`).join('')}</dl>`;
      };
      const repouso = (l) => {
        const fim = pronto();
        l.dentro.style.opacity = fim ? (l.e.allrounder ? 1 : RESTO) : '';
      };
      function escolher(id) {
        if (!pronto()) return;
        sel = id;
        Object.values(linhas).forEach((l) => {
          if (!id) { repouso(l); l.g.classList.remove('sel'); return; }
          const eh = l.e.id === id;
          l.dentro.style.opacity = eh ? 1 : (l.e.allrounder ? 0.35 : 0.08);
          l.g.classList.toggle('sel', eh);
        });
        leg.forEach((b) => b.classList.toggle('sel', b.dataset.id === id));
        mostrarLeitura(id);
        vista.querySelector('.ab-svg').classList.toggle('ab-com-sel', !!id);
      }
      leg.forEach((b) => {
        b.addEventListener('pointerenter', () => escolher(b.dataset.id));
        b.addEventListener('pointerleave', () => escolher(fixo));
        b.addEventListener('focus', () => escolher(b.dataset.id));
        b.addEventListener('blur', () => escolher(fixo));
        b.addEventListener('click', () => { fixo = fixo === b.dataset.id ? null : b.dataset.id; escolher(fixo); });
      });
      mostrarLeitura(null);
      // resting state of the threads (the finished picture)
      Object.values(linhas).forEach((l) => { l.dentro.style.opacity = l.e.allrounder ? 1 : RESTO; });

      refs = { docsEl, nomesEl, feixes, eixos, ticks, segs, mks, linhas, rot, G, svg, vista,
        n: [vista.querySelector('.ab-n1'), vista.querySelector('.ab-n2'), vista.querySelector('.ab-n3')], numeros: vista.querySelector('.ab-numeros'), lado: vista.querySelector('.ab-lado') };
      return refs;
    },

    final() { /* the built picture already is the finished one */ },

    animar({ gsap, site: s }) {
      const R = refs, G = R.G;
      const outros = Object.values(R.linhas).filter((l) => !l.e.allrounder);
      const ars = Object.values(R.linhas).filter((l) => l.e.allrounder);
      const tl = gsap.timeline({ paused: true });
      const COL0 = 1.15, PASSO = 1.25;

      tl.from(R.docsEl, { opacity: 0, y: 18, duration: 0.7, ease: 'power2.out', stagger: 0.13 }, 0);
      tl.from(R.nomesEl, { opacity: 0, duration: 0.5, stagger: 0.06 }, 0.25);
      R.eixos.forEach((ax, i) => {
        const len = Math.abs(G.yBot - G.yTop);
        ax.style.strokeDasharray = `${len + 1} ${len + 6}`; ax.style.strokeDashoffset = len + 3;
        tl.to(ax, { strokeDashoffset: 0, duration: 0.7, ease: 'power1.inOut' }, 0.45 + i * 0.1);
      });
      tl.from(R.ticks, { opacity: 0, duration: 0.4, stagger: 0.04 }, 0.7);

      // the others start bold so the sweep reads, then fade
      tl.fromTo(outros.map((l) => l.dentro), { opacity: 0.9 }, { opacity: RESTO, duration: 0.9, ease: 'power1.inOut' }, COL0 + 3 * PASSO + 0.9);

      for (let c = 0; c < 4; c++) {
        const T = COL0 + c * PASSO;
        if (c > 0) {
          R.segs[c - 1].forEach((p) => { const len = p.getTotalLength(); p.style.strokeDasharray = `${len + 1} ${len + 6}`; p.style.strokeDashoffset = len + 3; });
          tl.to(R.segs[c - 1], { strokeDashoffset: 0, duration: 0.95, ease: 'power1.inOut', stagger: 0.025 }, T - 0.8);
        }
        const fx = R.feixes[c];
        tl.set(fx, { opacity: 1 }, T - 0.5);
        tl.fromTo(fx, { attr: { y: -14 } }, { attr: { y: G.ch + 2 }, duration: 0.85, ease: 'power1.inOut' }, T - 0.5);
        tl.to(fx, { opacity: 0, duration: 0.2 }, T + 0.3);
        tl.from(R.mks[c], { scale: 0, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(2.2)', stagger: 0.03 }, T);
      }
      const TF = COL0 + 3 * PASSO + 0.9;
      tl.from(R.rot, { opacity: 0, duration: 0.5, stagger: 0.05 }, TF + 0.3);
      ars.forEach((l) => {
        tl.from(l.dentro.querySelectorAll('.ab-seg'), { strokeWidth: 1.7, duration: 0.7, ease: 'power2.out' }, TF);
      });
      tl.from(R.numeros.children, { opacity: 0, y: 10, duration: 0.5, stagger: 0.12 }, TF + 0.2);
      contar(tl, R.n[0], s.fatos.setup.engines, TF + 0.3, 0.9, (v) => s.fmt(v));
      contar(tl, R.n[1], s.fatos.setup.allRounders, TF + 0.5, 0.7, (v) => s.fmt(v));
      contar(tl, R.n[2], 921, TF + 0.7, 1.2, (v) => s.fmt(v / 1000, 3));
      tl.from(R.lado, { opacity: 0, x: 12, duration: 0.6, ease: 'power2.out' }, 0.5);
      return tl;
    },
  };

  ligar(figura, site, cfg);
}

// the four sheets, drawn on a 170 x 118 plate (schematic, not data)
function desenharDoc(tipo, g, esc) {
  const T = COR.tinta;
  const folha = (x, y, w, h, rx = 3, r = 0) => svgEl('rect', { x, y, width: w, height: h, rx, fill: 'var(--carta)', stroke: `rgba(${T}, 0.7)`, 'stroke-width': 1.2 / esc, transform: r ? `rotate(${r} ${x + w / 2} ${y + h / 2})` : '' }, g);
  const sombra = (x, y, w, h, rx = 3, r = 0) => svgEl('rect', { x: x + 3, y: y + 4, width: w, height: h, rx, fill: `rgba(${T}, 0.15)`, transform: r ? `rotate(${r} ${x + w / 2} ${y + h / 2})` : '' }, g);
  const barra = (x, y, w, h = 3.4, a = 0.55, cor = T) => svgEl('rect', { x, y, width: w, height: h, rx: h / 2, fill: `rgba(${cor}, ${a})` }, g);
  if (tipo === 'forms') {
    sombra(0, 0, 170, 118); folha(0, 0, 170, 118);
    svgEl('rect', { x: 10, y: 10, width: 104, height: 9, rx: 1.5, fill: `rgba(${T}, 0.88)` }, g);
    const sel = svgEl('g', { transform: 'translate(146 17)' }, g);
    svgEl('circle', { r: 10, fill: 'none', stroke: `rgba(${COR.verm}, 0.8)`, 'stroke-width': 1.6 }, sel);
    svgEl('circle', { r: 6.2, fill: 'none', stroke: `rgba(${COR.verm}, 0.8)`, 'stroke-width': 1 }, sel);
    for (let i = 0; i < 4; i++) {
      const y = 32 + i * 20;
      barra(10, y + 4, 32, 4, 0.4);
      svgEl('rect', { x: 50, y, width: 110, height: 14, rx: 2, fill: 'rgba(255,255,255,0.65)', stroke: `rgba(${T}, 0.45)`, 'stroke-width': 1 }, g);
      if (i === 2) {
        [58, 100].forEach((cx, k) => {
          svgEl('rect', { x: cx, y: y + 3, width: 8, height: 8, fill: 'none', stroke: `rgba(${T}, 0.6)`, 'stroke-width': 1 }, g);
          if (k === 0) svgEl('path', { d: `M${cx + 1.6} ${y + 7} l2.4 2.6 l4.6 -6`, fill: 'none', stroke: `rgb(${COR.azul})`, 'stroke-width': 1.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
          barra(cx + 12, y + 5, 22, 3.4, 0.32);
        });
      } else {
        const w = [78, 52, 0, 64][i];
        svgEl('path', { d: `M56 ${y + 8} q4 -8 8 -1 t8 0 t8 0 t8 0 t8 0 ${w > 60 ? 't8 0 t8 0 ' : ''}`, fill: 'none', stroke: `rgb(${COR.azul})`, 'stroke-width': 1.5, 'stroke-linecap': 'round' }, g);
      }
    }
  } else if (tipo === 'ids') {
    const r = -3;
    sombra(0, 4, 170, 108, 11, r);
    const card = svgEl('g', { transform: `rotate(${r} 85 58)` }, g);
    svgEl('rect', { x: 0, y: 4, width: 170, height: 108, rx: 11, fill: 'var(--carta)', stroke: `rgba(${T}, 0.7)`, 'stroke-width': 1.2 / esc }, card);
    [['verde', 0], ['laranja', 1], ['azul', 2]].forEach(([c, i]) => svgEl('rect', { x: 12 + i * 48, y: 10, width: 46, height: 5, rx: 2.5, fill: `rgba(${COR[c]}, 0.85)` }, card));
    svgEl('rect', { x: 12, y: 26, width: 46, height: 60, rx: 3, fill: `rgba(${COR.azul}, 0.12)`, stroke: `rgba(${T}, 0.45)` }, card);
    svgEl('circle', { cx: 35, cy: 45, r: 9.5, fill: `rgba(${T}, 0.55)` }, card);
    svgEl('path', { d: 'M17 86 C17 66 53 66 53 86 Z', fill: `rgba(${T}, 0.55)` }, card);
    [[66, 28, 80, 7, 0.78], [66, 42, 58, 5, 0.42], [66, 53, 70, 5, 0.42], [66, 64, 48, 5, 0.42]].forEach(([x, y, w, h, a]) => svgEl('rect', { x, y, width: w, height: h, rx: h / 2, fill: `rgba(${T}, ${a})` }, card));
    svgEl('rect', { x: 66, y: 76, width: 24, height: 17, rx: 3, fill: 'rgba(196, 150, 40, 0.8)', stroke: `rgba(${T}, 0.5)` }, card);
    for (let i = 0; i < 24; i++) svgEl('rect', { x: 12 + i * 6.5, y: 94, width: 3.2, height: 7, fill: `rgba(${T}, ${0.35 + ((i * 7) % 5) * 0.08})` }, card);
  } else if (tipo === 'rib') {
    sombra(18, 0, 134, 118); folha(18, 0, 134, 118);
    svgEl('rect', { x: 28, y: 12, width: 18, height: 22, rx: 1.5, fill: `rgba(${T}, 0.82)` }, g);
    const w = [78, 80, 70, 106, 108, 100, 106, 92, 60];
    w.forEach((ww, i) => {
      const x = i < 3 ? 52 : 28;
      barra(x, 12 + i * 10.4 + (i < 3 ? 0 : 3), Math.min(ww, i < 3 ? 94 : 112), 3.4, 0.6);
    });
  } else {
    const r = 5;
    sombra(18, 2, 134, 114, 3, r);
    const pg = svgEl('g', { transform: `rotate(${r} 85 59)` }, g);
    svgEl('rect', { x: 18, y: 2, width: 134, height: 114, rx: 3, fill: 'var(--carta)', stroke: `rgba(${T}, 0.7)`, 'stroke-width': 1.2 / esc }, pg);
    svgEl('rect', { x: 28, y: 12, width: 18, height: 22, rx: 1.5, fill: `rgba(${T}, 0.7)`, filter: 'url(#ab-borra)' }, pg);
    const w = [78, 80, 70, 106, 108, 100, 106, 92, 60];
    w.forEach((ww, i) => {
      const x = i < 3 ? 52 : 28;
      svgEl('rect', { x, y: 12 + i * 10.4 + (i < 3 ? 0 : 3), width: Math.min(ww, i < 3 ? 94 : 112), height: 3.4, rx: 1.7, fill: `rgba(${T}, ${i % 3 === 1 ? 0.28 : 0.55})`, filter: i % 2 ? 'url(#ab-borra)' : '' }, pg);
    });
    // speckle, a hole and a stain
    svgEl('ellipse', { cx: 118, cy: 84, rx: 22, ry: 15, fill: `rgba(${COR.laranja}, 0.16)` }, pg);
    svgEl('circle', { cx: 128, cy: 28, r: 9, fill: `rgba(${T}, 0.82)` }, pg);
    for (let i = 0; i < 34; i++) {
      const px = 22 + ((i * 53) % 126), py = 6 + ((i * 37) % 106);
      svgEl('rect', { x: px, y: py, width: 1.8, height: 1.8, fill: i % 3 ? `rgba(${T}, 0.8)` : 'rgba(255,255,255,0.95)' }, pg);
    }
  }
}
