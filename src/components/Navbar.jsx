import { AnimatePresence, motion } from 'framer-motion'
import { Menu, ShoppingBag, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function Wordmark() {
  return (
    <Link to="/" className="group inline-flex items-baseline gap-0 font-semibold tracking-tight">
      <span className="font-[family-name:var(--playfair)] text-xl text-[var(--ink)] sm:text-2xl" style={{ fontFamily: "'Playfair Display', serif" }}>
        Quire
      </span>
      <span className="text-xl text-[var(--amber)] sm:text-2xl" style={{ fontFamily: "'Playfair Display', serif" }}>
        craft
      </span>
    </Link>
  )
}

const navCls = ({ isActive }) =>
  [
    'rounded-full px-3 py-2 text-sm font-semibold transition-colors',
    isActive ? 'bg-[var(--amber-light)] text-[var(--ink)]' : 'text-[var(--spine)] hover:bg-[var(--paper-gray)]',
  ].join(' ')

export function Navbar() {
  const { items } = useCart()
  const [open, setOpen] = useState(false)
  const count = items.length

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--paper-gray)] bg-[rgba(245,237,213,0.92)] backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Wordmark />

        <nav className="hidden items-center gap-1 md:flex">
          <NavLink to="/" className={navCls} end>
            Home
          </NavLink>
          <NavLink to="/templates" className={navCls}>
            Templates
          </NavLink>
          <NavLink to="/build" className={navCls}>
            Build
          </NavLink>
          <NavLink to="/about" className={navCls}>
            About
          </NavLink>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/cart"
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--paper-gray)] bg-[var(--white)] text-[var(--ink)] shadow-sm transition hover:bg-[var(--amber-light)]"
            aria-label="Cart"
          >
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--amber)] px-1 text-[11px] font-bold text-[var(--ink)]">
                {count}
              </span>
            )}
          </Link>
          <Link to="/build" className="btn-primary hidden sm:inline-flex">
            Start building
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--paper-gray)] bg-[var(--white)] md:hidden"
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="border-t border-[var(--paper-gray)] bg-[var(--cream)] md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              <NavLink onClick={() => setOpen(false)} to="/" className={navCls} end>
                Home
              </NavLink>
              <NavLink onClick={() => setOpen(false)} to="/templates" className={navCls}>
                Templates
              </NavLink>
              <NavLink onClick={() => setOpen(false)} to="/build" className={navCls}>
                Build
              </NavLink>
              <NavLink onClick={() => setOpen(false)} to="/about" className={navCls}>
                About
              </NavLink>
              <Link onClick={() => setOpen(false)} to="/build" className="btn-primary mt-2 w-full justify-center">
                Start building
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
