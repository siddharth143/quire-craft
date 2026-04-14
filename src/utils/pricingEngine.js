export const BASE_PRICE = 299

export const PRICE_MODIFIERS = {
  size: { A6: -30, A5: 0, B5: 30, A4: 60 },
  gsm: { 70: 0, 80: 20, 100: 50 },
  ruling: { ruled: 0, dotted: 0, grid: 0, blank: 0, mixed: 15 },
  pageColor: { white: 0, cream: 0, gray: 10, pink: 15, blue: 15, yellow: 15 },
  coverMaterial: { paperboard: 0, kraft: 20, leatherette: 80 },
  coverFinish: { matte: 0, glossy: 15, softtouch: 25 },
  binding: { spiral: 0, perfect: 0, saddle: -20, hardcover: 150 },
  pages: { 48: -40, 80: 0, 120: 35, 160: 65 },
  extras: {
    elastic: 15,
    ribbon: 20,
    doubleRibbon: 30,
    pocket: 25,
    dedication: 35,
  },
}

const bindingLabel = {
  spiral: 'Spiral',
  perfect: 'Perfect bind',
  saddle: 'Saddle stitch',
  hardcover: 'Thread-sewn hardcover',
}

const rulingLabel = {
  ruled: 'Ruled',
  dotted: 'Dotted',
  grid: 'Grid',
  blank: 'Plain blank',
  mixed: 'Mixed',
}

const pageColorLabel = {
  white: 'White pages',
  cream: 'Cream pages',
  gray: 'Light grey pages',
  pink: 'Pastel pink pages',
  blue: 'Pastel blue pages',
  yellow: 'Pastel yellow pages',
}

const coverMaterialLabel = {
  paperboard: 'Paperboard cover',
  kraft: 'Kraft cover',
  leatherette: 'Leatherette cover',
}

const coverFinishLabel = {
  matte: 'Matte finish',
  glossy: 'Glossy finish',
  softtouch: 'Soft-touch finish',
}

const extrasLabel = {
  elastic: 'Elastic band closure',
  ribbon: 'Bookmark ribbon',
  doubleRibbon: 'Double ribbon',
  pocket: 'Inner pocket page',
  dedication: 'Dedication message',
}

export function calculatePrice(config) {
  let price = BASE_PRICE
  price += PRICE_MODIFIERS.size[config.size] ?? 0
  price += PRICE_MODIFIERS.gsm[config.gsm] ?? 0
  price += PRICE_MODIFIERS.ruling[config.ruling] ?? 0
  price += PRICE_MODIFIERS.pageColor[config.pageColor] ?? 0
  price += PRICE_MODIFIERS.coverMaterial[config.coverMaterial] ?? 0
  price += PRICE_MODIFIERS.coverFinish[config.coverFinish] ?? 0
  price += PRICE_MODIFIERS.binding[config.binding] ?? 0
  price += PRICE_MODIFIERS.pages[config.pages] ?? 0
  ;(config.extras ?? []).forEach((e) => {
    price += PRICE_MODIFIERS.extras[e] ?? 0
  })
  return Math.max(price, 149)
}

export function getPriceBreakdown(config) {
  const lines = [
    {
      label: `Base (${config.size}, ${config.pages}pg, ${bindingLabel[config.binding] ?? config.binding})`,
      amount: BASE_PRICE,
    },
  ]

  const add = (label, amount) => {
    if (amount !== 0) lines.push({ label, amount })
  }

  add(`${config.size} size`, PRICE_MODIFIERS.size[config.size] ?? 0)
  add(`${config.gsm} GSM paper`, PRICE_MODIFIERS.gsm[config.gsm] ?? 0)
  add(`${rulingLabel[config.ruling] ?? config.ruling} ruling`, PRICE_MODIFIERS.ruling[config.ruling] ?? 0)
  add(pageColorLabel[config.pageColor] ?? 'Page colour', PRICE_MODIFIERS.pageColor[config.pageColor] ?? 0)
  add(coverMaterialLabel[config.coverMaterial] ?? 'Cover', PRICE_MODIFIERS.coverMaterial[config.coverMaterial] ?? 0)
  add(coverFinishLabel[config.coverFinish] ?? 'Finish', PRICE_MODIFIERS.coverFinish[config.coverFinish] ?? 0)
  add(`Binding (${bindingLabel[config.binding] ?? config.binding})`, PRICE_MODIFIERS.binding[config.binding] ?? 0)
  add(`${config.pages} pages`, PRICE_MODIFIERS.pages[config.pages] ?? 0)
  ;(config.extras ?? []).forEach((e) => {
    add(extrasLabel[e] ?? e, PRICE_MODIFIERS.extras[e] ?? 0)
  })

  return lines
}

export function formatInr(n) {
  return `₹${Math.round(n).toLocaleString('en-IN')}`
}
