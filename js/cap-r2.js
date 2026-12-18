// Result 2. One page is degraded eight ways, as in the paper's degradation set (bleed-through, blur, character
// degradation, holes, Gaussian noise, phantom characters, page rotation, salt-and-pepper noise), and at every step the
// 14 bars show how well each engine still reads it (Table 4, NED in percent). The sweep ends on impulse noise, the
// sharpest divide: every classical pipeline at 70.2 or below, every recent engine at 89.6 or above. The chips jump to
// any degradation. Schematic: the page and its damage are drawings, the bars are the paper's numbers.
import { ligar, esc, svgEl, lerp, limitar, suave } from './cap-base.js';

const DIC = {
  en: {
    chips: ['Bleed', 'Blur', 'CharDeg', 'Hole', 'Gauss', 'S&P', 'Phantom', 'Rot'],
    longos: ['Bleed-through', 'Optical blur', 'Character or ink degradation', 'Holes and occlusion', 'Gaussian noise', 'Salt-and-pepper impulse noise', 'Phantom-character ghosting', 'Page rotation'],
    grupoVlm: 'Vision-language models', grupoOcr: 'OCR engines', eixo: 'NED (%)',
    bandaA: ['classical pipelines', '70.2 or below'], bandaB: ['recent engines', '89.6 or above'],
    esquema: 'Schematic', replay: 'Play again',
    legenda: 'Bars are the normalized edit distance (NED, in percent) of each engine on the pages of one degradation type, from Table 4. The page is a schematic of the damage, not a page of the dataset. On impulse noise, the band lies between the highest classical result and the lowest recent one.',
    alt: 'A page of text is degraded eight ways while 14 bars show how well each engine still reads it. Impulse noise is the sharpest divide. Tesseract falls to 0.8, EasyOCR to 45.2, docTR to 66.4, PaddleOCR to 61.3 and RapidOCR to 70.2, while every recent engine stays at 89.6 or above, among them Qwen2.5-VL at 97.6 and Surya at 95.5. Under page rotation Tesseract, EasyOCR and docTR fail at 48.2, 54.1 and 49.3, while RapidOCR holds at 84.2 and PaddleOCR at 79.1.',
  },
  pt: {
    chips: ['Transparência', 'Desfoque', 'Tinta', 'Furos', 'Gaussiano', 'Sal e pimenta', 'Fantasma', 'Rotação'],
    longos: ['Transparência do verso (bleed-through)', 'Desfoque óptico', 'Degradação de caracteres ou de tinta', 'Furos e oclusão', 'Ruído gaussiano', 'Ruído impulsivo sal e pimenta', 'Fantasma de caracteres', 'Rotação da página'],
    grupoVlm: 'Modelos de visão e linguagem', grupoOcr: 'Motores de OCR', eixo: 'NED (%)',
    bandaA: ['pipelines clássicos', '70,2 ou menos'], bandaB: ['motores recentes', '89,6 ou mais'],
    esquema: 'Esquema', replay: 'Ver de novo',
    legenda: 'As barras são a distância de edição normalizada (NED, em porcentagem) de cada motor nas páginas de um tipo de degradação, da Tabela 4. A página é um esquema do dano, não uma página do conjunto de dados. No ruído impulsivo, a faixa fica entre o maior resultado clássico e o menor resultado recente.',
    alt: 'Uma página de texto é degradada de oito maneiras enquanto 14 barras mostram quanto cada motor ainda consegue ler. O ruído impulsivo é a maior divisão. O Tesseract cai para 0,8, o EasyOCR para 45,2, o docTR para 66,4, o PaddleOCR para 61,3 e o RapidOCR para 70,2, enquanto todo motor recente fica em 89,6 ou mais, entre eles o Qwen2.5-VL com 97,6 e o Surya com 95,5. Na rotação da página, o Tesseract, o EasyOCR e o docTR falham com 48,2, 54,1 e 49,3, e o RapidOCR se mantém com 84,2 e o PaddleOCR com 79,1.',
  },
  es: {
    chips: ['Transparencia', 'Desenfoque', 'Tinta', 'Agujeros', 'Gaussiano', 'Sal y pimienta', 'Fantasma', 'Rotación'],
    longos: ['Transparencia del reverso (bleed-through)', 'Desenfoque óptico', 'Degradación de caracteres o de tinta', 'Agujeros y oclusión', 'Ruido gaussiano', 'Ruido impulsivo de sal y pimienta', 'Fantasma de caracteres', 'Rotación de la página'],
    grupoVlm: 'Modelos de visión y lenguaje', grupoOcr: 'Motores de OCR', eixo: 'NED (%)',
    bandaA: ['pipelines clásicos', '70,2 o menos'], bandaB: ['motores recientes', '89,6 o más'],
    esquema: 'Esquema', replay: 'Ver otra vez',
    legenda: 'Las barras son la distancia de edición normalizada (NED, en porcentaje) de cada motor en las páginas de un tipo de degradación, de la Tabla 4. La página es un esquema del daño, no una página del conjunto de datos. En el ruido impulsivo, la franja queda entre el mayor resultado clásico y el menor resultado reciente.',
    alt: 'Una página de texto se degrada de ocho maneras mientras 14 barras muestran cuánto logra leer aún cada motor. El ruido impulsivo es la mayor división. Tesseract cae a 0,8, EasyOCR a 45,2, docTR a 66,4, PaddleOCR a 61,3 y RapidOCR a 70,2, mientras que todo motor reciente se queda en 89,6 o más, entre ellos Qwen2.5-VL con 97,6 y Surya con 95,5. En la rotación de la página, Tesseract, EasyOCR y docTR fallan con 48,2, 54,1 y 49,3, y RapidOCR se sostiene con 84,2 y PaddleOCR con 79,1.',
  },
};

// the sweep: the paper's order, with impulse noise (index 5) last because it is the sharpest divide
const SEQ = [0, 1, 2, 3, 4, 6, 7, 5];
const FIM = 5;
const TEXTO = [
  'Uma noite destas, vindo da cidade', 'para o Engenho Novo, encontrei num', 'trem da Central um rapaz aqui do', 'bairro, que eu conheço de vista e',
  'de chapéu. Cumprimentou-me, sentou-', 'se ao pé de mim, falou da lua e dos', 'ministros, e acabou recitando-me', 'versos. A viagem era curta, e os',
  'versos pode ser que não fossem', 'inteiramente maus. Sucedeu, porém,', 'que, como eu estava fatigado,', 'fechei os olhos três ou quatro', 'vezes, e deixei-me ir ao sono.',
];

function rnd(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

export function iniciar(figura, site) {
  const F = site.fatos;
  const ENG = F.engines;
  const KEYS = F.degKeys;
  let P = { q: 7, a: FIM, b: FIM, u: 1 }, refs = null, gsapRef = null;

  const ativo = (k) => (P.a === P.b ? (k === P.a ? 1 : 0) : (k === P.b ? P.u : 0) + (k === P.a ? 1 - P.u : 0));
  const valor = (e, k) => e.deg[KEYS[k]];

  function deSeq() {
    const q = limitar(P.q, 0, SEQ.length - 1), i = Math.min(SEQ.length - 2, Math.floor(q));
    P.a = SEQ[i]; P.b = SEQ[i + 1]; P.u = suave(q - i);
  }

  function aplicar() {
    if (!refs) return;
    const R = refs;
    ENG.forEach((e, i) => {
      const v = lerp(valor(e, P.a), valor(e, P.b), P.a === P.b ? 1 : P.u);
      R.linhas[i].barra.style.width = v.toFixed(2) + '%';
      R.linhas[i].num.textContent = site.fmt(v, 1);
    });
    // damage on the page
    const f = (k) => ativo(k);
    R.bleed.style.opacity = (f(0) * 0.42).toFixed(3);
    R.borra.setAttribute('stdDeviation', (f(1) * 1.7).toFixed(2));
    R.quebra.style.opacity = f(2).toFixed(3);
    R.furos.style.opacity = f(3).toFixed(3);
    R.furosC.forEach((c) => c.setAttribute('r', (c._r * (0.4 + 0.6 * f(3))).toFixed(2)));
    R.gauss.style.opacity = (f(4) * 0.62).toFixed(3);
    R.sp.style.opacity = f(5).toFixed(3);
    R.fantasma.style.opacity = (f(6) * 0.5).toFixed(3);
    R.pagina.setAttribute('transform', `rotate(${(f(7) * 7.5).toFixed(2)} 120 164)`);
    // band on impulse noise
    const banda = f(5);
    R.banda.style.opacity = banda.toFixed(3);
    // chips and caption
    const k = P.u >= 0.5 || P.a === P.b ? P.b : P.a;
    R.chips.forEach((c, i) => { c.classList.toggle('on', i === k); c.setAttribute('aria-pressed', String(i === k)); });
    if (R.nome.dataset.k !== String(k)) { R.nome.textContent = R.longos[k]; R.nome.dataset.k = String(k); }
  }

  function ir(k) {
    if (!refs) return;
    const tl = figura._tl;
    if (tl && tl.progress() < 1) tl.progress(1);
    const agora = P.u >= 0.5 || P.a === P.b ? P.b : P.a;
    if (!gsapRef || site.reduzido) { P.a = P.b = k; P.u = 1; aplicar(); return; }
    gsapRef.killTweensOf(P);
    if (agora === k) return;
    P.a = agora; P.b = k; P.u = 0;
    gsapRef.to(P, { u: 1, duration: 0.7, ease: 'power2.inOut', onUpdate: aplicar });
  }

  const cfg = {
    nome: 'r2', css: ['cap-r2'], dic: DIC, classe: 'cc-placa',
    bucket: (W) => (W >= 720 ? 'largo' : 'estreito'),
    texto: ({ t }) => ({ alt: t.alt, legenda: t.legenda }),

    montar({ vista, t }) {
      P = { q: 7, a: FIM, b: FIM, u: 1 };
      const marca = (e) => (e.type === 'vlm'
        ? '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="4.6" fill="var(--azul)"/></svg>'
        : '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><rect x="1.6" y="1.6" width="8.8" height="8.8" fill="var(--laranja)"/></svg>');
      const linha = (e) => `<div class="r2-linha r2-${e.type}${e.allrounder ? ' r2-ar' : ''}" data-id="${e.id}">
        <span class="r2-nome">${marca(e)}<span>${esc(e.name)}</span></span>
        <span class="r2-trilho"><span class="r2-barra"></span></span>
        <b class="r2-num cc-num"></b></div>`;
      vista.innerHTML = `
        <div class="r2-chips" role="group">${t.chips.map((c, i) => `<button type="button" class="r2-chip" data-k="${i}" aria-pressed="false" title="${esc(t.longos[i])}">${esc(c)}</button>`).join('')}</div>
        <div class="r2-corpo">
          <div class="r2-pg">
            <div class="r2-pg-quadro">
              <svg class="r2-svg" viewBox="0 0 240 330" role="presentation" focusable="false"></svg>
              <span class="cc-esquema r2-esquema">${esc(t.esquema)}</span>
            </div>
            <p class="r2-pg-nome" aria-live="polite"></p>
          </div>
          <div class="r2-bar">
            <div class="r2-cab"><span class="r2-eixo">${esc(t.eixo)}</span></div>
            <div class="r2-grade">
              <h4 class="r2-grupo">${esc(t.grupoVlm)}</h4>
              ${ENG.filter((e) => e.type === 'vlm').map(linha).join('')}
              <h4 class="r2-grupo">${esc(t.grupoOcr)}</h4>
              ${ENG.filter((e) => e.type === 'ocr').map(linha).join('')}
              <div class="r2-faixa" aria-hidden="true">
                <span class="r2-banda"></span>
                <span class="r2-banda-a"><b>${esc(t.bandaA[1])}</b><i>${esc(t.bandaA[0])}</i></span>
                <span class="r2-banda-b"><b>${esc(t.bandaB[1])}</b><i>${esc(t.bandaB[0])}</i></span>
              </div>
            </div>
          </div>
        </div>`;

      // the page
      const svg = vista.querySelector('.r2-svg');
      const defs = svgEl('defs', {}, svg);
      const fb = svgEl('filter', { id: 'r2-borra', x: '-5%', y: '-5%', width: '110%', height: '110%' }, defs);
      const borra = svgEl('feGaussianBlur', { stdDeviation: 0 }, fb);
      const fg = svgEl('filter', { id: 'r2-ruido', x: 0, y: 0, width: '100%', height: '100%' }, defs);
      svgEl('feTurbulence', { type: 'fractalNoise', baseFrequency: 0.95, numOctaves: 2, seed: 7, result: 'n' }, fg);
      svgEl('feColorMatrix', { in: 'n', type: 'matrix', values: '0 0 0 0 0.09  0 0 0 0 0.12  0 0 0 0 0.26  0 0 0 2.4 -0.95' }, fg);
      const clip = svgEl('clipPath', { id: 'r2-folha' }, defs);
      svgEl('rect', { x: 20, y: 14, width: 200, height: 302, rx: 3 }, clip);
      svgEl('rect', { x: 24, y: 20, width: 200, height: 302, rx: 3, fill: 'rgba(22,32,68,0.16)' }, svg);
      const pagina = svgEl('g', { class: 'r2-pagina' }, svg);
      svgEl('rect', { x: 20, y: 14, width: 200, height: 302, rx: 3, fill: 'var(--carta)', stroke: 'rgba(22,32,68,0.7)', 'stroke-width': 1.2 }, pagina);
      const conteudo = svgEl('g', { 'clip-path': 'url(#r2-folha)' }, pagina);
      const linhaTexto = (g, extra, dx = 0, dy = 0) => TEXTO.forEach((s, i) => {
        const tx = svgEl('text', Object.assign({ x: 34 + dx, y: 42 + i * 21 + dy, 'font-size': 11.8 }, extra || {}), g);
        tx.textContent = s;
      });
      const bleed = svgEl('g', { class: 'r2-bleed', transform: 'translate(240 0) scale(-1 1)', opacity: 0 }, conteudo);
      linhaTexto(bleed, { fill: 'var(--laranja-escuro)' }, 2, 2);
      const fantasma = svgEl('g', { class: 'r2-fantasma', transform: 'translate(2.6 3.2)', opacity: 0 }, conteudo);
      linhaTexto(fantasma, { fill: 'var(--nanquim)' });
      const texto = svgEl('g', { class: 'r2-texto', filter: 'url(#r2-borra)' }, conteudo);
      linhaTexto(texto, { fill: 'var(--nanquim)' });
      const r = rnd(41);
      const quebra = svgEl('g', { class: 'r2-quebra', opacity: 0 }, conteudo);
      for (let i = 0; i < 70; i++) {
        const li = Math.floor(r() * TEXTO.length), x = 34 + r() * 172, w = 1.6 + r() * 3.4, h = 3 + r() * 7;
        svgEl('rect', { x: x.toFixed(1), y: (42 + li * 21 - 9.5 + r() * 4).toFixed(1), width: w.toFixed(1), height: h.toFixed(1), fill: 'var(--carta)' }, quebra);
      }
      const gauss = svgEl('rect', { class: 'r2-gauss', x: 20, y: 14, width: 200, height: 302, filter: 'url(#r2-ruido)', opacity: 0 }, conteudo);
      const furos = svgEl('g', { class: 'r2-furos', opacity: 0 }, conteudo);
      const furosC = [[62, 78, 15], [168, 128, 21], [90, 202, 12], [180, 262, 16], [48, 276, 10]].map(([cx, cy, rr]) => {
        const c = svgEl('circle', { cx, cy, r: rr, fill: 'rgba(22,32,68,0.9)', stroke: 'rgba(22,32,68,0.4)', 'stroke-width': 2.4 }, furos);
        c._r = rr;
        return c;
      });
      const sp = svgEl('g', { class: 'r2-sp', opacity: 0 }, conteudo);
      const r2 = rnd(97);
      for (let i = 0; i < 360; i++) {
        const s = 1.7 + r2() * 1.7;
        svgEl('rect', { x: (20 + r2() * 198).toFixed(1), y: (14 + r2() * 300).toFixed(1), width: s.toFixed(1), height: s.toFixed(1), fill: r2() < 0.5 ? '#0e1430' : '#ffffff' }, sp);
      }

      const banda = vista.querySelector('.r2-faixa');
      const chips = [...vista.querySelectorAll('.r2-chip')];
      refs = {
        pagina, bleed, borra, quebra, furos, furosC, gauss, sp, fantasma, banda, chips, longos: t.longos,
        nome: vista.querySelector('.r2-pg-nome'),
        linhas: ENG.map((e) => { const el = vista.querySelector(`.r2-linha[data-id="${e.id}"]`); return { el, barra: el.querySelector('.r2-barra'), num: el.querySelector('.r2-num') }; }),
      };
      chips.forEach((c) => c.addEventListener('click', () => ir(Number(c.dataset.k))));
      aplicar();
      return refs;
    },

    final() { P = { q: 7, a: FIM, b: FIM, u: 1 }; aplicar(); },

    animar({ gsap }) {
      gsapRef = gsap;
      const tl = gsap.timeline({ paused: true, onUpdate: () => { deSeq(); aplicar(); } });
      P.q = 0; deSeq(); aplicar();
      tl.from(refs.linhas.map((l) => l.el), { opacity: 0, x: -10, duration: 0.45, ease: 'power2.out', stagger: 0.04 }, 0);
      const PASSO = 1.15;
      for (let i = 1; i < SEQ.length; i++) {
        tl.to(P, { q: i, duration: i === SEQ.length - 1 ? 0.9 : 0.6, ease: 'power2.inOut' }, 1.1 + (i - 1) * PASSO + (i === SEQ.length - 1 ? 0.3 : 0));
      }
      return tl;
    },
  };
  ligar(figura, site, cfg);
}
