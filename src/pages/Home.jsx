import { motion } from 'framer-motion'
import { LayoutGrid, Package, PenLine } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Quillie } from '../components/Quillie'
import { calculatePrice, formatInr } from '../utils/pricingEngine'
import { templateCoverUrl, templates } from '../data/templates'

const heroLines = ['Your notebook.', 'Your rules.', 'Your Quirecraft.']

export function Home() {
  const featured = templates.slice(0, 6)

  return (
    <div>
      <section className="relative overflow-hidden border-b border-[var(--paper-gray)] bg-[var(--cream)] px-4 pb-24 pt-16 sm:px-6 sm:pb-28 sm:pt-20">
        <div className="mx-auto max-w-5xl">
          <div className="max-w-3xl">
            <div className="display text-4xl leading-tight sm:text-5xl lg:text-6xl">
              {heroLines.map((line, i) => (
                <motion.h1
                  key={line}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: i * 0.15 }}
                  className="block"
                >
                  {line}
                </motion.h1>
              ))}
            </div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.55 }}
              className="mt-6 max-w-2xl text-lg text-[var(--spine)]"
            >
              Build a notebook that&apos;s completely, unapologetically yours — every page, every stitch, every cover.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.65 }}
              className="mt-3 text-sm font-semibold tracking-wide text-[var(--spine)]"
            >
              Crafted in Hyderabad. Shipped across India.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.75 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <Link to="/build" className="btn-primary justify-center px-8 text-center">
                Start building
              </Link>
              <Link to="/templates" className="btn-outline justify-center px-8 text-center">
                Browse templates
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 120, damping: 18, delay: 0.35 }}
            className="pointer-events-none absolute bottom-6 right-4 flex max-w-[min(92vw,320px)] items-end gap-3 sm:bottom-10 sm:right-10"
          >
            <div className="relative rounded-2xl bg-[rgba(253,250,245,0.95)] p-4 shadow-lg ring-1 ring-[var(--paper-gray)]">
              <p className="text-sm font-medium text-[var(--ink)]">Let&apos;s build something only you could make.</p>
            </div>
            <div className="quillie-float-bounce rounded-full bg-[rgba(253,250,245,0.95)] p-2 shadow-lg ring-1 ring-[var(--paper-gray)]">
              <Quillie mood="happy" size={88} />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-center text-3xl sm:text-4xl">How it works</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-[var(--spine)]">Three gentle steps from imagination to a notebook only you would design.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            {
              title: 'Choose or configure',
              body: 'Pick a template or dial in every spec yourself — GSM, ruling, binding, colour.',
              icon: LayoutGrid,
            },
            {
              title: 'Make it yours',
              body: 'Add your cover art, a dedication message, extras like ribbon and elastic.',
              icon: PenLine,
            },
            {
              title: 'We craft & ship',
              body: 'Printed and bound in Hyderabad. Delivered across India in 3–5 days.',
              icon: Package,
            },
          ].map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.35, delay: i * 0.08 }}
              className="card p-6"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--amber-light)] text-[var(--amber-dark)]">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-[var(--spine)]">{s.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="border-y border-[var(--paper-gray)] bg-[rgba(253,250,245,0.65)] py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl sm:text-4xl">Featured templates</h2>
              <p className="mt-2 text-[var(--spine)]">Begin with a mood — still fully yours to edit.</p>
            </div>
            <Link to="/templates" className="hidden shrink-0 text-sm font-semibold text-[var(--amber-dark)] underline-offset-4 hover:underline sm:inline">
              View all templates →
            </Link>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {featured.map((t) => (
              <Link
                key={t.id}
                to={`/build?template=${t.id}`}
                className="card w-[240px] shrink-0 overflow-hidden transition hover:-translate-y-0.5 sm:w-[260px]"
              >
                {/* DYNAMIC: Replace with real image from CMS/API */}
                <img src={templateCoverUrl(t.imageSeed, 400, 500)} alt="" className="aspect-[4/5] w-full object-cover" />
                <div className="space-y-2 p-4">
                  <h3 className="text-lg font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {t.name}
                  </h3>
                  <p className="text-xs text-[var(--spine)]">From {formatInr(calculatePrice(t.config))}</p>
                </div>
              </Link>
            ))}
          </div>
          <Link to="/templates" className="mt-4 inline-block text-sm font-semibold text-[var(--amber-dark)] underline-offset-4 hover:underline sm:hidden">
            View all templates →
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-center text-3xl sm:text-4xl">Why Quirecraft</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            {
              title: 'Every spec, your choice',
              body: 'GSM, ruling, size, binding, page colour — if it changes how the book feels, it’s yours to set.',
            },
            {
              title: 'Built one at a time',
              body: 'Not mass-produced. Each notebook is made after you order, with care from our Hyderabad studio.',
            },
            {
              title: 'Ships anywhere in India',
              body: 'Hyderabad-crafted, pan-India delivered — so your perfect notebook finds you wherever you are.',
            },
          ].map((c) => (
            <div key={c.title} className="card p-6">
              <h3 className="text-xl font-semibold">{c.title}</h3>
              <p className="mt-3 text-sm text-[var(--spine)]">{c.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
