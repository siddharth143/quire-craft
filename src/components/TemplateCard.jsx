import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { calculatePrice, formatInr } from '../utils/pricingEngine'
import { templateCoverUrl } from '../data/templates'

export function TemplateCard({ template, index, onQuickAdd }) {
  const price = calculatePrice(template.config)
  const src = templateCoverUrl(template.imageSeed, 400, 500)

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className="card flex h-full flex-col overflow-hidden"
    >
      <div className="relative overflow-hidden">
        {/* DYNAMIC: Replace with real image from CMS/API */}
        <img src={src} alt="" className="aspect-[4/5] w-full object-cover" loading="lazy" />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <h3 className="text-xl font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>
            {template.name}
          </h3>
          <p className="mt-1 text-sm text-[var(--spine)]">{template.description}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="chip">{template.config.size}</span>
          <span className="chip capitalize">{template.config.ruling}</span>
          <span className="chip">{template.config.gsm} GSM</span>
          <span className="chip capitalize">{template.config.binding}</span>
        </div>
        <p className="text-sm font-semibold text-[var(--ink)]">From {formatInr(price)}</p>
        <div className="mt-auto flex flex-col gap-2 sm:flex-row">
          <Link to={`/build?template=${template.id}`} className="btn-primary flex-1 justify-center text-center">
            Customise
          </Link>
          <button type="button" className="btn-outline flex-1 justify-center" onClick={() => onQuickAdd?.(template)}>
            Quick add
          </button>
        </div>
      </div>
    </motion.article>
  )
}
