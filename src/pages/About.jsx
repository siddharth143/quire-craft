import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Quillie } from '../components/Quillie'

export function About() {
  return (
    <div>
      <section className="border-b border-[var(--paper-gray)] bg-[var(--cream)] px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto flex max-w-5xl flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <motion.blockquote
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl text-3xl leading-snug sm:text-4xl lg:text-5xl"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Every great notebook starts with a person who couldn&apos;t find the one they imagined.
          </motion.blockquote>
          <div className="flex items-end gap-4">
            <div className="max-w-xs rounded-2xl bg-[rgba(253,250,245,0.95)] p-4 shadow-lg ring-1 ring-[var(--paper-gray)]">
              <p className="text-sm font-medium text-[var(--ink)]">Every great story started with a blank page — and a good notebook.</p>
            </div>
            <Quillie mood="happy" size={160} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          {/* DYNAMIC: Replace with real image from CMS/API */}
          <motion.img
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45 }}
            src="https://picsum.photos/seed/quirecraft-about-1/600/720"
            alt=""
            className="card aspect-[5/6] w-full object-cover"
          />
          <div>
            <h2 className="text-3xl sm:text-4xl">The problem with other notebooks</h2>
            <p className="mt-6 text-[var(--spine)]">
              We&apos;ve all been there. You walk into a stationery shop and spend twenty minutes picking between notebooks that are almost right. The lines are slightly too wide. The paper is too thin for your pens. The cover is fine, but not you. You buy it anyway and spend the next three months wishing it felt more like yours.
            </p>
            <p className="mt-4 text-[var(--spine)]">That&apos;s the problem Quirecraft was built to solve.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl sm:text-4xl">Built for the ones who care deeply</h2>
            <p className="mt-6 text-[var(--spine)]">
              Whether you&apos;re a bullet journal obsessive who needs perfect dot spacing, a sketcher who bleeds through anything under 100 GSM, or someone who just wants a notebook that looks exactly like the one in your head — you shouldn&apos;t have to compromise. Quirecraft exists for people who have opinions about paper. And we mean that as the highest compliment.
            </p>
          </div>
          {/* DYNAMIC: Replace with real image from CMS/API */}
          <motion.img
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45 }}
            src="https://picsum.photos/seed/quirecraft-about-2/600/720"
            alt=""
            className="order-1 card aspect-[5/6] w-full object-cover lg:order-2"
          />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <h2 className="text-center text-3xl sm:text-4xl">How we do it</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            {
              title: 'You configure',
              body: 'Every spec is yours to choose. GSM, ruling, colour, binding, cover, extras. If it touches your notebook, you decide it.',
            },
            {
              title: 'We craft',
              body: 'Your order is built one at a time by our team in Hyderabad. Not mass-produced. Not sitting in a warehouse. Made for you, after you order.',
            },
            {
              title: 'You own it',
              body: 'When it arrives, it\'s yours completely. No other notebook like it exists in the world.',
            },
          ].map((c) => (
            <div key={c.title} className="card p-6">
              <h3 className="text-xl font-semibold">{c.title}</h3>
              <p className="mt-3 text-sm text-[var(--spine)]">{c.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-[rgba(44,31,20,0.08)] bg-[var(--amber)] px-4 py-16 text-[var(--ink)] sm:px-6">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-lg leading-relaxed">
            We&apos;re a small team based in Hyderabad, India. We love paper, craft, and the feeling of opening a notebook for the first time.
          </p>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.35em]">Crafted in Hyderabad · Shipped across India</p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h2 className="text-3xl sm:text-4xl">Ready to make yours?</h2>
        <p className="mt-4 text-[var(--spine)]">Your rules. Your pages. Your spine. Your story.</p>
        <Link to="/build" className="btn-primary mt-8 inline-flex px-10">
          Start building
        </Link>
      </section>
    </div>
  )
}
