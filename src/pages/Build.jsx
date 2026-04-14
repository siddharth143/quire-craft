import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { BookOpen, BookText, Layers2, Sparkles } from 'lucide-react'
import { AnimatedPrice } from '../components/AnimatedPrice'
import { NotebookPreview } from '../components/NotebookPreview'
import { COVER_ART_SEEDS } from '../data/coverArtSeeds'
import { QuillieFloat } from '../components/QuillieFloat'
import { StepProgress } from '../components/StepProgress'
import { useCart } from '../context/CartContext'
import { useConfig } from '../context/ConfigContext'
import { getTemplateById, templateCoverUrl, templates } from '../data/templates'
import { calculatePrice, getPriceBreakdown, PRICE_MODIFIERS } from '../utils/pricingEngine'

const COVER_PRESETS = [
  '#6B4F35',
  '#2C1F14',
  '#1E3A5F',
  '#3D3D3D',
  '#4A2C2A',
  '#7D5A50',
  '#C48B9F',
  '#5C4033',
  '#8B6914',
  '#2F4F4F',
  '#D4C4B0',
  '#E8E0D0',
]

const PAGE_SWATCHES = [
  { id: 'white', label: 'White', color: '#fdfaf5' },
  { id: 'cream', label: 'Cream', color: '#f5ecd5' },
  { id: 'gray', label: 'Light grey', color: '#e8e0d0' },
  { id: 'pink', label: 'Pastel pink', color: '#f8e4ec' },
  { id: 'blue', label: 'Pastel blue', color: '#e4eef8' },
  { id: 'yellow', label: 'Pastel yellow', color: '#f8f4d9' },
]

const templateUrlHydrated = new Set()

const EXTRAS = [
  { id: 'elastic', label: 'Elastic band closure' },
  { id: 'ribbon', label: 'Bookmark ribbon' },
  { id: 'doubleRibbon', label: 'Double ribbon' },
  { id: 'pocket', label: 'Inner pocket page' },
  { id: 'dedication', label: 'Dedication message on page 1' },
]

function RulingTile({ id, label, active, onSelect, children }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(id)}
      className={[
        'card flex flex-col items-stretch gap-3 p-4 text-left transition hover:-translate-y-0.5',
        active ? 'ring-2 ring-[var(--amber)]' : '',
      ].join(' ')}
    >
      <div className="flex h-16 items-center justify-center rounded-md border border-[var(--paper-gray)] bg-[var(--white)]">{children}</div>
      <span className="text-sm font-semibold capitalize">{label}</span>
    </button>
  )
}

function rulingSvg(ruling) {
  const stroke = 'rgba(44,31,20,0.35)'
  if (ruling === 'ruled')
    return (
      <svg width="120" height="48" viewBox="0 0 120 48">
        {Array.from({ length: 7 }).map((_, i) => (
          <line key={i} x1="8" y1={8 + i * 6} x2="112" y2={8 + i * 6} stroke={stroke} strokeWidth="1" />
        ))}
      </svg>
    )
  if (ruling === 'dotted')
    return (
      <svg width="120" height="48" viewBox="0 0 120 48">
        {Array.from({ length: 6 }, (_, r) =>
          Array.from({ length: 14 }, (__, c) => (
            <circle key={`${r}-${c}`} cx={10 + c * 8} cy={10 + r * 6} r="0.9" fill={stroke} />
          )),
        ).flat()}
      </svg>
    )
  if (ruling === 'grid')
    return (
      <svg width="120" height="48" viewBox="0 0 120 48">
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={`v-${i}`} x1={10 + i * 14} y1="6" x2={10 + i * 14} y2="42" stroke={stroke} strokeWidth="0.8" />
        ))}
        {Array.from({ length: 6 }).map((_, i) => (
          <line key={`h-${i}`} x1="8" y1={10 + i * 6} x2="112" y2={10 + i * 6} stroke={stroke} strokeWidth="0.8" />
        ))}
      </svg>
    )
  if (ruling === 'mixed')
    return (
      <svg width="120" height="48" viewBox="0 0 120 48">
        <rect x="8" y="10" width="44" height="28" fill="none" stroke={stroke} />
        {Array.from({ length: 5 }).map((_, i) => (
          <line key={i} x1="60" y1={12 + i * 6} x2="110" y2={12 + i * 6} stroke={stroke} strokeWidth="0.9" />
        ))}
      </svg>
    )
  return (
    <svg width="120" height="48" viewBox="0 0 120 48">
      <rect x="8" y="10" width="104" height="28" fill="rgba(44,31,20,0.06)" stroke={stroke} />
    </svg>
  )
}

const BINDINGS = [
  { id: 'spiral', label: 'Spiral wire-o', blurb: 'Lays flat, friendly for daily journaling.', Icon: Sparkles },
  { id: 'perfect', label: 'Perfect bind', blurb: 'Clean spine, classic book feel.', Icon: BookOpen },
  { id: 'saddle', label: 'Saddle stitch', blurb: 'Lightweight, ideal for slim notebooks.', Icon: Layers2 },
  { id: 'hardcover', label: 'Thread-sewn hardcover', blurb: 'Heirloom presence, sturdy pages.', Icon: BookText },
]

function fmtBindingDelta(id) {
  const v = PRICE_MODIFIERS.binding[id] ?? 0
  if (v === 0) return '+₹0'
  if (v < 0) return `−₹${Math.abs(v)}`
  return `+₹${v}`
}

export function Build() {
  const { state, dispatch } = useConfig()
  const { dispatch: cartDispatch } = useCart()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [picker, setPicker] = useState(false)
  const [dir, setDir] = useState(1)
  useEffect(() => {
    const id = params.get('template')
    if (!id) return
    if (templateUrlHydrated.has(id)) return
    const template = getTemplateById(id)
    if (!template) return
    templateUrlHydrated.add(id)
    dispatch({ type: 'LOAD_TEMPLATE', template })
    dispatch({ type: 'SET_STEP', step: 2 })
  }, [params, dispatch])

  const price = useMemo(() => calculatePrice(state), [state])
  const breakdown = useMemo(() => getPriceBreakdown(state), [state])

  const patch = (payload) => dispatch({ type: 'PATCH', payload })

  const next = () => {
    setDir(1)
    dispatch({ type: 'NEXT' })
  }
  const prev = () => {
    setDir(-1)
    dispatch({ type: 'PREV' })
  }

  const toggleExtra = (id) => {
    const set = new Set(state.extras ?? [])
    if (set.has(id)) {
      set.delete(id)
      patch({ extras: [...set], ...(id === 'dedication' ? { dedicationText: '' } : {}) })
    } else {
      set.add(id)
      patch({ extras: [...set] })
    }
  }

  const stepVariants = {
    enter: (direction) => ({ x: direction > 0 ? 40 : -40, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (direction) => ({ x: direction > 0 ? -28 : 28, opacity: 0 }),
  }

  const addToCart = () => {
    cartDispatch({
      type: 'ADD',
      item: {
        name: 'Custom Quirecraft notebook',
        config: state,
        price,
      },
    })
    navigate('/cart')
  }

  const renderStep = () => {
    switch (state.step) {
      case 1:
        return (
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>
                Starting from scratch or a template?
              </h2>
              <p className="mt-2 text-[var(--spine)]">Choose how you want to begin — you can still change everything later.</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <button
                type="button"
                onClick={() => setPicker(true)}
                className={[
                  'card flex h-full flex-col items-start gap-4 p-6 text-left transition hover:-translate-y-0.5',
                  picker ? 'ring-2 ring-[var(--amber)]' : '',
                ].join(' ')}
              >
                <p className="text-xl font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Start from a template
                </p>
                <p className="text-sm text-[var(--spine)]">Borrow a moodboard of specs you can remix freely.</p>
                <div className="mt-2 grid w-full grid-cols-3 gap-2">
                  {templates.slice(0, 6).map((t) => (
                    <div key={t.id} className="overflow-hidden rounded-md border border-[var(--paper-gray)]">
                      {/* DYNAMIC: Replace with real image from CMS/API */}
                      <img src={templateCoverUrl(t.imageSeed, 200, 260)} alt="" className="aspect-[4/5] w-full object-cover" />
                    </div>
                  ))}
                </div>
              </button>
              <button
                type="button"
                onClick={() => {
                  setPicker(false)
                  dispatch({ type: 'SET_SCRATCH' })
                }}
                className="card flex h-full flex-col items-start gap-4 p-6 text-left transition hover:-translate-y-0.5"
              >
                <p className="text-xl font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Build from scratch
                </p>
                <p className="text-sm text-[var(--spine)]">A blank notebook in the preview, ready for your decisions.</p>
                <div className="mt-auto flex w-full items-center justify-center rounded-lg border border-dashed border-[var(--paper-gray)] bg-[rgba(253,250,245,0.7)] py-10 text-sm font-semibold text-[var(--spine)]">
                  Plain cover · your choices fill it in
                </div>
              </button>
            </div>
            {picker && (
              <div className="card p-4">
                <p className="text-sm font-semibold text-[var(--spine)]">Tap a template to load its specs</p>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {templates.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      className="overflow-hidden rounded-lg border border-[var(--paper-gray)] text-left transition hover:-translate-y-0.5 hover:ring-2 hover:ring-[var(--amber)]"
                      onClick={() => {
                        dispatch({ type: 'LOAD_TEMPLATE', template: t })
                        dispatch({ type: 'SET_STEP', step: 2 })
                      }}
                    >
                      {/* DYNAMIC: Replace with real image from CMS/API */}
                      <img src={templateCoverUrl(t.imageSeed, 400, 500)} alt="" className="aspect-[4/5] w-full object-cover" />
                      <div className="space-y-1 p-3">
                        <p className="text-sm font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>
                          {t.name}
                        </p>
                        <p className="text-xs text-[var(--spine)]">Load specs</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )
      case 2:
        return (
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>
                How big should your book be?
              </h2>
              <p className="mt-2 text-[var(--spine)]">Size sets the rhythm of your pages — pick what fits your hands and desk.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { id: 'A6', label: 'A6 Pocket', dim: '105 × 148 mm' },
                { id: 'A5', label: 'A5', dim: '148 × 210 mm', badge: 'Most popular' },
                { id: 'B5', label: 'B5', dim: '176 × 250 mm' },
                { id: 'A4', label: 'A4', dim: '210 × 297 mm' },
              ].map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => patch({ size: s.id })}
                  className={[
                    'card relative flex flex-col items-start gap-2 p-5 text-left transition hover:-translate-y-0.5',
                    state.size === s.id ? 'ring-2 ring-[var(--amber)]' : '',
                  ].join(' ')}
                >
                  {s.badge && <span className="absolute right-4 top-4 rounded-full bg-[var(--amber-light)] px-3 py-1 text-xs font-semibold text-[var(--ink)]">{s.badge}</span>}
                  <p className="text-lg font-semibold">{s.label}</p>
                  <p className="text-sm text-[var(--spine)]">{s.dim}</p>
                </button>
              ))}
            </div>
            <div>
              <p className="text-sm font-semibold text-[var(--spine)]">Orientation</p>
              <div className="mt-3 flex flex-wrap gap-3">
                {['portrait', 'landscape'].map((o) => (
                  <button
                    key={o}
                    type="button"
                    onClick={() => patch({ orientation: o })}
                    className={['rounded-full px-5 py-2 text-sm font-semibold capitalize', state.orientation === o ? 'chip-selected' : 'bg-[var(--paper-gray)] text-[var(--spine)]'].join(
                      ' ',
                    )}
                  >
                    {o}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )
      case 3:
        return (
          <div className="space-y-10">
            <div>
              <h2 className="text-3xl font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>
                What&apos;s inside matters most.
              </h2>
              <p className="mt-2 text-[var(--spine)]">Ruling, colour, and weight — the trinity of how paper feels.</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-[var(--spine)]">Ruling</p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  ['ruled', 'Ruled'],
                  ['dotted', 'Dotted'],
                  ['grid', 'Grid'],
                  ['blank', 'Plain blank'],
                  ['mixed', 'Mixed'],
                ].map(([id, label]) => (
                  <RulingTile key={id} id={id} label={label} active={state.ruling === id} onSelect={(v) => patch({ ruling: v })}>
                    {rulingSvg(id)}
                  </RulingTile>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-[var(--spine)]">Page colour</p>
              <div className="mt-3 flex flex-wrap gap-3">
                {PAGE_SWATCHES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => patch({ pageColor: s.id })}
                    className={[
                      'flex min-h-[48px] min-w-[48px] items-center gap-2 rounded-full border px-3 py-2 text-sm font-semibold',
                      state.pageColor === s.id ? 'chip-selected border-transparent' : 'border-[var(--paper-gray)] bg-[var(--white)] text-[var(--spine)]',
                    ].join(' ')}
                  >
                    <span className="h-6 w-6 rounded-full border border-[rgba(44,31,20,0.15)]" style={{ background: s.color }} />
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-[var(--spine)]">GSM</p>
              <div className="mt-3 grid gap-3 md:grid-cols-3">
                {[
                  { gsm: 70, title: '70 GSM', body: 'Standard · Light · Slight show-through' },
                  { gsm: 80, title: '80 GSM', body: 'Recommended · Most pens · No bleed', rec: true },
                  { gsm: 100, title: '100 GSM', body: 'Art & markers · Thick · Zero bleed' },
                ].map((g) => (
                  <button
                    key={g.gsm}
                    type="button"
                    onClick={() => patch({ gsm: g.gsm })}
                    className={[
                      'card h-full p-5 text-left transition hover:-translate-y-0.5',
                      state.gsm === g.gsm ? 'ring-2 ring-[var(--amber)]' : '',
                      g.rec ? 'bg-[var(--amber-light)]' : '',
                    ].join(' ')}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-lg font-semibold">{g.title}</p>
                      {g.rec && <span className="rounded-full bg-[var(--amber)] px-2 py-1 text-[11px] font-bold text-[var(--ink)]">Recommended</span>}
                    </div>
                    <p className="mt-2 text-sm text-[var(--spine)]">{g.body}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )
      case 4:
        return (
          <div className="space-y-10">
            <div>
              <h2 className="text-3xl font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>
                Your cover is your book&apos;s first impression.
              </h2>
              <p className="mt-2 text-[var(--spine)]">Colour, texture, finish — and optional artwork if you&apos;re feeling bold.</p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {[
                { id: 'solid', title: 'Solid colour', body: 'Twelve curated pigments plus a custom hex if you’re picky (we love picky).' },
                { id: 'upload', title: 'Upload your design', body: 'JPG / PNG / PDF · 300 DPI recommended for print clarity.' },
                { id: 'templateArt', title: 'Template artwork', body: 'Pick from a small gallery — swap later if you change your mind.' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => patch({ coverMode: m.id })}
                  className={[
                    'card h-full p-5 text-left transition hover:-translate-y-0.5',
                    state.coverMode === m.id ? 'ring-2 ring-[var(--amber)]' : '',
                  ].join(' ')}
                >
                  <p className="text-lg font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {m.title}
                  </p>
                  <p className="mt-2 text-sm text-[var(--spine)]">{m.body}</p>
                </button>
              ))}
            </div>
            {state.coverMode === 'solid' && (
              <div className="space-y-4">
                <p className="text-sm font-semibold text-[var(--spine)]">Preset colours</p>
                <div className="flex flex-wrap gap-3">
                  {COVER_PRESETS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      aria-label={`Colour ${c}`}
                      onClick={() => patch({ coverColor: c, coverCustomHex: c })}
                      className={[
                        'h-11 w-11 rounded-full border-2 transition',
                        state.coverColor?.toLowerCase() === c.toLowerCase() ? 'border-[var(--ink)]' : 'border-transparent',
                      ].join(' ')}
                      style={{ background: c }}
                    />
                  ))}
                </div>
                <label className="block text-sm font-semibold text-[var(--spine)]">
                  Custom hex
                  <input
                    value={state.coverCustomHex ?? state.coverColor}
                    onChange={(e) => {
                      const v = e.target.value
                      patch({ coverCustomHex: v, coverColor: v })
                    }}
                    className="mt-2 w-full rounded-full border border-[var(--paper-gray)] bg-[var(--white)] px-4 py-3 text-sm font-medium outline-none ring-[var(--amber)] focus:ring-2"
                    placeholder="#6B4F35"
                  />
                </label>
              </div>
            )}
            {state.coverMode === 'upload' && (
              <label className="card flex cursor-pointer flex-col items-center justify-center gap-2 border-dashed p-8 text-center">
                <input
                  type="file"
                  accept="image/png,image/jpeg,application/pdf"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0]
                    patch({ coverUploadName: f?.name ?? null })
                  }}
                />
                <p className="text-sm font-semibold text-[var(--ink)]">Drop a file or tap to browse</p>
                <p className="text-xs text-[var(--spine)]">JPG / PNG / PDF · 300 DPI recommended</p>
              </label>
            )}
            {state.coverMode === 'templateArt' && (
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                {COVER_ART_SEEDS.map((seed, idx) => (
                  <button
                    key={seed}
                    type="button"
                    onClick={() => patch({ coverArtIndex: idx })}
                    className={[
                      'overflow-hidden rounded-lg border transition',
                      state.coverArtIndex === idx ? 'ring-2 ring-[var(--amber)]' : 'border-[var(--paper-gray)]',
                    ].join(' ')}
                  >
                    {/* DYNAMIC: Replace with real image from CMS/API */}
                    <img src={templateCoverUrl(seed, 300, 380)} alt="" className="aspect-[4/5] w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-sm font-semibold text-[var(--spine)]">Cover material</p>
                <div className="mt-3 space-y-2">
                  {[
                    { id: 'paperboard', label: 'Paperboard', body: 'Light, crisp, everyday friendly.' },
                    { id: 'kraft', label: 'Kraft', body: 'Earthy fibre texture with honest tactility.' },
                    { id: 'leatherette', label: 'Leatherette', body: 'Soft grain, deep tone, quietly luxurious.' },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => patch({ coverMaterial: m.id })}
                      className={[
                        'card w-full p-4 text-left transition',
                        state.coverMaterial === m.id ? 'ring-2 ring-[var(--amber)]' : '',
                      ].join(' ')}
                    >
                      <p className="font-semibold">{m.label}</p>
                      <p className="text-sm text-[var(--spine)]">{m.body}</p>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--spine)]">Cover finish</p>
                <div className="mt-3 space-y-2">
                  {[
                    { id: 'matte', label: 'Matte', body: 'Soft highlights, forgiving fingerprints.' },
                    { id: 'glossy', label: 'Glossy', body: 'Punchy colour pop with a glassy sheen.' },
                    { id: 'softtouch', label: 'Soft-touch', body: 'Velvet hand-feel — hard to put down.' },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => patch({ coverFinish: f.id })}
                      className={[
                        'card w-full p-4 text-left transition',
                        state.coverFinish === f.id ? 'ring-2 ring-[var(--amber)]' : '',
                      ].join(' ')}
                    >
                      <p className="font-semibold">{f.label}</p>
                      <p className="text-sm text-[var(--spine)]">{f.body}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )
      case 5:
        return (
          <div className="space-y-10">
            <div>
              <h2 className="text-3xl font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>
                The finishing touches.
              </h2>
              <p className="mt-2 text-[var(--spine)]">Binding changes how the book moves; extras change how it loves you back.</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-[var(--spine)]">Binding</p>
              <div className="mt-3 grid gap-3 md:grid-cols-2">
                {BINDINGS.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => patch({ binding: b.id })}
                    className={[
                      'card flex gap-4 p-4 text-left transition hover:-translate-y-0.5',
                      state.binding === b.id ? 'ring-2 ring-[var(--amber)]' : '',
                    ].join(' ')}
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--amber-light)] text-[var(--amber-dark)]">
                      <b.Icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-semibold">{b.label}</p>
                        <span className="rounded-full bg-[var(--paper-gray)] px-2 py-0.5 text-xs font-semibold text-[var(--spine)]">{fmtBindingDelta(b.id)}</span>
                      </div>
                      <p className="mt-1 text-sm text-[var(--spine)]">{b.blurb}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-[var(--spine)]">Page count</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {[48, 80, 120, 160].map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => patch({ pages: p })}
                    className={['rounded-full px-4 py-2 text-sm font-semibold', state.pages === p ? 'chip-selected' : 'bg-[var(--paper-gray)] text-[var(--spine)]'].join(' ')}
                  >
                    {p} pages
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-[var(--spine)]">Extras</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {EXTRAS.map((e) => {
                  const on = (state.extras ?? []).includes(e.id)
                  const delta = PRICE_MODIFIERS.extras[e.id] ?? 0
                  return (
                    <button key={e.id} type="button" onClick={() => toggleExtra(e.id)} className={['rounded-full px-4 py-2 text-sm font-semibold', on ? 'chip-selected' : 'bg-[var(--paper-gray)] text-[var(--spine)]'].join(' ')}>
                      {e.label} (+₹{delta})
                    </button>
                  )
                })}
              </div>
              {(state.extras ?? []).includes('dedication') && (
                <label className="mt-4 block text-sm font-semibold text-[var(--spine)]">
                  Dedication text
                  <textarea
                    value={state.dedicationText}
                    onChange={(ev) => patch({ dedicationText: ev.target.value })}
                    rows={3}
                    className="mt-2 w-full rounded-2xl border border-[var(--paper-gray)] bg-[var(--white)] p-3 text-sm outline-none ring-[var(--amber)] focus:ring-2"
                    placeholder="For Priya, who fills every margin with courage."
                  />
                </label>
              )}
            </div>
          </div>
        )
      case 6:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>
                Review & order
              </h2>
              <p className="mt-2 text-[var(--spine)]">A tidy summary — because beautiful choices deserve a neat ending.</p>
            </div>
            <div className="card space-y-4 p-6">
              <div className="flex flex-wrap gap-2 text-xs font-semibold">
                <span className="chip">{state.size}</span>
                <span className="chip capitalize">{state.orientation}</span>
                <span className="chip capitalize">{state.ruling}</span>
                <span className="chip">{state.gsm} GSM</span>
                <span className="chip capitalize">{state.pageColor} pages</span>
                <span className="chip capitalize">{state.coverMaterial}</span>
                <span className="chip capitalize">{state.coverFinish}</span>
                <span className="chip capitalize">{state.binding}</span>
                <span className="chip">{state.pages} pages</span>
                {(state.extras ?? []).map((e) => (
                  <span key={e} className="chip capitalize">
                    {e}
                  </span>
                ))}
              </div>
              <div className="space-y-2 border-t border-[var(--paper-gray)] pt-4 text-sm">
                {breakdown.map((line) => {
                  const ru = `₹${Math.abs(line.amount).toLocaleString('en-IN')}`
                  let amt = '—'
                  if (line.label.startsWith('Base')) amt = ru
                  else if (line.amount > 0) amt = `+${ru}`
                  else if (line.amount < 0) amt = `−₹${Math.abs(line.amount).toLocaleString('en-IN')}`
                  return (
                    <div key={line.label} className="flex items-center justify-between gap-3">
                      <span className="text-[var(--spine)]">{line.label}</span>
                      <span className="font-semibold">{amt}</span>
                    </div>
                  )
                })}
                <div className="flex items-center justify-between border-t border-dashed border-[var(--paper-gray)] pt-3 text-base font-semibold">
                  <span>Total</span>
                  <span className="display text-2xl">
                    <AnimatedPrice value={price} />
                  </span>
                </div>
              </div>
              <p className="text-sm text-[var(--spine)]">Estimated delivery: 3–5 working days · Hyderabad same day available</p>
              <button type="button" className="btn-primary w-full justify-center" onClick={addToCart}>
                Add to cart
              </button>
            </div>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <StepProgress current={state.step} />
      <div className="grid items-start gap-10 lg:grid-cols-2">
        <div className="order-2 lg:order-1">
          <AnimatePresence custom={dir} mode="wait">
            <motion.div
              key={state.step}
              custom={dir}
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="pb-24"
            >
              {renderStep()}
            </motion.div>
          </AnimatePresence>
          <div className="sticky bottom-0 z-10 -mx-4 flex w-full gap-3 border-t border-[var(--paper-gray)] bg-[rgba(245,237,213,0.92)] px-4 py-4 backdrop-blur sm:-mx-0 sm:rounded-2xl sm:border">
            <button type="button" className="btn-outline shrink-0 justify-center px-6" disabled={state.step === 1} onClick={prev}>
              Back
            </button>
            {state.step > 1 && state.step < 6 ? (
              <button type="button" className="btn-primary flex-1 justify-center" onClick={next}>
                Continue
              </button>
            ) : null}
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <div className="lg:sticky lg:top-28">
            <div className="relative mx-auto max-w-md pb-28 lg:max-w-none">
              <NotebookPreview config={state} />
              <div className="mt-6 text-center">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--spine)]">Your price</p>
                <div className="display mt-2 text-4xl text-[var(--ink)]">
                  <AnimatedPrice value={price} />
                </div>
              </div>
              <QuillieFloat step={state.step} config={state} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
