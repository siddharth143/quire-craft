import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Quillie } from '../components/Quillie'
import { TemplateCard } from '../components/TemplateCard'
import { useCart } from '../context/CartContext'
import { templates } from '../data/templates'
import { calculatePrice } from '../utils/pricingEngine'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'journals', label: 'Journals' },
  { id: 'bullet-planners', label: 'Bullet planners' },
  { id: 'sketch-books', label: 'Sketch books' },
  { id: 'academic', label: 'Academic' },
  { id: 'minimalist', label: 'Minimalist' },
  { id: 'aesthetic', label: 'Aesthetic' },
  { id: 'gift', label: 'Gift' },
]

export function Templates() {
  const [active, setActive] = useState('all')
  const { dispatch } = useCart()
  const navigate = useNavigate()

  const filtered = useMemo(() => {
    if (active === 'all') return templates
    return templates.filter((t) => t.category === active)
  }, [active])

  const onQuickAdd = (template) => {
    dispatch({
      type: 'ADD',
      item: {
        name: template.name,
        config: template.config,
        price: calculatePrice(template.config),
      },
    })
    navigate('/cart')
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-3xl">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-4xl sm:text-5xl"
          >
            Start with a template
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="mt-4 text-lg text-[var(--spine)]"
          >
            Every template is fully customisable. Pick one as a starting point.
          </motion.p>
        </div>
        <div className="flex items-end gap-3 rounded-2xl bg-[rgba(253,250,245,0.9)] p-3 shadow-md ring-1 ring-[var(--paper-gray)]">
          <div>
            <p className="max-w-[220px] text-sm font-medium text-[var(--ink)]">Pick a starting point — or start from scratch, I won&apos;t judge!</p>
          </div>
          <Quillie mood="happy" size={72} />
        </div>
      </div>

      <div className="mt-10 flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setActive(f.id)}
            className={[
              'shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition',
              active === f.id ? 'chip-selected' : 'bg-[var(--paper-gray)] text-[var(--spine)] hover:bg-[var(--amber-light)]',
            ].join(' ')}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((t, i) => (
          <TemplateCard key={t.id} template={t} index={i} onQuickAdd={onQuickAdd} />
        ))}
      </div>
    </div>
  )
}
