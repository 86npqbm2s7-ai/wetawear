import { createFileRoute, Link } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Instagram } from 'lucide-react'
import products from '@/data/products'
import { ProductCard } from '@/components/ProductCard'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function useReveal() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('reveal')
            entry.target.classList.add('anim-fade-up')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    el.querySelectorAll<HTMLElement>('[data-reveal]').forEach((child) =>
      observer.observe(child),
    )
    return () => observer.disconnect()
  }, [])
  return ref
}

function HomePage() {
  const featuredProducts = products.slice(0, 4)
  const gridRef = useReveal()
  const aboutRef = useReveal()
  const emailRef = useReveal()
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
    }
  }

  return (
    <main>
      {/* ── Hero ── */}
      <section className="relative h-screen min-h-[600px] overflow-hidden flex items-center justify-center">
        <img
          src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=1920&q=80"
          alt="MAKEA hero"
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.04]"
          style={{ filter: 'brightness(0.38)' }}
          fetchPriority="high"
        />
        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(10,10,9,0.3) 0%, transparent 40%, rgba(10,10,9,0.7) 80%, var(--c-black) 100%)',
          }}
        />

        {/* Māori-inspired corner geometric accent */}
        <div className="absolute top-24 left-8 opacity-20 hidden md:block">
          <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
            <path d="M0 60 L0 0 L60 0" stroke="var(--c-accent)" strokeWidth="1" />
            <path d="M8 52 L8 8 L52 8" stroke="var(--c-accent)" strokeWidth="0.5" />
            <rect x="16" y="16" width="8" height="8" fill="var(--c-accent)" />
          </svg>
        </div>
        <div className="absolute top-24 right-8 opacity-20 hidden md:block" style={{ transform: 'scaleX(-1)' }}>
          <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
            <path d="M0 60 L0 0 L60 0" stroke="var(--c-accent)" strokeWidth="1" />
            <path d="M8 52 L8 8 L52 8" stroke="var(--c-accent)" strokeWidth="0.5" />
            <rect x="16" y="16" width="8" height="8" fill="var(--c-accent)" />
          </svg>
        </div>

        {/* Hero content */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 pointer-events-none">
          <p
            className="reveal anim-fade-up delay-75 text-[10px] tracking-[0.6em] uppercase text-[var(--c-accent)] mb-6"
            style={{ animationFillMode: 'forwards' }}
          >
            Season I — Limited Drop
          </p>
          <h1
            className="reveal anim-fade-up delay-150 font-display text-[clamp(5rem,18vw,15rem)] leading-none text-[var(--c-text)]"
            style={{ animationFillMode: 'forwards' }}
          >
            MAKEA
          </h1>
          <p
            className="reveal anim-fade-up delay-250 mt-5 text-sm md:text-base font-light tracking-[0.2em] uppercase text-[var(--c-text-dim)]"
            style={{ animationFillMode: 'forwards' }}
          >
            Built for movement. Designed for presence.
          </p>
          <div
            className="reveal anim-fade-up delay-400 mt-10 flex gap-4 pointer-events-auto"
            style={{ animationFillMode: 'forwards' }}
          >
            <Link
              to="/shop"
              className="px-8 py-3.5 border border-[var(--c-accent)] text-[var(--c-accent)] text-[11px] tracking-[0.25em] uppercase hover:bg-[var(--c-accent)] hover:text-[var(--c-black)] transition-all duration-300 font-medium"
            >
              Shop Now
            </Link>
            <a
              href="#about"
              className="px-8 py-3.5 border border-[var(--c-border-light)] text-[var(--c-text-dim)] text-[11px] tracking-[0.25em] uppercase hover:border-[var(--c-text)] hover:text-[var(--c-text)] transition-all duration-300"
            >
              Our Story
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[var(--c-muted)]">
          <span className="text-[9px] tracking-[0.35em] uppercase">Scroll</span>
          <div className="w-px h-7 bg-[var(--c-muted)] anim-pulse-y" />
        </div>
      </section>

      {/* ── Marquee ticker ── */}
      <div className="overflow-hidden border-y border-[var(--c-border)] bg-[var(--c-dark)] py-3.5">
        <div className="flex anim-marquee whitespace-nowrap">
          {Array.from({ length: 4 }).map((_, i) => (
            <span
              key={i}
              className="shrink-0 text-[10px] tracking-[0.4em] uppercase text-[var(--c-muted)] px-8"
            >
              Built for Movement&nbsp; &mdash; &nbsp;Designed for Presence&nbsp; &mdash; &nbsp;Limited Drops&nbsp; &mdash; &nbsp;Urban Luxury&nbsp; &mdash; &nbsp;New Zealand&nbsp; &mdash; &nbsp;Season I&nbsp; &mdash; &nbsp;Free Shipping Over $200&nbsp; &mdash; &nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* ── Featured products ── */}
      <section id="drops" className="py-24 px-5 md:px-8 max-w-screen-xl mx-auto">
        <div ref={gridRef}>
          <div className="flex items-end justify-between mb-14" data-reveal>
            <div>
              <p className="text-[10px] tracking-[0.4em] uppercase text-[var(--c-accent)] mb-2">
                Season I
              </p>
              <h2 className="font-display text-5xl md:text-7xl text-[var(--c-text)]">
                THE DROP
              </h2>
            </div>
            <Link
              to="/shop"
              className="hidden md:flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[var(--c-text-dim)] hover:text-[var(--c-accent)] transition-colors group"
            >
              View All
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5" data-reveal>
            {featuredProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>

          <div className="mt-10 flex justify-center md:hidden" data-reveal>
            <Link
              to="/shop"
              className="text-[11px] tracking-[0.2em] uppercase border border-[var(--c-border-light)] px-8 py-3 text-[var(--c-text-dim)] hover:border-[var(--c-accent)] hover:text-[var(--c-accent)] transition-all duration-200"
            >
              View All Pieces
            </Link>
          </div>
        </div>
      </section>

      {/* ── About / Brand story ── */}
      <section id="about" className="relative overflow-hidden">
        <div className="grid md:grid-cols-2 min-h-[60vh]">
          {/* Image */}
          <div className="relative aspect-[4/5] md:aspect-auto overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80"
              alt="MAKEA craftsmanship"
              className="w-full h-full object-cover"
              style={{ filter: 'brightness(0.75)' }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(135deg, rgba(10,10,9,0.4) 0%, transparent 60%)',
              }}
            />
          </div>

          {/* Text */}
          <div
            ref={aboutRef}
            className="flex flex-col justify-center px-10 md:px-16 py-20 bg-[var(--c-dark)]"
          >
            <div data-reveal>
              <p className="text-[10px] tracking-[0.5em] uppercase text-[var(--c-accent)] mb-4">
                The Brand
              </p>
            </div>
            <h2
              data-reveal
              className="font-display text-5xl md:text-6xl leading-tight text-[var(--c-text)] mb-8"
            >
              FORGED IN
              <br />
              PURPOSE
            </h2>
            <p
              data-reveal
              className="text-[var(--c-text-dim)] leading-relaxed mb-6 text-sm font-light max-w-md"
            >
              MAKEA — from the Māori word for iron — was built on the belief that
              streetwear should do more than look good. Every piece is cut with
              precision, finished with care, and designed to hold its shape through
              real movement, real weather, real life.
            </p>
            <p
              data-reveal
              className="text-[var(--c-text-dim)] leading-relaxed mb-10 text-sm font-light max-w-md"
            >
              We release in limited quantities. No restocks. No compromises.
              When a piece is gone, it's gone — and that's the point.
            </p>
            <div data-reveal className="koru-divider mb-10">
              <span className="text-[9px] tracking-[0.4em] text-[var(--c-muted)] uppercase whitespace-nowrap">
                Limited Edition
              </span>
            </div>
            <div data-reveal className="flex gap-12">
              {[
                { value: '320', unit: 'GSM', label: 'Avg. fabric weight' },
                { value: '100%', unit: '', label: 'Preshrunk cotton' },
                { value: '<200', unit: 'pcs', label: 'Per colourway' },
              ].map(({ value, unit, label }) => (
                <div key={label}>
                  <div className="font-display text-3xl text-[var(--c-text)]">
                    {value}
                    <span className="text-base text-[var(--c-accent)] ml-0.5">{unit}</span>
                  </div>
                  <p className="text-[10px] tracking-[0.15em] uppercase text-[var(--c-muted)] mt-1">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Full-width feature callout ── */}
      <section className="relative h-[55vh] overflow-hidden flex items-center justify-center">
        <img
          src="https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=1920&q=80"
          alt="MAKEA collection"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: 'brightness(0.3)' }}
        />
        <div
          className="absolute inset-0"
          style={{ background: 'rgba(10,10,9,0.35)' }}
        />
        <div className="relative z-10 text-center px-6">
          <p className="text-[10px] tracking-[0.5em] uppercase text-[var(--c-accent)] mb-4">
            Tracksuits
          </p>
          <h2 className="font-display text-[clamp(3rem,10vw,8rem)] leading-none text-[var(--c-text)] mb-8">
            THE PHANTOM
          </h2>
          <Link
            to="/products/$productId"
            params={{ productId: '1' }}
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase border border-[var(--c-accent)] text-[var(--c-accent)] px-8 py-3.5 hover:bg-[var(--c-accent)] hover:text-[var(--c-black)] transition-all duration-300 group"
          >
            Shop Now
            <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* ── Second product row ── */}
      <section className="py-24 px-5 md:px-8 max-w-screen-xl mx-auto">
        <div className="flex items-end justify-between mb-14">
          <div>
            <p className="text-[10px] tracking-[0.4em] uppercase text-[var(--c-accent)] mb-2">
              This Season
            </p>
            <h2 className="font-display text-5xl md:text-7xl text-[var(--c-text)]">
              MORE PIECES
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
          {products.slice(4, 8).map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </section>

      {/* ── Instagram / Social ── */}
      <section className="py-20 px-5 md:px-8 border-t border-[var(--c-border)]">
        <div className="max-w-screen-xl mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-4">
            <div>
              <p className="text-[10px] tracking-[0.4em] uppercase text-[var(--c-accent)] mb-2">
                Community
              </p>
              <h2 className="font-display text-5xl text-[var(--c-text)]">
                @MAKEAOFFICIAL
              </h2>
            </div>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[var(--c-text-dim)] hover:text-[var(--c-accent)] transition-colors"
              >
                <Instagram size={14} />
                Instagram
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[var(--c-text-dim)] hover:text-[var(--c-accent)] transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.72a8.19 8.19 0 0 0 4.79 1.52V6.79a4.85 4.85 0 0 1-1.02-.1z" />
                </svg>
                TikTok
              </a>
            </div>
          </div>

          {/* Social grid - cinematic clothing shots */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {[
              'https://images.unsplash.com/photo-1556821840-3a63f15732ce?auto=format&fit=crop&w=400&q=75',
              'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=400&q=75',
              'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=400&q=75',
              'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=400&q=75',
            ].map((src, i) => (
              <a
                key={i}
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="relative aspect-square overflow-hidden block group"
              >
                <img
                  src={src}
                  alt={`MAKEA Instagram post ${i + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  style={{ filter: 'brightness(0.85)' }}
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[var(--c-black)]/40">
                  <Instagram size={24} className="text-white" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Email signup ── */}
      <section
        ref={emailRef}
        id="notify"
        className="py-28 px-5 md:px-8 border-t border-[var(--c-border)] bg-[var(--c-dark)]"
      >
        <div className="max-w-2xl mx-auto text-center">
          <div data-reveal>
            <p className="text-[10px] tracking-[0.5em] uppercase text-[var(--c-accent)] mb-4">
              Early Access
            </p>
          </div>
          <h2
            data-reveal
            className="font-display text-5xl md:text-7xl text-[var(--c-text)] mb-6"
          >
            GET THE DROP
          </h2>
          <p
            data-reveal
            className="text-[var(--c-text-dim)] text-sm font-light leading-relaxed mb-10"
          >
            Be first to know when new pieces land. No spam — just early access
            to limited releases before they go public.
          </p>
          {submitted ? (
            <div data-reveal className="py-4">
              <p className="text-[var(--c-accent)] text-sm tracking-[0.1em]">
                You're on the list. Watch your inbox.
              </p>
            </div>
          ) : (
            <form
              data-reveal
              onSubmit={handleEmailSubmit}
              className="flex flex-col sm:flex-row gap-0 max-w-md mx-auto"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="your@email.com"
                className="flex-1 bg-transparent border border-[var(--c-border-light)] px-5 py-3.5 text-sm text-[var(--c-text)] placeholder-[var(--c-muted)] focus:outline-none focus:border-[var(--c-accent)] transition-colors"
              />
              <button
                type="submit"
                className="px-7 py-3.5 bg-[var(--c-accent)] text-[var(--c-black)] text-[11px] tracking-[0.25em] uppercase font-semibold hover:bg-[var(--c-accent-light)] transition-colors duration-200 whitespace-nowrap"
              >
                Notify Me
              </button>
            </form>
          )}
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-[var(--c-border)] px-5 md:px-8 py-12">
        <div className="max-w-screen-xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between gap-10 mb-12">
            <div>
              <p className="font-display text-3xl tracking-widest text-[var(--c-text)] mb-3">
                MAKEA
              </p>
              <p className="text-xs text-[var(--c-muted)] max-w-[200px] leading-relaxed">
                Urban luxury streetwear. Limited drops. Built to last.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-x-16 gap-y-8 text-[11px] tracking-[0.15em] uppercase">
              {[
                {
                  title: 'Shop',
                  links: [
                    { label: 'All Products', to: '/shop' },
                    { label: 'Tracksuits', to: '/shop?category=tracksuit' },
                    { label: 'Hoodies', to: '/shop?category=hoodie' },
                    { label: 'Sets', to: '/shop?category=set' },
                  ],
                },
                {
                  title: 'Info',
                  links: [
                    { label: 'About', to: '/#about' },
                    { label: 'Sizing', to: '/#sizing' },
                    { label: 'Shipping', to: '/#shipping' },
                    { label: 'Returns', to: '/#returns' },
                  ],
                },
                {
                  title: 'Follow',
                  links: [
                    { label: 'Instagram', to: 'https://instagram.com' },
                    { label: 'TikTok', to: 'https://tiktok.com' },
                  ],
                },
              ].map(({ title, links }) => (
                <div key={title}>
                  <p className="text-[var(--c-muted)] mb-4">{title}</p>
                  <ul className="space-y-3">
                    {links.map(({ label, to }) => (
                      <li key={label}>
                        <Link
                          to={to as '/shop'}
                          className="text-[var(--c-text-dim)] hover:text-[var(--c-text)] transition-colors"
                        >
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Geometric pattern divider */}
          <div className="border-t border-[var(--c-border)] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[10px] tracking-[0.2em] text-[var(--c-muted)]">
              &copy; {new Date().getFullYear()} MAKEA. All rights reserved.
            </p>
            <div className="flex items-center gap-1">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="w-3 h-3 border border-[var(--c-border)]"
                  style={{
                    background:
                      i % 3 === 0 ? 'var(--c-border)' : 'transparent',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
