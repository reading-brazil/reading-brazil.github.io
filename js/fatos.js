/* Facts of "Reading Brazil: A Local Cost-versus-Accuracy Benchmark of Open OCR Engines on Brazilian Documents"
   (ENIAC 2026, undergraduate track, DOI 10.5753/eniac.2026.31378). Every value is copied from the paper's PDF
   (assets/paper/readingbrazil.pdf); "src" says the table or section. Nothing here is computed for the page. */
window.FATOS = {
  paper: {
    slug: 'readingbrazil',
    title: 'Reading Brazil: A Local Cost-versus-Accuracy Benchmark of Open OCR Engines on Brazilian Documents',
    venue: 'ENIAC 2026 (undergraduate track)',
    doi: '10.5753/eniac.2026.31378',
    url: 'https://doi.org/10.5753/eniac.2026.31378',
    code: 'https://github.com/CristhianKapelinski/ocr-ptbr-benchmark',
    page: 'https://reading-brazil.github.io/',
    bibtex: String.raw`@inproceedings{kapelinski2026readingbrazil,
  author    = {Cristhian Kapelinski and Aline Lunkes and Daniel Welfer and
               Dionatan Schmidt and Beatriz Machado and Diego Kreutz},
  title     = {Reading Brazil: A Local Cost-versus-Accuracy Benchmark of Open OCR Engines on Brazilian Documents},
  booktitle = {Anais do XXIII Encontro Nacional de Intelig{\^e}ncia Artificial e Computacional (ENIAC 2026)},
  year      = {2026},
  pages     = {3379--3390},
  publisher = {SBC},
  address   = {Porto Alegre, RS, Brasil},
  doi       = {10.5753/eniac.2026.31378},
  url       = {https://sol.sbc.org.br/index.php/eniac/article/view/47059}
}`
  },
  authors: [
    { name: 'Cristhian Kapelinski', aff: 1, orcid: '0009-0005-5750-022X', site: 'https://kapelinski.dev' },
    { name: 'Aline Lunkes', aff: 1 },
    { name: 'Daniel Welfer', aff: 2 },
    { name: 'Dionatan Schmidt', aff: 1 },
    { name: 'Beatriz Machado', aff: 1, orcid: '0009-0002-2750-0323' },
    { name: 'Diego Kreutz', aff: 1, orcid: '0000-0003-0830-0238', site: 'https://diegokreutz.github.io/' }
  ],
  setup: {                          // src: Introduction, Section 4
    engines: 14, vlm: 8, ocr: 6, allRounders: 2, docTypes: 4,
    gpu: 'NVIDIA GeForce RTX 5080 (16 GB)', cpu: 'AMD Ryzen 7 9700X', ram: 64,
    forms: 50, ids: 50, rib: 200, hyb: 224, en: 30
  },
  /* src: Table 3 (accuracy, 95% intervals), Table 5 (median seconds per page), Table 4 (NED % per degradation).
     type: vlm = vision-language model, ocr = purpose-built OCR engine. allrounder: the two engines that hold up on
     all four document types (abstract). */
  engines: [
    { id: 'paddleocr-vl', name: 'PaddleOCR-VL', type: 'vlm', params: '0.9B', device: 'GPU',
      forms: [0.778, 0.756, 0.799], ids: [0.636, 0.584, 0.684], rib: [95.9, 93.81, 97.65], hyb: [91.14, 87.9, 94.02],
      t: { forms: 2.38, ids: 0.4 },
      deg: { bleed: 88.1, blur: 97.7, chardeg: 98.1, hole: 61.4, gauss: 98.6, sp: 94.0, phantom: 99.0, rot: 92.1 } },
    { id: 'hunyuanocr', name: 'HunyuanOCR', type: 'vlm', params: '1B', device: 'GPU',
      forms: [0.832, 0.812, 0.85], ids: [0.78, 0.734, 0.82], rib: [97.2, 96.57, 97.66], hyb: [88.57, 85.01, 91.89],
      t: { forms: 2.4, ids: 0.49 },
      deg: { bleed: 92.3, blur: 94.3, chardeg: 69.7, hole: 66.3, gauss: 98.0, sp: 96.4, phantom: 94.2, rot: 97.3 } },
    { id: 'mineru', name: 'MinerU', type: 'vlm', params: '1.2B', device: 'GPU',
      forms: [0.905, 0.888, 0.919], ids: [0.463, 0.412, 0.515], rib: [92.59, 91.90, 93.16], hyb: [89.67, 88.09, 91.08],
      t: { forms: 3.62, ids: 1.35 },
      deg: { bleed: 94.0, blur: 94.1, chardeg: 92.2, hole: 86.2, gauss: 94.2, sp: 91.0, phantom: 94.5, rot: 71.1 } },
    { id: 'deepseek-ocr', name: 'DeepSeek-OCR', type: 'vlm', params: '3B', device: 'GPU',
      forms: [0.855, 0.836, 0.872], ids: [0.864, 0.825, 0.896], rib: [97.11, 96.47, 97.58], hyb: [90.59, 87.18, 93.64],
      t: { forms: 1.71, ids: 0.48 },
      deg: { bleed: 97.4, blur: 98.2, chardeg: 96.1, hole: 55.8, gauss: 98.2, sp: 89.8, phantom: 98.4, rot: 90.8 } },
    { id: 'dots-ocr', name: 'dots.ocr', type: 'vlm', params: '3B', device: 'GPU',
      forms: [0.931, 0.916, 0.943], ids: [0.771, 0.725, 0.812], rib: [95.3, 93.84, 96.45], hyb: [96.01, 94.3, 97.33],
      t: { forms: 5.89, ids: 19.8 },
      deg: { bleed: 98.1, blur: 97.9, chardeg: 97.8, hole: 82.3, gauss: 98.3, sp: 96.7, phantom: 98.5, rot: 98.4 } },
    { id: 'qwen3-vl', name: 'Qwen3-VL', type: 'vlm', params: '4B', device: 'GPU',
      forms: [0.888, 0.871, 0.903], ids: [0.703, 0.654, 0.749], rib: [91.71, 90.8, 92.57], hyb: [87.59, 85.0, 89.87],
      t: { forms: 8.67, ids: 2.5 },
      deg: { bleed: 87.8, blur: 88.7, chardeg: 94.0, hole: 84.9, gauss: 90.7, sp: 89.6, phantom: 92.5, rot: 72.5 } },
    { id: 'qwen25-vl', name: 'Qwen2.5-VL', type: 'vlm', params: '7B', device: 'GPU', allrounder: true,
      forms: [0.97, 0.96, 0.978], ids: [0.842, 0.8, 0.876], rib: [97.46, 96.84, 97.91], hyb: [97.53, 96.49, 98.16],
      t: { forms: 8.45, ids: 2.43 },
      deg: { bleed: 98.4, blur: 98.7, chardeg: 98.3, hole: 91.3, gauss: 98.4, sp: 97.6, phantom: 98.8, rot: 98.6 } },
    { id: 'glm-ocr', name: 'GLM-OCR', type: 'vlm', params: '9B', device: 'GPU',
      forms: [0.965, 0.954, 0.973], ids: [0.828, 0.785, 0.864], rib: [93.87, 91.98, 95.5], hyb: [95.99, 94.86, 96.77],
      t: { forms: 2.45, ids: 0.62 },
      deg: { bleed: 97.4, blur: 97.1, chardeg: 97.1, hole: 89.2, gauss: 97.2, sp: 95.3, phantom: 98.1, rot: 96.6 } },
    { id: 'tesseract', name: 'Tesseract', type: 'ocr', device: 'CPU',
      forms: [0.918, 0.903, 0.931], ids: [0.24, 0.199, 0.287], rib: [93.68, 92.58, 94.66], hyb: [77.25, 72.36, 82.03],
      t: { forms: 0.80, ids: 0.17 },
      deg: { bleed: 98.7, blur: 98.3, chardeg: 92.9, hole: 81.3, gauss: 99.1, sp: 0.8, phantom: 98.8, rot: 48.2 } },
    { id: 'easyocr', name: 'EasyOCR', type: 'ocr', device: 'CPU',
      forms: [0.919, 0.904, 0.932], ids: [0.486, 0.434, 0.538], rib: [80.81, 79.81, 81.76], hyb: [73.74, 71.13, 76.22],
      t: { forms: 6.96, ids: 0.63 },
      deg: { bleed: 73.7, blur: 82.9, chardeg: 82.9, hole: 77.2, gauss: 86.4, sp: 45.2, phantom: 87.6, rot: 54.1 } },
    { id: 'doctr', name: 'docTR', type: 'ocr', device: 'CPU',
      forms: [0.898, 0.881, 0.912], ids: [0.822, 0.779, 0.858], rib: [90.43, 89.46, 91.33], hyb: [79.96, 77.48, 82.27],
      t: { forms: 1.84, ids: 1.00 },
      deg: { bleed: 84.0, blur: 93.3, chardeg: 87.4, hole: 72.6, gauss: 93.9, sp: 66.4, phantom: 92.8, rot: 49.3 } },
    { id: 'rapidocr', name: 'RapidOCR', type: 'ocr', device: 'CPU',
      forms: [0.863, 0.844, 0.88], ids: [0.87, 0.831, 0.901], rib: [92.03, 91.37, 92.57], hyb: [83.34, 81.32, 85.22],
      t: { forms: 3.58, ids: 0.51 },
      deg: { bleed: 81.0, blur: 87.2, chardeg: 85.1, hole: 79.1, gauss: 91.3, sp: 70.2, phantom: 88.6, rot: 84.2 } },
    { id: 'paddleocr', name: 'PaddleOCR', type: 'ocr', device: 'CPU',
      forms: [0.9, 0.883, 0.914], ids: [0.822, 0.779, 0.858], rib: [94.98, 94.31, 95.51], hyb: [77.43, 74.77, 79.95],
      t: { forms: 10.76, ids: 1.49 },
      deg: { bleed: 75.1, blur: 81.9, chardeg: 81.3, hole: 73.5, gauss: 82.8, sp: 61.3, phantom: 84.5, rot: 79.1 } },
    { id: 'surya', name: 'Surya', type: 'ocr', device: 'GPU', allrounder: true,
      forms: [0.965, 0.954, 0.973], ids: [0.921, 0.888, 0.945], rib: [96.67, 95.34, 97.62], hyb: [93.89, 91.99, 95.44],
      t: { forms: 5.88, ids: 1.51 },
      deg: { bleed: 84.6, blur: 98.8, chardeg: 93.2, hole: 89.9, gauss: 95.2, sp: 95.5, phantom: 99.1, rot: 95.0 } }
  ],
  degKeys: ['bleed', 'blur', 'chardeg', 'hole', 'gauss', 'sp', 'phantom', 'rot'],   // src: Table 4 columns
  divide: { classicalMax: 70.2, recentMin: 89.6 },                                  // src: Results, degradation behavior
  gold: {                                                                           // src: Section 3, forms gold
    fields: 1428, sampled: 250, errors: 0, accuracy: 1.00, wilson: [0.985, 1.000], annotators: 2, forms: 50,
    contaminatedShare: 'about a fifth', cpfGold: '674', cpfDoc: '574'
  },
  related: [
    { title: 'RAGtrap: Source Revocation and Indexed Provenance Lookup for Poisoned RAG Corpora', venue: 'SBSeg 2026 (WTICG)',
      paper: 'https://ragtrap.github.io/assets/paper/ragtrap.pdf', page: 'https://ragtrap.github.io/', code: 'https://github.com/CristhianKapelinski/sbseg2026-ragtrap' },
    { title: 'ZeroLINC: Training-Free Local Classification of Security Incident Reports', venue: 'SBSeg 2026 (Tools Track)',
      paper: 'https://zerolinc-br.github.io/assets/paper/zerolinc.pdf', page: 'https://zerolinc-br.github.io/', code: 'https://github.com/CristhianKapelinski/zerolinc' },
    { title: 'CulturaQuant: Quantization and Brazilian Cultural Knowledge in Small Language Models', venue: 'ENIAC 2026',
      page: 'https://culturaquant.github.io/' },
    { title: 'Decomposing Memorization Reduction in Privacy-Preserving Fine-Tuning of SLMs for CSIRTs', venue: 'BRACIS 2026',
      paper: 'https://arxiv.org/pdf/2606.28479', page: 'https://csirt-slm-memorization.github.io/', code: 'https://github.com/CristhianKapelinski/csirt-slm-memorization' }
  ]
};
