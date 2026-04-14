import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[var(--paper-gray)] bg-[rgba(253,250,245,0.85)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:flex-row sm:items-start sm:justify-between sm:px-6">
        <div>
          <div className="text-2xl font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>
            <span>Quire</span>
            <span className="text-[var(--amber)]">craft</span>
          </div>
          <p className="mt-2 max-w-sm text-sm text-[var(--spine)]">You imagined it. We bound it.</p>
          <p className="mt-1 text-sm text-[var(--spine)]">Crafted in Hyderabad. Shipped across India.</p>
        </div>
        <div className="flex flex-col gap-2 text-sm font-semibold text-[var(--spine)]">
          <Link className="hover:text-[var(--ink)]" to="/">
            Home
          </Link>
          <Link className="hover:text-[var(--ink)]" to="/templates">
            Templates
          </Link>
          <Link className="hover:text-[var(--ink)]" to="/build">
            Build
          </Link>
          <Link className="hover:text-[var(--ink)]" to="/about">
            About
          </Link>
        </div>
        <div className="text-sm text-[var(--spine)]">
          <p className="font-semibold text-[var(--ink)]">Crafted in Hyderabad, India</p>
          <p className="mt-2">@quirecraft.in · quirecraft.in</p>
        </div>
      </div>
    </footer>
  )
}
