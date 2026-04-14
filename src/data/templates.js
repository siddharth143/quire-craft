// DYNAMIC: In production, fetch these from GET /api/templates

export const defaultNotebookConfig = {
  startMode: null,
  templateId: null,
  size: 'A5',
  orientation: 'portrait',
  ruling: 'ruled',
  pageColor: 'cream',
  gsm: 80,
  coverMode: 'solid',
  coverColor: '#6B4F35',
  coverCustomHex: '#6B4F35',
  coverArtIndex: 0,
  coverUploadName: null,
  coverMaterial: 'paperboard',
  coverFinish: 'matte',
  binding: 'spiral',
  pages: 80,
  extras: [],
  dedicationText: '',
}

const T = (partial) => ({ ...defaultNotebookConfig, ...partial })

export const templates = [
  {
    id: 1,
    name: 'The Daily',
    category: 'journals',
    description: 'A clean everyday journal with room for thoughts, lists, and little wins.',
    imageSeed: 'quirecraft-daily',
    config: T({
      ruling: 'ruled',
      pageColor: 'cream',
      gsm: 80,
      binding: 'spiral',
      pages: 80,
      coverColor: '#5C4033',
    }),
  },
  {
    id: 2,
    name: 'Dot Grid Studio',
    category: 'bullet-planners',
    description: 'The bullet journal lover’s baseline — crisp dots, balanced spacing.',
    imageSeed: 'quirecraft-dotgrid',
    config: T({
      ruling: 'dotted',
      pageColor: 'white',
      gsm: 80,
      binding: 'spiral',
      pages: 120,
      coverColor: '#2C1F14',
    }),
  },
  {
    id: 3,
    name: 'The Sketcher',
    category: 'sketch-books',
    description: 'Thick 100 GSM pages for pencils, ink, and light markers without ghosting.',
    imageSeed: 'quirecraft-sketcher',
    config: T({
      ruling: 'blank',
      pageColor: 'white',
      gsm: 100,
      binding: 'spiral',
      pages: 80,
      coverMaterial: 'kraft',
      coverColor: '#8B6914',
    }),
  },
  {
    id: 4,
    name: 'Pocket Notes',
    category: 'minimalist',
    description: 'Tiny, light, and effortless — for ideas that strike on the move.',
    imageSeed: 'quirecraft-pocket',
    config: T({
      size: 'A6',
      ruling: 'dotted',
      pageColor: 'cream',
      gsm: 70,
      pages: 48,
      binding: 'saddle',
      coverColor: '#D4C4B0',
    }),
  },
  {
    id: 5,
    name: 'The Academic',
    category: 'academic',
    description: 'Subject dividers in spirit: structured grid pages for lectures and labs.',
    imageSeed: 'quirecraft-academic',
    config: T({
      ruling: 'grid',
      pageColor: 'white',
      gsm: 80,
      pages: 120,
      binding: 'perfect',
      coverColor: '#1E3A5F',
    }),
  },
  {
    id: 6,
    name: 'Pastel Dream',
    category: 'aesthetic',
    description: 'Pastel pink pages and a soft cover palette — gentle on the eyes.',
    imageSeed: 'quirecraft-pastel',
    config: T({
      ruling: 'dotted',
      pageColor: 'pink',
      gsm: 80,
      pages: 80,
      coverFinish: 'softtouch',
      coverColor: '#C48B9F',
    }),
  },
  {
    id: 7,
    name: 'The Gratitude Book',
    category: 'journals',
    description: 'Structured prompts-friendly ruled pages with a calming cream tone.',
    imageSeed: 'quirecraft-gratitude',
    config: T({
      ruling: 'ruled',
      pageColor: 'cream',
      gsm: 80,
      pages: 80,
      binding: 'perfect',
      coverColor: '#7D5A50',
    }),
  },
  {
    id: 8,
    name: 'Grid Thinker',
    category: 'bullet-planners',
    description: '5mm graph for diagrams, trackers, and systems that need precision.',
    imageSeed: 'quirecraft-grid',
    config: T({
      ruling: 'grid',
      pageColor: 'white',
      gsm: 80,
      pages: 160,
      binding: 'spiral',
      coverColor: '#3D3D3D',
    }),
  },
  {
    id: 9,
    name: 'The Gift Box',
    category: 'gift',
    description: 'Beautiful leatherette feel and ribbon-ready — made to impress.',
    imageSeed: 'quirecraft-gift',
    config: T({
      ruling: 'ruled',
      pageColor: 'cream',
      gsm: 100,
      coverMaterial: 'leatherette',
      coverFinish: 'matte',
      binding: 'hardcover',
      pages: 120,
      extras: ['ribbon', 'elastic'],
      coverColor: '#4A2C2A',
    }),
  },
  {
    id: 10,
    name: 'Landscape Sketchpad',
    category: 'sketch-books',
    description: 'Horizontal format for wide scenes — thick paper, minimal friction.',
    imageSeed: 'quirecraft-landscape',
    config: T({
      orientation: 'landscape',
      ruling: 'blank',
      pageColor: 'white',
      gsm: 100,
      pages: 80,
      binding: 'spiral',
      coverColor: '#5D4E37',
    }),
  },
  {
    id: 11,
    name: 'Cream Minimalist',
    category: 'minimalist',
    description: 'Cream paper, whisper-quiet ruling, and a cover that disappears into focus.',
    imageSeed: 'quirecraft-cream-min',
    config: T({
      ruling: 'ruled',
      pageColor: 'cream',
      gsm: 80,
      pages: 80,
      binding: 'perfect',
      coverColor: '#E8E0D0',
    }),
  },
  {
    id: 12,
    name: 'The Studio Journal',
    category: 'aesthetic',
    description: 'For designers who live between dot grids, notes, and colour swatches.',
    imageSeed: 'quirecraft-studio',
    config: T({
      ruling: 'mixed',
      pageColor: 'blue',
      gsm: 100,
      pages: 120,
      coverMode: 'templateArt',
      coverArtIndex: 2,
      binding: 'spiral',
      coverColor: '#2F4F4F',
    }),
  },
]

templates.forEach((t) => {
  if (![48, 80, 120, 160].includes(t.config.pages)) {
    t.config.pages = 80
  }
})

export function getTemplateById(id) {
  return templates.find((x) => x.id === Number(id))
}

export function templateCoverUrl(seed, w = 400, h = 500) {
  return `https://picsum.photos/seed/${seed}/${w}/${h}`
}
