// Result 3. The forms gold, in three beats. First a Brazilian form beside the key-value gold it inherited: three of its
// entries are flagged (a printed checkbox instruction cut off mid-word, a column label linked as if it were a value,
// a CPF recorded as 674... where the document reads 574...). Then the gold is rebuilt from the images and only legibly
// filled values stay. Last, two annotators each compare a random sample of 250 of the 1,428 scored fields with the
// images, and the dots of the sample light up one by one. Neither finds an error. The tabs jump to any beat.
// Schematic: the form and its entries are drawings. The counts and the interval are the paper's.
import { ligar, esc, svgEl, limitar, suave, contar, COR } from './cap-base.js';

const DIC = {
  en: {
    passos: ['Inherited gold', 'Rebuilt from the images', 'Checked by two annotators'],
    hdrA: 'Key-value gold inherited from the benchmark', hdrB: 'Gold rebuilt from the images',
    flags: { errado: 'wrong value', instr: 'printed instruction', rotulo: 'label as value' },
    dicas: {
      errado: '<b>Wrong value.</b> <i>A CPF the gold records as 674... reads 574... in the document.</i>',
      instr: '<b>Printed instruction.</b> <i>About a fifth of its field values are printed checkbox instructions rather than filled-in data, often cut off mid-word.</i>',
      rotulo: '<b>Label linked as a value.</b> <i>On table-heavy forms, column headers and labels are linked as if they were values.</i>',
    },
    anot: ['Annotator 1', 'Annotator 2'], de: 'of',
    resErros: 'errors found', resAcc: 'field-level accuracy', resWilson: 'Wilson 95% interval', resAcordo: 'full agreement between the two annotators',
    n1: 'scored fields in the rebuilt forms gold.', n2: 'fields compared with the images by each of the two annotators, in a random sample.', n3: 'errors found by either of them.',
    esquema: 'Schematic', replay: 'Play again',
    legenda: 'The form and its entries are a schematic. Each dot is one of the 1,428 scored fields and the lit dots are an annotator\u2019s random sample of 250. The counts and the interval are the paper\u2019s.',
    alt: 'A Brazilian form beside the key-value gold it inherited. Three entries are flagged, a printed checkbox instruction cut off mid-word, a column label linked as a value, and a CPF recorded as 674 where the document reads 574. The gold is rebuilt from the images and only legibly filled values stay. Then two annotators each compare a random sample of 250 of the 1,428 scored fields with the images. Neither finds an error, so field-level accuracy is 1.00 with a Wilson 95% interval of 0.985 to 1.000.',
  },
  pt: {
    passos: ['Gabarito herdado', 'Refeito a partir das imagens', 'Conferido por dois anotadores'],
    hdrA: 'Gabarito chave-valor herdado do benchmark', hdrB: 'Gabarito refeito a partir das imagens',
    flags: { errado: 'valor errado', instr: 'instrução impressa', rotulo: 'rótulo como valor' },
    dicas: {
      errado: '<b>Valor errado.</b> <i>Um CPF que o gabarito registra como 674... aparece como 574... no documento.</i>',
      instr: '<b>Instrução impressa.</b> <i>Cerca de um quinto dos valores de campo são instruções impressas de caixas de seleção, e não dados preenchidos, muitas vezes cortadas no meio de uma palavra.</i>',
      rotulo: '<b>Rótulo ligado como valor.</b> <i>Em formulários com muitas tabelas, cabeçalhos de coluna e rótulos são ligados como se fossem valores.</i>',
    },
    anot: ['Anotador 1', 'Anotador 2'], de: 'de',
    resErros: 'erros encontrados', resAcc: 'acurácia por campo', resWilson: 'intervalo de Wilson de 95%', resAcordo: 'concordância total entre os dois anotadores',
    n1: 'campos avaliados no gabarito reconstruído dos formulários.', n2: 'campos comparados com as imagens por cada um dos dois anotadores, em uma amostra aleatória.', n3: 'erros encontrados por qualquer um deles.',
    esquema: 'Esquema', replay: 'Ver de novo',
    legenda: 'O formulário e suas entradas são um esquema. Cada ponto é um dos 1.428 campos avaliados e os pontos acesos são a amostra aleatória de 250 de um anotador. As contagens e o intervalo são os do artigo.',
    alt: 'Um formulário brasileiro ao lado do gabarito chave-valor que ele herdou. Três entradas estão marcadas, uma instrução impressa de caixa de seleção cortada no meio de uma palavra, um rótulo de coluna ligado como valor e um CPF registrado como 674 onde o documento mostra 574. O gabarito é refeito a partir das imagens e só ficam os valores preenchidos de forma legível. Depois, dois anotadores comparam, cada um, uma amostra aleatória de 250 dos 1.428 campos avaliados com as imagens. Nenhum encontra erro, então a acurácia por campo é 1,00, com intervalo de Wilson de 95% de 0,985 a 1,000.',
  },
  es: {
    passos: ['Referencia heredada', 'Rehecha desde las imágenes', 'Revisada por dos anotadores'],
    hdrA: 'Referencia clave-valor heredada del benchmark', hdrB: 'Referencia rehecha desde las imágenes',
    flags: { errado: 'valor erróneo', instr: 'instrucción impresa', rotulo: 'rótulo como valor' },
    dicas: {
      errado: '<b>Valor erróneo.</b> <i>Un CPF que la referencia registra como 674... aparece como 574... en el documento.</i>',
      instr: '<b>Instrucción impresa.</b> <i>Cerca de una quinta parte de sus valores de campo son instrucciones impresas de casillas de verificación, y no datos rellenados, a menudo cortadas a mitad de palabra.</i>',
      rotulo: '<b>Rótulo enlazado como valor.</b> <i>En formularios con muchas tablas, los encabezados de columna y los rótulos se enlazan como si fueran valores.</i>',
    },
    anot: ['Anotador 1', 'Anotador 2'], de: 'de',
    resErros: 'errores encontrados', resAcc: 'exactitud por campo', resWilson: 'intervalo de Wilson del 95%', resAcordo: 'acuerdo total entre los dos anotadores',
    n1: 'campos evaluados en la referencia reconstruida de los formularios.', n2: 'campos comparados con las imágenes por cada uno de los dos anotadores, en una muestra aleatoria.', n3: 'errores encontrados por cualquiera de ellos.',
    esquema: 'Esquema', replay: 'Ver otra vez',
    legenda: 'El formulario y sus entradas son un esquema. Cada punto es uno de los 1.428 campos evaluados y los puntos encendidos son la muestra aleatoria de 250 de un anotador. Los conteos y el intervalo son los del artículo.',
    alt: 'Un formulario brasileño junto a la referencia clave-valor que heredó. Tres entradas están marcadas, una instrucción impresa de casilla cortada a mitad de palabra, un rótulo de columna enlazado como valor y un CPF registrado como 674 donde el documento muestra 574. La referencia se rehace desde las imágenes y solo quedan los valores rellenados de forma legible. Luego, dos anotadores comparan, cada uno, una muestra aleatoria de 250 de los 1.428 campos evaluados con las imágenes. Ninguno encuentra un error, así que la exactitud por campo es 1,00, con un intervalo de Wilson del 95% de 0,985 a 1,000.',
  },
};

// the entries of the schematic form. est: ok, or the kind of defect the paper describes
const MID = '\u00b7\u00b7\u00b7';
const ENT = [
  { chave: 'Nome', valor: 'Maria Souza', est: 'ok' },
  { chave: 'CPF', valor: `674.${MID}.${MID}-\u00b7\u00b7`, novo: `574.${MID}.${MID}-\u00b7\u00b7`, est: 'errado' },
  { chave: 'Data', valor: '12/03/2024', est: 'ok' },
  { chave: 'Marque', valor: 'Se n\u00e3o possuir plano de sa\u00fa', est: 'instr' },
  { chave: 'Item', valor: 'Qtd.', est: 'rotulo' },
];

function rnd(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

function geometria(bucket) {
  if (bucket === 'largo') {
    return { W: 760, H: 372, estreito: false,
      form: { x: 16, y: 12, w: 330, h: 348 }, rowTop: (i) => 72 + i * 58, rowH: 40,
      chip: { x: 412, w: 332, h: 44, y: (i) => 70 + i * 58 }, hdrA: [412, 46],
      grade: { c: 6, cols: 42, xs: [20, 288], y: 62, lab: 42, cnt: 62 + 204 + 24 },
      res: { x: 568, y: 70 }, oy3: 20, fs: 13.2, H3: 372 };
  }
  return { W: 400, H: 548, estreito: true,
    form: { x: 8, y: 8, w: 384, h: 262 }, rowTop: (i) => 44 + i * 44, rowH: 36,
    chip: { x: 8, w: 384, h: 38, y: (i) => 316 + i * 46 }, hdrA: [8, 298],
    grade: { c: 4.1, cols: 42, xs: [14, 214], y: 64, lab: 46, cnt: 64 + 139.4 + 20 },
    res: { x: 10, y: 262 }, oy3: 0, fs: 12, H3: 374 };
}

export function iniciar(figura, site) {
  const GOLD = site.fatos.gold;
  let P, refs, gsapRef, G;
  const novoP = (fim) => ({ ph1: fim ? 1 : 0, flag: fim ? 1 : 0, fix: fim ? 1 : 0, p3: fim ? 1 : 0, scan: fim ? 1 : 0, res: fim ? 1 : 0 });

  function aplicar() {
    if (!refs) return;
    const R = refs;
    const A = P.ph1 * (1 - P.p3);
    // the plate shrinks to the height of the third beat, which is shorter on a narrow screen
    R.svg.setAttribute('viewBox', `0 0 ${G.W} ${(G.H + (G.H3 - G.H) * suave(limitar(P.p3, 0, 1))).toFixed(1)}`);
    R.gA.style.opacity = A.toFixed(3);
    R.gA.style.pointerEvents = A < 0.2 ? 'none' : '';
    const fl = limitar(P.flag, 0, 1);
    R.entradas.forEach((en, i) => {
      const ent = limitar((P.ph1 * 7 - 1.2 - i * 0.9) / 1.5, 0, 1);
      const ruim = en.def.est !== 'ok';
      const some = en.def.est === 'instr' || en.def.est === 'rotulo';
      en.g.style.opacity = (ent * (some ? 1 - P.fix : 1)).toFixed(3);
      en.fantasma.style.opacity = (some ? ent * P.fix : 0).toFixed(3);
      en.cx.style.opacity = (ent * (some ? 1 - P.fix : 1)).toFixed(3);
      const corte = en.def.est === 'errado' && P.fix > 0.5 ? `rgba(${COR.verde}, 0.85)` : ruim && fl > 0.5 && P.fix < 0.5 ? `rgba(${COR.verm}, 0.8)` : `rgba(${COR.tinta}, 0.3)`;
      en.cx.setAttribute('stroke', corte);
      if (ruim) {
        en.flag.style.opacity = (fl * (1 - P.fix) * ent).toFixed(3);
        en.flag.setAttribute('transform', `translate(0 ${((1 - fl) * 5).toFixed(2)})`);
        en.aneis.forEach((a) => { a.style.opacity = (fl * (1 - P.fix) * ent).toFixed(3); });
        en.barra.setAttribute('fill', en.def.est === 'errado' && P.fix > 0.5 ? `rgb(${COR.verde})` : fl > 0.3 && P.fix < 0.5 ? `rgb(${COR.verm})` : `rgba(${COR.tinta}, 0.55)`);
      } else {
        en.barra.setAttribute('fill', P.fix > 0.5 ? `rgb(${COR.verde})` : `rgba(${COR.tinta}, 0.55)`);
      }
      if (en.tick) en.tick.style.opacity = (P.fix * ent).toFixed(3);
      if (en.def.est === 'errado') {
        en.velho.style.opacity = (1 - P.fix).toFixed(3);
        en.risco.style.opacity = (fl * (1 - P.fix)).toFixed(3);
        en.novo.style.opacity = P.fix.toFixed(3);
      }
      if (en.campo) en.campo.style.opacity = (P.fix * ent).toFixed(3);
    });
    R.hdrA.style.opacity = (1 - P.fix).toFixed(3);
    R.hdrB.style.opacity = P.fix.toFixed(3);
    // beat three
    R.gB.style.opacity = P.p3.toFixed(3);
    R.gB.style.pointerEvents = P.p3 < 0.2 ? 'none' : '';
    const n = Math.floor(limitar(P.scan, 0, 1) * GOLD.sampled + 1e-6);
    if (n !== R.ultimo) {
      R.paineis.forEach((p) => {
        if (n > R.ultimo) for (let a = R.ultimo; a < n; a++) p.luz[a].setAttribute('opacity', 1);
        else for (let a = R.ultimo - 1; a >= n; a--) p.luz[a].setAttribute('opacity', 0);
        p.cnt.textContent = site.fmt(n) + ' ' + R.de + ' ' + site.fmt(GOLD.fields);
      });
      R.ultimo = n;
    }
    const rs = limitar(P.res, 0, 1);
    R.res.style.opacity = rs.toFixed(3);
    R.res.setAttribute('transform', `translate(${G.res.x} ${(G.res.y + G.oy3 + (1 - rs) * 8).toFixed(2)})`);
    const fase = P.p3 > 0.5 ? 2 : P.fix > 0.5 ? 1 : 0;
    R.passos.forEach((b, i) => { b.classList.toggle('on', i === fase); b.classList.toggle('feito', i < fase); b.setAttribute('aria-pressed', String(i === fase)); });
  }

  function ir(f) {
    if (!refs) return;
    const tl = figura._tl;
    if (tl && tl.progress() < 1) tl.progress(1);
    const alvo = f === 0 ? { ph1: 1, flag: 1, fix: 0, p3: 0, scan: 0, res: 0 }
      : f === 1 ? { ph1: 1, flag: 1, fix: 1, p3: 0, scan: 0, res: 0 }
      : { ph1: 1, flag: 1, fix: 1, p3: 1, scan: 1, res: 1 };
    if (!gsapRef || site.reduzido) { Object.assign(P, alvo); aplicar(); return; }
    gsapRef.killTweensOf(P);
    if (f === 2) {
      P.scan = 0; P.res = 0;
      gsapRef.to(P, { fix: 1, p3: 1, duration: 0.7, ease: 'power2.inOut', onUpdate: aplicar });
      gsapRef.to(P, { scan: 1, duration: 2.4, delay: 0.5, ease: 'power1.inOut', onUpdate: aplicar });
      gsapRef.to(P, { res: 1, duration: 0.7, delay: 2.6, onUpdate: aplicar });
    } else {
      gsapRef.to(P, { fix: alvo.fix, p3: 0, scan: 0, res: 0, duration: 0.7, ease: 'power2.inOut', onUpdate: aplicar });
    }
  }

  const cfg = {
    nome: 'r3', css: ['cap-r3'], dic: DIC, classe: 'cc-placa',
    bucket: (W) => (W >= 640 ? 'largo' : 'estreito'),
    texto: ({ t }) => ({ alt: t.alt, legenda: t.legenda }),

    montar({ vista, t, bucket }) {
      G = geometria(bucket);
      P = novoP(true);
      vista.innerHTML = `
        <ol class="r3-passos">${t.passos.map((p, i) => `<li><button type="button" class="r3-passo" data-f="${i}" aria-pressed="false"><b>${i + 1}</b><span>${esc(p)}</span></button></li>`).join('')}</ol>
        <div class="r3-palco">
          <svg class="r3-svg" viewBox="0 0 ${G.W} ${G.H}" role="presentation" focusable="false"></svg>
          <span class="cc-esquema r3-esquema">${esc(t.esquema)}</span>
          <div class="cc-dica" role="tooltip" hidden></div>
        </div>
        <ul class="r3-numeros">
          <li><span class="r3-n-linha"><b class="r3-n r3-n1 cc-num">${site.fmt(GOLD.fields)}</b><span>${esc(t.n1)}</span></span></li>
          <li><span class="r3-n-linha"><b class="r3-n r3-n2 cc-num">${site.fmt(GOLD.sampled)}</b><span>${esc(t.n2)}</span></span></li>
          <li><span class="r3-n-linha"><b class="r3-n r3-n3 cc-num">${site.fmt(GOLD.errors)}</b><span>${esc(t.n3)}</span></span></li>
        </ul>`;
      const svg = vista.querySelector('.r3-svg');
      const dica = vista.querySelector('.cc-dica');
      const palco = vista.querySelector('.r3-palco');
      const T = COR.tinta, fs = G.fs, F = G.form;
      const texto = (g, x, y, s, extra) => { const e = svgEl('text', Object.assign({ x, y, 'font-size': fs }, extra || {}), g); e.textContent = s; return e; };

      // beats one and two: the form, the gold entries and the threads between them
      const gA = svgEl('g', { class: 'r3-a' }, svg);
      svgEl('rect', { x: F.x + 4, y: F.y + 5, width: F.w, height: F.h, rx: 4, fill: `rgba(${T}, 0.15)` }, gA);
      svgEl('rect', { x: F.x, y: F.y, width: F.w, height: F.h, rx: 4, fill: 'var(--carta)', stroke: `rgba(${T}, 0.7)`, 'stroke-width': 1.2 }, gA);
      svgEl('rect', { x: F.x + 14, y: F.y + 12, width: F.w * 0.5, height: 12, rx: 2, fill: `rgba(${T}, 0.85)` }, gA);
      const selo = svgEl('g', { transform: `translate(${F.x + F.w - 30} ${F.y + 20})` }, gA);
      svgEl('circle', { r: 12, fill: 'none', stroke: `rgba(${COR.verm}, 0.75)`, 'stroke-width': 1.6 }, selo);
      svgEl('circle', { r: 7.5, fill: 'none', stroke: `rgba(${COR.verm}, 0.75)`, 'stroke-width': 1 }, selo);
      const xCampo = F.x + 70, wCampo = F.w - 86;
      const ring = (x, y, w, h, rx) => svgEl('rect', { x, y, width: w, height: h, rx, fill: 'none', stroke: `rgb(${COR.verm})`, 'stroke-width': 2, 'stroke-dasharray': '5 3', opacity: 0 }, gA);
      const formEls = ENT.map((def, i) => {
        const y = G.rowTop(i), h = G.rowH;
        const el = { aneis: [], campo: null };
        if (i < 3) {
          texto(gA, F.x + 14, y + h * 0.62, def.chave, { fill: 'var(--sepia)' });
          svgEl('rect', { x: xCampo, y, width: wCampo, height: h, rx: 3, fill: 'rgba(255,255,255,0.6)', stroke: `rgba(${T}, 0.4)` }, gA);
          texto(gA, xCampo + 10, y + h * 0.66, def.novo || def.valor, { fill: 'var(--azul)', 'font-style': 'italic', 'font-size': fs + 2.5 });
          el.campo = svgEl('rect', { x: xCampo - 3, y: y - 3, width: wCampo + 6, height: h + 6, rx: 5, fill: 'none', stroke: `rgb(${COR.verde})`, 'stroke-width': 2, opacity: 0 }, gA);
          if (i === 1) el.aneis.push(ring(xCampo - 4, y - 4, wCampo * 0.5, h + 8, 6));
        } else if (i === 3) {
          svgEl('rect', { x: F.x + 14, y: y + h * 0.25, width: 13, height: 13, fill: 'none', stroke: `rgba(${T}, 0.65)`, 'stroke-width': 1.3 }, gA);
          texto(gA, F.x + 36, y + h * 0.64, G.estreito ? 'Se n\u00e3o possuir plano de sa\u00fade, marque' : 'Se n\u00e3o possuir plano de sa\u00fade, marque aqui', { fill: `rgba(${T}, 0.7)` });
          el.aneis.push(ring(F.x + 8, y - 2, F.w - 16, h + 4, 5));
        } else {
          const cw = (F.w - 28) / 2, th = h / 2;
          [['Item', 'Qtd.'], ['Soro', '3']].forEach((linha, r) => linha.forEach((c, k) => {
            svgEl('rect', { x: F.x + 14 + k * cw, y: y + r * th, width: cw, height: th, fill: r === 0 ? `rgba(${T}, 0.12)` : 'rgba(255,255,255,0.6)', stroke: `rgba(${T}, 0.4)` }, gA);
            texto(gA, F.x + 14 + k * cw + 9, y + r * th + th * 0.7, c, r === 0 ? { 'font-weight': 650, fill: 'var(--nanquim)' } : { fill: 'var(--azul)', 'font-style': 'italic' });
          }));
          el.aneis.push(ring(F.x + 12, y - 2, cw * 2 + 4, th + 4, 3));
        }
        return el;
      });

      const hdrA = texto(gA, G.hdrA[0], G.hdrA[1], t.hdrA, { class: 'r3-hdr', 'font-size': fs + 0.5 });
      const hdrB = texto(gA, G.hdrA[0], G.hdrA[1], t.hdrB, { class: 'r3-hdr r3-hdr-ok', 'font-size': fs + 0.5 });
      const entradas = ENT.map((def, i) => {
        const C = G.chip, cy = C.y(i), cyc = cy + C.h / 2, rowC = G.rowTop(i) + G.rowH / 2;
        const bx = F.x + F.w - 4;
        const cx = svgEl('path', { class: 'r3-cx', d: G.estreito ? 'M0 0' : `M${bx} ${rowC} C${bx + 38} ${rowC} ${C.x - 38} ${cyc} ${C.x} ${cyc}`, fill: 'none', 'stroke-width': 1.5, stroke: `rgba(${T}, 0.3)` }, gA);
        const fantasma = svgEl('rect', { x: C.x, y: cy, width: C.w, height: C.h, rx: 6, fill: 'none', stroke: `rgba(${COR.verm}, 0.55)`, 'stroke-width': 1.3, 'stroke-dasharray': '5 4', opacity: 0 }, gA);
        const g = svgEl('g', { class: 'r3-ent r3-ent-' + def.est, tabindex: def.est === 'ok' ? -1 : 0 }, gA);
        svgEl('rect', { x: C.x + 2, y: cy + 3, width: C.w, height: C.h, rx: 6, fill: `rgba(${T}, 0.13)` }, g);
        svgEl('rect', { x: C.x, y: cy, width: C.w, height: C.h, rx: 6, fill: 'var(--carta)', stroke: `rgba(${T}, 0.55)`, 'stroke-width': 1.1 }, g);
        const barra = svgEl('rect', { x: C.x, y: cy, width: 5, height: C.h, rx: 2.5, fill: `rgba(${T}, 0.55)` }, g);
        texto(g, C.x + 16, cy + C.h * 0.38, def.chave, { fill: 'var(--sepia)', 'font-size': fs - 1.5, 'font-variant': 'small-caps', 'letter-spacing': '0.06em' });
        const velho = texto(g, C.x + 16, cy + C.h * 0.8, def.valor, { fill: 'var(--nanquim)', 'font-size': fs + 2 });
        const out = { def, g, cx, fantasma, barra, velho, aneis: formEls[i].aneis, campo: formEls[i].campo };
        if (def.est === 'errado') {
          const w = def.valor.length * (fs + 2) * 0.46;
          out.risco = svgEl('line', { x1: C.x + 14, x2: C.x + 20 + w, y1: cy + C.h * 0.7, y2: cy + C.h * 0.7, stroke: `rgb(${COR.verm})`, 'stroke-width': 2, opacity: 0 }, g);
          out.novo = texto(g, C.x + 16, cy + C.h * 0.8, def.novo, { fill: 'var(--verde-escuro)', 'font-size': fs + 2, 'font-weight': 650, opacity: 0 });
        }
        if (def.est !== 'ok') {
          const rot = t.flags[def.est];
          const wf = rot.length * (fs - 1.5) * 0.5 + 18;
          const f = svgEl('g', { class: 'r3-flag' }, g);
          out.flag = f;
          const fx = C.x + C.w - wf - 8, fy = cy + (G.estreito ? 5 : 6);
          svgEl('rect', { x: fx, y: fy, width: wf, height: 17, rx: 8.5, fill: `rgba(${COR.verm}, 0.1)`, stroke: `rgba(${COR.verm}, 0.8)`, 'stroke-width': 1.2 }, f);
          texto(f, fx + wf / 2, fy + 12, rot, { 'text-anchor': 'middle', fill: 'var(--vermelho)', 'font-size': fs - 1.5, 'font-weight': 600 });
          const mostrar = () => {
            dica.innerHTML = t.dicas[def.est];
            dica.hidden = false;
            const q = palco.getBoundingClientRect(), a = g.getBoundingClientRect();
            const cxp = a.left - q.left + a.width / 2;
            dica.style.left = Math.max(10, Math.min(q.width - 10, cxp)) + 'px';
            dica.style.top = (a.top - q.top) + 'px';
            dica.style.transform = `translate(${cxp < q.width * 0.25 ? '0' : cxp > q.width * 0.75 ? '-100%' : '-50%'}, calc(-100% - 8px))`;
          };
          g.addEventListener('pointerenter', mostrar); g.addEventListener('pointerleave', () => { dica.hidden = true; });
          g.addEventListener('focus', mostrar); g.addEventListener('blur', () => { dica.hidden = true; });
        } else {
          const tk = svgEl('g', { transform: `translate(${C.x + C.w - 18} ${cyc})` }, g);
          svgEl('circle', { r: 9, fill: `rgb(${COR.verde})` }, tk);
          svgEl('path', { d: 'M-4.2 0.4 L-1.2 3.4 L4.4 -3', fill: 'none', stroke: '#fff', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, tk);
          out.tick = tk;
        }
        return out;
      });

      // beat three: two grids of 1,428 dots and the result
      const gB = svgEl('g', { class: 'r3-b' }, svg);
      const GR = G.grade;
      const paineis = [0, 1].map((k) => {
        const x0 = GR.xs[k], y0 = GR.y + G.oy3, c = GR.c, s = c * 0.72;
        const g = svgEl('g', {}, gB);
        const lb = svgEl('text', { class: 'r3-anot', x: x0, y: GR.lab + G.oy3, 'font-size': fs + 1 }, g);
        lb.textContent = t.anot[k];
        let d = '';
        for (let n = 0; n < GOLD.fields; n++) {
          const col = n % GR.cols, row = Math.floor(n / GR.cols);
          d += `M${(x0 + col * c).toFixed(1)} ${(y0 + row * c).toFixed(1)}h${s.toFixed(2)}v${s.toFixed(2)}h${(-s).toFixed(2)}z`;
        }
        svgEl('path', { d, fill: `rgba(${T}, 0.2)` }, g);
        const r = rnd(2026 + k * 77);
        const ids = Array.from({ length: GOLD.fields }, (_, n) => n);
        for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
        const luz = ids.slice(0, GOLD.sampled).map((n) => {
          const col = n % GR.cols, row = Math.floor(n / GR.cols);
          return svgEl('rect', { x: (x0 + col * c - c * 0.14).toFixed(1), y: (y0 + row * c - c * 0.14).toFixed(1), width: c.toFixed(2), height: c.toFixed(2), fill: `rgb(${COR.verde})`, opacity: 0 }, g);
        });
        const cnt = svgEl('text', { class: 'r3-cnt', x: x0, y: GR.cnt + G.oy3, 'font-size': fs }, g);
        return { luz, cnt };
      });
      const res = svgEl('g', { class: 'r3-res', transform: `translate(${G.res.x} ${G.res.y + G.oy3})`, opacity: 0 }, gB);
      const bloco = (dx, dy, big, rot, sub, cor, tam) => {
        const g = svgEl('g', { transform: `translate(${dx} ${dy})` }, res);
        const a = svgEl('text', { class: 'r3-big', x: 0, y: 0, 'font-size': tam, fill: `var(--${cor})` }, g);
        a.textContent = big;
        const b = svgEl('text', { class: 'r3-rot', x: 0, y: fs + 7, 'font-size': fs }, g);
        b.textContent = rot;
        if (sub) { const c = svgEl('text', { class: 'r3-sub', x: 0, y: fs * 2 + 10, 'font-size': fs - 1 }, g); c.textContent = sub; }
      };
      const dec = (x, n) => site.fmt(x, n);
      const faixa = `[${dec(GOLD.wilson[0], 3)}, ${dec(GOLD.wilson[1], 3)}]`;
      if (!G.estreito) {
        bloco(0, 40, dec(GOLD.errors), t.resErros, '', 'verde-escuro', 58);
        bloco(0, 134, dec(GOLD.accuracy, 2), t.resAcc, `${t.resWilson} ${faixa}`, 'nanquim', 40);
        const nota = svgEl('text', { class: 'r3-sub', x: 0, y: 204, 'font-size': fs - 1 }, res);
        let l1 = '', l2 = '';
        t.resAcordo.split(' ').forEach((p) => { if (!l2 && (l1 + ' ' + p).length < 26) l1 = (l1 + ' ' + p).trim(); else l2 = (l2 + ' ' + p).trim(); });
        const s1 = svgEl('tspan', { x: 0, dy: 0 }, nota); s1.textContent = l1;
        const s2 = svgEl('tspan', { x: 0, dy: fs + 2 }, nota); s2.textContent = l2;
      } else {
        bloco(0, 38, dec(GOLD.errors), t.resErros, '', 'verde-escuro', 46);
        bloco(150, 38, dec(GOLD.accuracy, 2), t.resAcc, '', 'nanquim', 38);
        const sub = svgEl('text', { class: 'r3-sub', x: 0, y: 92, 'font-size': fs - 1 }, res);
        sub.textContent = `${t.resWilson} ${faixa}`;
      }

      refs = {
        svg, gA, gB, entradas, hdrA, hdrB, paineis, res, ultimo: 0, de: t.de,
        passos: [...vista.querySelectorAll('.r3-passo')],
        n: [vista.querySelector('.r3-n1'), vista.querySelector('.r3-n2')], numeros: vista.querySelector('.r3-numeros'),
      };
      refs.passos.forEach((b) => b.addEventListener('click', () => ir(Number(b.dataset.f))));
      aplicar();
      return refs;
    },

    final() { P = novoP(true); aplicar(); },

    animar({ gsap, site: s }) {
      gsapRef = gsap;
      P = novoP(false);
      refs.ultimo = 0;
      refs.paineis.forEach((p) => p.luz.forEach((l) => l.setAttribute('opacity', 0)));
      aplicar();
      const tl = gsap.timeline({ paused: true, onUpdate: aplicar });
      tl.to(P, { ph1: 1, duration: 2.2, ease: 'none' }, 0);
      tl.to(P, { flag: 1, duration: 0.9, ease: 'power2.out' }, 2.5);
      tl.to(P, { fix: 1, duration: 1.2, ease: 'power2.inOut' }, 5.2);
      tl.to(P, { p3: 1, duration: 0.8, ease: 'power2.inOut' }, 7.7);
      tl.to(P, { scan: 1, duration: 3.0, ease: 'power1.inOut' }, 8.3);
      tl.to(P, { res: 1, duration: 0.8, ease: 'power2.out' }, 11.0);
      tl.from(refs.numeros.children, { opacity: 0, y: 10, duration: 0.5, stagger: 0.12 }, 8.3);
      contar(tl, refs.n[0], s.fatos.gold.fields, 8.6, 1.4, (v) => s.fmt(v));
      contar(tl, refs.n[1], s.fatos.gold.sampled, 8.6, 3.0, (v) => s.fmt(v));
      return tl;
    },
  };
  ligar(figura, site, cfg);
}
