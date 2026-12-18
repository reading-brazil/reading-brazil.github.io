// Result 1. Cost against accuracy, one dot per engine (the paper's Figure 1, from Tables 3 and 5). The plate opens on
// the Brazilian forms: median seconds per page on a logarithmic axis, field-value recall up. The dashed line is the
// cost-accuracy frontier, the engines no other beats on both axes. Then every dot slides to its place on the identity
// documents, where Tesseract and EasyOCR fall to 0.24 and 0.486 and Surya rises to 0.921. The two tabs switch the view
// at any time. Vertical bars are the 95% intervals of Table 3. Labels are placed by a small collision search, so no
// label sits on another; the ones that do not fit show on hover.
import { ligar, esc, svgEl, lerp, limitar, suave, COR } from './cap-base.js';

const DIC = {
  en: {
    abas: ['Brazilian forms', 'Identity documents'], n: 'n=50',
    eixoX: 'Median processing time (s/page, log scale)', eixoY: 'Field-value recall (FVR)',
    vlm: 'vision-language model', ocr: 'OCR engine', front: 'cost-accuracy frontier', ic: '95% interval',
    tipoVlm: 'vision-language model', tipoOcr: 'OCR engine',
    dica: (d) => `<b>${d.nome}</b> ${d.tipo}${d.params ? ', ' + d.params : ''}, on the ${d.device}.<br>FVR ${d.v} <i>[${d.lo}, ${d.hi}]</i>, ${d.t} s per page.`,
    replay: 'Play again',
    legenda: 'Time is the median per page on one consumer machine, on a logarithmic scale, and the vertical bars are 95% intervals. The dashed line is the cost-accuracy frontier, the engines no other beats on both axes. The numbers are the paper\u2019s (Tables 3 and 5).',
    alt: 'A chart of field-value recall against median processing time per page for 14 engines. On the Brazilian forms, Qwen2.5-VL reads 0.97 of the field values, Surya and GLM-OCR 0.965, and Tesseract 0.918 at the lowest time. On the identity documents the engines move. Surya is highest at 0.921, DeepSeek-OCR is the best vision-language model at 0.864, and the legacy classical engines fall to 0.486 for EasyOCR and 0.24 for Tesseract.',
  },
  pt: {
    abas: ['Formulários brasileiros', 'Documentos de identidade'], n: 'n=50',
    eixoX: 'Tempo mediano de processamento (s/página, escala log)', eixoY: 'Recall de valores de campo (FVR)',
    vlm: 'modelo de visão e linguagem', ocr: 'motor de OCR', front: 'fronteira custo-acurácia', ic: 'intervalo de 95%',
    tipoVlm: 'modelo de visão e linguagem', tipoOcr: 'motor de OCR',
    dica: (d) => `<b>${d.nome}</b> ${d.tipo}${d.params ? ', ' + d.params : ''}, na ${d.device}.<br>FVR ${d.v} <i>[${d.lo}, ${d.hi}]</i>, ${d.t} s por página.`,
    replay: 'Ver de novo',
    legenda: 'O tempo é a mediana por página em uma única máquina de consumo, em escala logarítmica, e as barras verticais são intervalos de 95%. A linha tracejada é a fronteira custo-acurácia, os motores que nenhum outro supera nos dois eixos. Os números são os do artigo (Tabelas 3 e 5).',
    alt: 'Um gráfico do recall de valores de campo contra o tempo mediano de processamento por página para 14 motores. Nos formulários brasileiros, o Qwen2.5-VL lê 0,97 dos valores de campo, o Surya e o GLM-OCR 0,965, e o Tesseract 0,918 com o menor tempo. Nos documentos de identidade os motores se movem. O Surya é o mais alto, com 0,921, o DeepSeek-OCR é o melhor modelo de visão e linguagem, com 0,864, e os motores clássicos antigos caem para 0,486 no EasyOCR e 0,24 no Tesseract.',
  },
  es: {
    abas: ['Formularios brasileños', 'Documentos de identidad'], n: 'n=50',
    eixoX: 'Tiempo mediano de procesamiento (s/página, escala log)', eixoY: 'Recall de valores de campo (FVR)',
    vlm: 'modelo de visión y lenguaje', ocr: 'motor de OCR', front: 'frontera costo-exactitud', ic: 'intervalo del 95%',
    tipoVlm: 'modelo de visión y lenguaje', tipoOcr: 'motor de OCR',
    dica: (d) => `<b>${d.nome}</b> ${d.tipo}${d.params ? ', ' + d.params : ''}, en la ${d.device}.<br>FVR ${d.v} <i>[${d.lo}, ${d.hi}]</i>, ${d.t} s por página.`,
    replay: 'Ver otra vez',
    legenda: 'El tiempo es la mediana por página en una sola máquina de consumo, en escala logarítmica, y las barras verticales son intervalos del 95%. La línea discontinua es la frontera costo-exactitud, los motores que ningún otro supera en los dos ejes. Los números son los del artículo (Tablas 3 y 5).',
    alt: 'Un gráfico del recall de valores de campo frente al tiempo mediano de procesamiento por página para 14 motores. En los formularios brasileños, Qwen2.5-VL lee 0,97 de los valores de campo, Surya y GLM-OCR 0,965, y Tesseract 0,918 con el menor tiempo. En los documentos de identidad los motores se mueven. Surya es el más alto, con 0,921, DeepSeek-OCR es el mejor modelo de visión y lenguaje, con 0,864, y los motores clásicos antiguos caen a 0,486 en EasyOCR y 0,24 en Tesseract.',
  },
};

const VISTAS = ['forms', 'ids'];
const DOM = {
  forms: { x: [0.62, 13.5], xt: [1, 2, 5, 10], y: [0.75, 1.0], yt: [0.75, 0.8, 0.85, 0.9, 0.95, 1.0] },
  ids: { x: [0.13, 27], xt: [0.2, 0.5, 1, 2, 5, 10, 20], y: [0.15, 1.0], yt: [0.2, 0.4, 0.6, 0.8, 1.0] },
};
// engines that carry their score in the label, per view
const NOTAVEIS = { forms: ['qwen25-vl', 'surya', 'glm-ocr'], ids: ['surya', 'deepseek-ocr', 'tesseract', 'easyocr'] };

function geometria(bucket) {
  if (bucket === 'largo') return { W: 760, H: 500, L: 62, R: 26, T: 16, B: 62, fs: 14, tk: 13.5, rm: 6.6 };
  return { W: 400, H: 470, L: 46, R: 14, T: 12, B: 56, fs: 11.5, tk: 11, rm: 5.6 };
}

export function iniciar(figura, site) {
  const ENG = site.fatos.engines;
  const N = ENG.length;
  let G = null, P = null, refs = null, gsapRef = null, alvoAtual = 0;

  // frontier of a view: engines no other beats on both axes (faster and more accurate), as the paper defines it
  const frontierDe = (v) => ENG.filter((a) => !ENG.some((b) => b !== a && b.t[v] < a.t[v] && b[v][0] > a[v][0])).sort((a, b) => a.t[v] - b.t[v]);

  function mapa(v) {
    const d = DOM[v], w = G.W - G.L - G.R, h = G.H - G.T - G.B;
    const fx = (t) => G.L + (Math.log(t / d.x[0]) / Math.log(d.x[1] / d.x[0])) * w;
    const fy = (f) => G.T + h - ((f - d.y[0]) / (d.y[1] - d.y[0])) * h;
    return { fx, fy };
  }

  // label search: each label tries a ring of positions around its dot and takes the first free one
  function rotulos(v, t) {
    const M = mapa(v), fs = G.fs;
    const caixas = [], saida = {};
    const dots = ENG.map((e) => ({ e, x: M.fx(e.t[v]), y: M.fy(e[v][0]) }));
    const obst = dots.map((p) => ({ x0: p.x - 8, x1: p.x + 8, y0: p.y - 8, y1: p.y + 8, id: p.e.id }));
    // the frontier steps are obstacles too, so a label never sits on the dashed line
    const fr = frontierDe(v).map((e) => [M.fx(e.t[v]), M.fy(e[v][0])]);
    for (let i = 1; i < fr.length; i++) {
      const [xa, ya] = fr[i - 1], [xb, yb] = fr[i];
      obst.push({ x0: Math.min(xa, xb), x1: Math.max(xa, xb), y0: ya - 2.5, y1: ya + 2.5, id: null });
      obst.push({ x0: xb - 2.5, x1: xb + 2.5, y0: Math.min(ya, yb), y1: Math.max(ya, yb), id: null });
    }
    const prio = ['surya', 'qwen25-vl', 'glm-ocr', 'deepseek-ocr', 'tesseract', 'easyocr'];
    const ordem = [...dots].sort((a, b) => {
      const pa = prio.indexOf(a.e.id), pb = prio.indexOf(b.e.id);
      return (pa < 0 ? 99 : pa) - (pb < 0 ? 99 : pb) || a.y - b.y;
    });
    const dentro = (b) => b.x0 >= G.L - 4 && b.x1 <= G.W - 4 && b.y0 >= G.T - 4 && b.y1 <= G.H - G.B + 2;
    const choca = (a, b) => a.x0 < b.x1 && a.x1 > b.x0 && a.y0 < b.y1 && a.y1 > b.y0;
    for (const p of ordem) {
      const notavel = NOTAVEIS[v].includes(p.e.id);
      const texto = p.e.name + (notavel ? ' ' + site.fmt(p.e[v][0], String(p.e[v][0]).split('.')[1].length) : '');
      const w = texto.length * fs * 0.56 + 8, h = fs + 3;
      const r = G.rm + 3;
      const cand = [];
      for (const k of [1, 1.9, 2.8]) {
        cand.push(
          { ax: 'start', dx: r * k, dy: fs * 0.34 }, { ax: 'end', dx: -r * k, dy: fs * 0.34 },
          { ax: 'middle', dx: 0, dy: -(r * k + 2) }, { ax: 'middle', dx: 0, dy: r * k + fs * 0.9 },
          { ax: 'start', dx: r * k * 0.8, dy: -r * k * 0.7 }, { ax: 'start', dx: r * k * 0.8, dy: r * k * 0.7 + fs * 0.7 },
          { ax: 'end', dx: -r * k * 0.8, dy: -r * k * 0.7 }, { ax: 'end', dx: -r * k * 0.8, dy: r * k * 0.7 + fs * 0.7 },
        );
      }
      let achou = null;
      for (const c of cand) {
        const x0 = c.ax === 'start' ? p.x + c.dx : c.ax === 'end' ? p.x + c.dx - w : p.x + c.dx - w / 2;
        const b = { x0, x1: x0 + w, y0: p.y + c.dy - fs * 0.86, y1: p.y + c.dy - fs * 0.86 + h };
        if (!dentro(b)) continue;
        if (caixas.some((o) => choca(b, o))) continue;
        if (obst.some((o) => o.id !== p.e.id && choca(b, o))) continue;
        achou = { c, b };
        break;
      }
      if (achou) { caixas.push(achou.b); saida[p.e.id] = { ax: achou.c.ax, dx: achou.c.dx, dy: achou.c.dy, texto, mostrar: true }; }
      else saida[p.e.id] = { ax: 'start', dx: r, dy: fs * 0.34, texto, mostrar: false };
    }
    return saida;
  }

  function aplicar() {
    if (!refs) return;
    const e = suave(limitar(P.m, 0, 1));
    const Mf = refs.M.forms, Mi = refs.M.ids;
    ENG.forEach((eng, i) => {
      const r = refs.pts[i];
      const x = lerp(Mf.fx(eng.t.forms), Mi.fx(eng.t.ids), e);
      const y = lerp(Mf.fy(eng.forms[0]), Mi.fy(eng.ids[0]), e);
      const ent = limitar((P.ent * (N + 7) - i) / 7, 0, 1);
      const entE = 1 - Math.pow(1 - ent, 3);
      r.g.setAttribute('transform', `translate(${x.toFixed(2)} ${(y + (1 - entE) * 26).toFixed(2)}) scale(${(0.35 + 0.65 * entE).toFixed(3)})`);
      r.g.style.opacity = ent.toFixed(3);
      const hi = lerp(Mf.fy(eng.forms[2]) - Mf.fy(eng.forms[0]), Mi.fy(eng.ids[2]) - Mi.fy(eng.ids[0]), e);
      const lo = lerp(Mf.fy(eng.forms[1]) - Mf.fy(eng.forms[0]), Mi.fy(eng.ids[1]) - Mi.fy(eng.ids[0]), e);
      r.bar.setAttribute('y1', hi.toFixed(2)); r.bar.setAttribute('y2', lo.toFixed(2));
      r.cap1.setAttribute('y1', hi.toFixed(2)); r.cap1.setAttribute('y2', hi.toFixed(2));
      r.cap2.setAttribute('y1', lo.toFixed(2)); r.cap2.setAttribute('y2', lo.toFixed(2));
      // label follows the dot, using the offsets of the view it is closest to
      const v = e < 0.5 ? 'forms' : 'ids';
      const L = refs.lab[v][eng.id];
      r.rot.setAttribute('x', (x + L.dx).toFixed(2));
      r.rot.setAttribute('y', (y + L.dy).toFixed(2));
      r.rot.setAttribute('text-anchor', L.ax);
      if (r.rot.dataset.v !== v) { r.rot.textContent = L.texto; r.rot.dataset.v = v; }
      r.rot.style.opacity = L.mostrar ? limitar(P.lab, 0, 1).toFixed(3) : 0;
      r.g.classList.toggle('r1-sem-rotulo', !L.mostrar);
    });
    refs.grade.forms.style.opacity = (1 - limitar(e * 2, 0, 1)).toFixed(3);
    refs.grade.ids.style.opacity = limitar(e * 2 - 1, 0, 1).toFixed(3);
    VISTAS.forEach((v, k) => {
      const f = refs.front[v];
      const vis = k === 0 ? 1 - limitar(e * 2.4, 0, 1) : limitar(e * 2.4 - 1.4, 0, 1);
      f.style.opacity = vis.toFixed(3);
      f._mp.style.strokeDashoffset = (f._len * (1 - limitar(P.fr[k], 0, 1))).toFixed(2);
    });
    const aba = e >= 0.5 ? 1 : 0;
    refs.abas.forEach((b, k) => { b.setAttribute('aria-pressed', String(k === aba)); b.classList.toggle('on', k === aba); });
  }

  function estadoFinal(v) {
    P.m = v; P.ent = 1; P.lab = 1; P.fr = [1, 1];
    aplicar();
  }

  // switching tabs: finish the opening, then slide the dots
  function ir(v) {
    if (!refs) return;
    alvoAtual = v;
    const tl = figura._tl;
    if (tl && tl.progress() < 1) { tl.progress(1); }
    if (!gsapRef || site.reduzido) { estadoFinal(v); return; }
    gsapRef.killTweensOf(P);
    const dur = 1.25;
    gsapRef.to(P, { lab: 0, duration: 0.15, onUpdate: aplicar });
    gsapRef.to(P, { m: v, duration: dur, delay: 0.1, ease: 'power2.inOut', onUpdate: aplicar });
    P.fr[v] = 0;
    gsapRef.to(P.fr, { [v]: 1, duration: 0.8, delay: 0.1 + dur * 0.8, ease: 'power1.inOut', onUpdate: aplicar });
    gsapRef.to(P, { lab: 1, duration: 0.45, delay: 0.1 + dur, onUpdate: aplicar });
  }

  const cfg = {
    nome: 'r1', css: ['cap-r1'], dic: DIC, classe: 'cc-placa',
    bucket: (W) => (W >= 640 ? 'largo' : 'estreito'),
    texto: ({ t }) => ({ alt: t.alt, legenda: t.legenda }),

    montar({ vista, t, bucket }) {
      G = geometria(bucket);
      const M = { forms: mapa('forms'), ids: mapa('ids') };
      P = { m: 1, ent: 1, lab: 1, fr: [1, 1] };
      vista.innerHTML = `
        <div class="r1-cab">
          <div class="r1-abas" role="group">${t.abas.map((a, k) => `<button type="button" class="r1-aba" data-v="${k}" aria-pressed="false">${esc(a)} <small>${esc(t.n)}</small></button>`).join('')}</div>
        </div>
        <div class="r1-quadro">
          <svg class="r1-svg" viewBox="0 0 ${G.W} ${G.H}" role="presentation" focusable="false"></svg>
          <div class="cc-dica" role="tooltip" hidden></div>
        </div>
        <ul class="r1-leg" aria-hidden="true">
          <li><svg width="14" height="14" viewBox="0 0 14 14"><circle cx="7" cy="7" r="5.2" fill="var(--azul)"/></svg>${esc(t.vlm)}</li>
          <li><svg width="14" height="14" viewBox="0 0 14 14"><rect x="1.8" y="1.8" width="10.4" height="10.4" fill="var(--laranja)"/></svg>${esc(t.ocr)}</li>
          <li><svg width="26" height="14" viewBox="0 0 26 14"><path d="M1 12 H10 V7 H18 V2 H25" fill="none" stroke="var(--nanquim)" stroke-width="1.6" stroke-dasharray="4 3"/></svg>${esc(t.front)}</li>
          <li><svg width="14" height="14" viewBox="0 0 14 14"><path d="M7 1 V13 M4 1 H10 M4 13 H10" stroke="var(--sepia)" stroke-width="1.4" fill="none"/></svg>${esc(t.ic)}</li>
        </ul>`;
      const svg = vista.querySelector('.r1-svg');
      const gG = svgEl('g', { class: 'r1-grades' }, svg);
      const grade = {};
      VISTAS.forEach((v) => {
        const d = DOM[v], g = svgEl('g', { class: 'r1-grade r1-grade-' + v }, gG);
        const base = G.H - G.B;
        d.yt.forEach((f) => {
          const y = M[v].fy(f);
          svgEl('line', { class: 'r1-gl', x1: G.L, x2: G.W - G.R, y1: y, y2: y }, g);
          const tx = svgEl('text', { class: 'r1-tk', x: G.L - 8, y: y + G.tk * 0.34, 'text-anchor': 'end', 'font-size': G.tk }, g);
          tx.textContent = site.fmt(f, v === 'forms' ? 2 : 1);
        });
        d.xt.forEach((x) => {
          const px = M[v].fx(x);
          svgEl('line', { class: 'r1-gl', x1: px, x2: px, y1: G.T, y2: base }, g);
          const tx = svgEl('text', { class: 'r1-tk', x: px, y: base + G.tk + 6, 'text-anchor': 'middle', 'font-size': G.tk }, g);
          tx.textContent = site.fmt(x, x < 1 ? 1 : 0);
        });
        grade[v] = g;
      });
      svgEl('rect', { class: 'r1-moldura', x: G.L, y: G.T, width: G.W - G.L - G.R, height: G.H - G.T - G.B }, svg);
      const tx = svgEl('text', { class: 'r1-eixo', x: G.L + (G.W - G.L - G.R) / 2, y: G.H - 8, 'text-anchor': 'middle', 'font-size': G.tk + 0.5 }, svg);
      tx.textContent = t.eixoX;
      const ty = svgEl('text', { class: 'r1-eixo', transform: `translate(14 ${G.T + (G.H - G.T - G.B) / 2}) rotate(-90)`, 'text-anchor': 'middle', 'font-size': G.tk + 0.5 }, svg);
      ty.textContent = t.eixoY;

      // frontiers
      // the frontier stays dashed; a mask path with its own dash offset draws it on
      const front = {};
      const defs = svgEl('defs', {}, svg);
      VISTAS.forEach((v) => {
        const f = frontierDe(v);
        let d = '';
        f.forEach((e, i) => {
          const x = M[v].fx(e.t[v]), y = M[v].fy(e[v][0]);
          d += i === 0 ? `M${x.toFixed(1)} ${y.toFixed(1)}` : ` H${x.toFixed(1)} V${y.toFixed(1)}`;
        });
        const mk = svgEl('mask', { id: 'r1-m-' + v, maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: G.W, height: G.H }, defs);
        const mp = svgEl('path', { d, fill: 'none', stroke: '#fff', 'stroke-width': 10, 'stroke-linecap': 'butt' }, mk);
        const len = mp.getTotalLength();
        mp.style.strokeDasharray = `${len} ${len}`;
        const p = svgEl('path', { class: 'r1-front', d, mask: `url(#r1-m-${v})` }, svg);
        p._len = len; p._mp = mp;
        front[v] = p;
      });

      const lab = { forms: rotulos('forms', t), ids: rotulos('ids', t) };
      const gP = svgEl('g', { class: 'r1-pontos' }, svg);
      const dica = vista.querySelector('.cc-dica');
      const quadro = vista.querySelector('.r1-quadro');
      const pts = ENG.map((e) => {
        const g = svgEl('g', { class: 'r1-pt r1-' + e.type + (e.allrounder ? ' r1-ar' : ''), tabindex: 0, 'data-id': e.id, role: 'img' }, gP);
        const cor = e.type === 'vlm' ? 'azul' : 'laranja';
        const bar = svgEl('line', { class: 'r1-ic', x1: 0, x2: 0, y1: 0, y2: 0, stroke: `rgba(${COR[cor]}, 0.55)` }, g);
        const cap1 = svgEl('line', { class: 'r1-ic', x1: -3.2, x2: 3.2, y1: 0, y2: 0, stroke: `rgba(${COR[cor]}, 0.55)` }, g);
        const cap2 = svgEl('line', { class: 'r1-ic', x1: -3.2, x2: 3.2, y1: 0, y2: 0, stroke: `rgba(${COR[cor]}, 0.55)` }, g);
        if (e.type === 'vlm') svgEl('circle', { class: 'r1-mk', r: G.rm, fill: `var(--${cor})` }, g);
        else svgEl('rect', { class: 'r1-mk', x: -G.rm, y: -G.rm, width: G.rm * 2, height: G.rm * 2, fill: `var(--${cor})` }, g);
        const rot = svgEl('text', { class: 'r1-rot', 'font-size': G.fs, fill: `var(--${cor === 'azul' ? 'azul-escuro' : 'laranja-escuro'})` }, gP);
        rot.dataset.id = e.id;
        const mostrar = () => {
          const view = P.m < 0.5 ? 'forms' : 'ids';
          const v = e[view];
          const dec = (x) => site.fmt(x, String(x).split('.')[1].length);
          dica.innerHTML = t.dica({ nome: esc(e.name), tipo: e.type === 'vlm' ? t.tipoVlm : t.tipoOcr, params: e.params || '', device: e.device,
            v: dec(v[0]), lo: dec(v[1]), hi: dec(v[2]), t: new Intl.NumberFormat(site.locale(), { maximumFractionDigits: 2 }).format(e.t[view]) });
          dica.hidden = false;
          const q = quadro.getBoundingClientRect(), a = g.getBoundingClientRect();
          const cx = a.left - q.left + a.width / 2, cy = a.top - q.top;
          dica.style.left = Math.max(10, Math.min(q.width - 10, cx)) + 'px';
          dica.style.top = cy + 'px';
          dica.style.transform = `translate(${cx < q.width * 0.22 ? '0' : cx > q.width * 0.78 ? '-100%' : '-50%'}, calc(-100% - 10px))`;
          g.classList.add('r1-foco');
        };
        const esconder = () => { dica.hidden = true; g.classList.remove('r1-foco'); };
        g.addEventListener('pointerenter', mostrar);
        g.addEventListener('pointerleave', esconder);
        g.addEventListener('focus', mostrar);
        g.addEventListener('blur', esconder);
        g.addEventListener('click', (ev) => { ev.stopPropagation(); mostrar(); });
        g.setAttribute('aria-label', e.name);
        return { g, bar, cap1, cap2, rot };
      });
      quadro.addEventListener('click', () => { dica.hidden = true; });

      refs = { pts, grade, front, lab, M, abas: [...vista.querySelectorAll('.r1-aba')], eixoY: ty, tituloY: t.eixoY, svg };
      refs.abas.forEach((b) => b.addEventListener('click', () => ir(Number(b.dataset.v))));
      aplicar();
      return refs;
    },

    final() { estadoFinal(1); },

    animar({ gsap }) {
      gsapRef = gsap;
      const tl = gsap.timeline({ paused: true, onUpdate: aplicar });
      P.m = 0; P.ent = 0; P.lab = 0; P.fr = [0, 0];
      aplicar();
      tl.to(P, { ent: 1, duration: 1.7, ease: 'none' }, 0.1);
      tl.to(P.fr, { 0: 1, duration: 1.1, ease: 'power1.inOut' }, 1.4);
      tl.to(P, { lab: 1, duration: 0.5 }, 2.2);
      tl.to(P, { lab: 0, duration: 0.3 }, 4.4);
      tl.to(P, { m: 1, duration: 1.7, ease: 'power2.inOut' }, 4.6);
      tl.to(P.fr, { 1: 1, duration: 1.0, ease: 'power1.inOut' }, 6.1);
      tl.to(P, { lab: 1, duration: 0.5 }, 6.7);
      return tl;
    },
  };
  ligar(figura, site, cfg);
}
