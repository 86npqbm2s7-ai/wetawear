import { useState, useEffect } from 'react'
import { Link } from '@tanstack/react-router'
import { ShoppingBag, Menu, X } from 'lucide-react'
import { useCart } from '@/store/cart'

export function Nav() {
  const { totalItems, openCart } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
          scrolled
            ? 'bg-[var(--c-black)]/95 backdrop-blur-md border-[var(--c-border)]'
            : 'bg-transparent border-transparent'
        }`}
      >
        <div className="max-w-screen-xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="font-display text-3xl tracking-[0.12em] text-[var(--c-text)] hover:text-[var(--c-accent)] transition-colors duration-200"
          >
            MAKEA
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-10">
            {[
              { label: 'SHOP', to: '/shop' },
              { label: 'DROPS', to: '/#drops' },
              { label: 'ABOUT', to: '/#about' },
            ].map(({ label, to }) => (
              <Link
                key={label}
                to={to as '/shop'}
                className="text-[11px] tracking-[0.2em] text-[var(--c-text-dim)] hover:text-[var(--c-text)] transition-colors duration-200"
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-5">
            <button
              onClick={openCart}
              className="relative text-[var(--c-text-dim)] hover:text-[var(--c-text)] transition-colors duration-200"
              aria-label="Open cart"
            >
              <ShoppingBag size={20} strokeWidth={1.5} />
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-[var(--c-accent)] text-[var(--c-black)] text-[9px] font-bold flex items-center justify-center leading-none">
                  {totalItems > 9 ? '9+' : totalItems}
                </span>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden text-[var(--c-text-dim)] hover:text-[var(--c-text)] transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-[var(--c-black)] flex flex-col pt-20 px-8">
          <div className="flex flex-col gap-8 mt-8">
            {[
              { label: 'SHOP', to: '/shop' },
              { label: 'DROPS', to: '/#drops' },
              { label: 'ABOUT', to: '/#about' },
            ].map(({ label, to }) => (
              <Link
                key={label}
                to={to as '/shop'}
                onClick={() => setMobileOpen(false)}
                className="font-display text-5xl tracking-wider text-[var(--c-text-dim)] hover:text-[var(--c-text)] transition-colors"
              >
                {label}
              </Link>
            ))}
          </div>
          <div className="mt-auto pb-12 flex items-center gap-6">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="text-[11px] tracking-[0.2em] text-[var(--c-muted)] hover:text-[var(--c-text)] transition-colors"
            >
              INSTAGRAM
            </a>
            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noreferrer"
              className="text-[11px] tracking-[0.2em] text-[var(--c-muted)] hover:text-[var(--c-text)] transition-colors"
            >
              TIKTOK
            </a>
          </div>
        </div>
      )}
    </>
  )
}
