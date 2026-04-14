import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { NotebookPreview } from '../components/NotebookPreview'
import { Quillie } from '../components/Quillie'
import { useCart } from '../context/CartContext'
import { calculatePrice, formatInr } from '../utils/pricingEngine'

function specChips(config) {
  const chips = [
    config.size,
    `${config.gsm} GSM`,
    config.ruling,
    `${config.pages}pg`,
    config.binding,
    config.coverMaterial,
  ]
  return chips
}

export function Cart() {
  const { items, dispatch } = useCart()
  const [done, setDone] = useState(false)

  const subtotal = useMemo(() => items.reduce((s, i) => s + calculatePrice(i.config), 0), [items])
  const shipping = subtotal >= 499 || subtotal === 0 ? 0 : 60
  const total = subtotal + shipping

  const submit = (e) => {
    e.preventDefault()
    setDone(true)
    dispatch({ type: 'CLEAR' })
  }

  if (done) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center sm:px-6">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 120, damping: 14 }}>
          <Quillie mood="excited" size={100} />
        </motion.div>
        <h1 className="mt-8 text-3xl sm:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>
          Thank you
        </h1>
        <p className="mt-4 text-lg text-[var(--spine)]">Your Quirecraft is on its way to being made. We&apos;ll WhatsApp you when it&apos;s dispatched!</p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-4xl sm:text-5xl">Cart & checkout</h1>
          <p className="mt-2 text-[var(--spine)]">A gentle pause before your notebook becomes real.</p>
        </div>
        <div className="flex items-end gap-3 rounded-2xl bg-[rgba(253,250,245,0.95)] p-3 shadow-md ring-1 ring-[var(--paper-gray)]">
          <p className="max-w-xs text-sm font-medium text-[var(--ink)]">Look at what you made. This doesn&apos;t exist anywhere else.</p>
          <Quillie mood="excited" size={72} />
        </div>
      </div>

      {items.length === 0 ? (
        <p className="text-[var(--spine)]">Your cart is empty — start from templates or the builder.</p>
      ) : (
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <AnimatePresence>
              {items.map((item) => {
                const price = calculatePrice(item.config)
                return (
                  <motion.div
                    key={item.key}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, height: 0 }}
                    className="card flex flex-col gap-4 p-5 sm:flex-row"
                  >
                    <div className="mx-auto w-full max-w-[220px] sm:mx-0">
                      <NotebookPreview config={item.config} />
                    </div>
                    <div className="flex flex-1 flex-col">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h2 className="text-xl font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>
                            {item.name}
                          </h2>
                          <div className="mt-2 flex flex-wrap gap-2">
                            {specChips(item.config).map((c) => (
                              <span key={c} className="chip capitalize">
                                {c}
                              </span>
                            ))}
                          </div>
                        </div>
                        <p className="text-lg font-semibold">{formatInr(price)}</p>
                      </div>
                      <button type="button" className="btn-outline mt-4 w-fit px-4 py-2 text-sm" onClick={() => dispatch({ type: 'REMOVE', key: item.key })}>
                        Remove
                      </button>
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>

          <div className="space-y-6">
            <div className="card space-y-3 p-6">
              <div className="flex justify-between text-sm">
                <span className="text-[var(--spine)]">Subtotal</span>
                <span className="font-semibold">{formatInr(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[var(--spine)]">Shipping</span>
                <span className="font-semibold">{shipping === 0 ? 'Free' : formatInr(shipping)}</span>
              </div>
              <p className="text-xs text-[var(--spine)]">{subtotal >= 499 ? 'Free shipping on orders above ₹499.' : 'Add more to reach ₹499 for free shipping across India.'}</p>
              <div className="flex justify-between border-t border-[var(--paper-gray)] pt-3 text-base font-semibold">
                <span>Total</span>
                <span className="display text-2xl">{formatInr(total)}</span>
              </div>
            </div>

            <form className="card space-y-4 p-6" onSubmit={submit}>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="text-sm font-semibold text-[var(--spine)]">
                  Name
                  <input required className="mt-1 w-full rounded-xl border border-[var(--paper-gray)] bg-[var(--white)] px-3 py-3 text-sm outline-none ring-[var(--amber)] focus:ring-2" />
                </label>
                <label className="text-sm font-semibold text-[var(--spine)]">
                  Phone
                  <input required className="mt-1 w-full rounded-xl border border-[var(--paper-gray)] bg-[var(--white)] px-3 py-3 text-sm outline-none ring-[var(--amber)] focus:ring-2" />
                </label>
              </div>
              <label className="text-sm font-semibold text-[var(--spine)]">
                Email
                <input type="email" required className="mt-1 w-full rounded-xl border border-[var(--paper-gray)] bg-[var(--white)] px-3 py-3 text-sm outline-none ring-[var(--amber)] focus:ring-2" />
              </label>
              <label className="text-sm font-semibold text-[var(--spine)]">
                Delivery address
                <textarea required rows={3} className="mt-1 w-full rounded-xl border border-[var(--paper-gray)] bg-[var(--white)] px-3 py-3 text-sm outline-none ring-[var(--amber)] focus:ring-2" />
              </label>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="text-sm font-semibold text-[var(--spine)]">
                  City
                  <input required className="mt-1 w-full rounded-xl border border-[var(--paper-gray)] bg-[var(--white)] px-3 py-3 text-sm outline-none ring-[var(--amber)] focus:ring-2" />
                </label>
                <label className="text-sm font-semibold text-[var(--spine)]">
                  Pincode
                  <input required className="mt-1 w-full rounded-xl border border-[var(--paper-gray)] bg-[var(--white)] px-3 py-3 text-sm outline-none ring-[var(--amber)] focus:ring-2" />
                </label>
              </div>
              <p className="text-xs text-[var(--spine)]">Payment via UPI / Cards / COD — Razorpay integration coming soon</p>
              <button type="submit" className="btn-primary w-full justify-center" disabled={items.length === 0}>
                Place order
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
