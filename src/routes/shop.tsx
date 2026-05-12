import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { SlidersHorizontal, X } from 'lucide-react'
import products from '@/data/products'
import type { Product } from '@/data/products'
import { ProductCard } from '@/components/ProductCard'

export const Route = createFileRoute('/shop')({
  component: ShopPage,
})

type Category = 'all' | 'tracksuit' | 'hoodie' | 'set'
type SortOrder = 'featured' | 'price-asc' | 'price-desc' | 'newest'

const CATEGORIES: { value: Category; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'tracksuit', label: 'Tracksuits' },
  { value: 'hoodie', label: 'Hoodies' },
  { value: 'set', label: 'Matching Sets' },
]

function ShopPage() {
  const [category, setCategory] = useState<Category>('all')
  const [sort, setSort] = useState<SortOrder>('featured')
  const [showFilters, setShowFilters] = useState(false)

  const filtered = products
    .filter((p) => category === 'all' || p.category === category)
    .sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price
      if (sort === 'price-desc') return b.price - a.price
      if (sort === 'newest') return b.id - a.id
      return a.id - b.id
    })

  return (
    <main className="pt-16 min-h-screen">
      {/* Shop header */}
      <div className="relative border-b border-[var(--c-border)] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1920&q=80"
            alt=""
            className="w-full h-full object-cover"
            style={{ filter: 'brightness(0.18)' }}
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(to right, var(--c-black) 0%, transparent 50%, var(--c-black) 100%)' }}
          />
        </div>
        <div className="relative z-10 py-20 px-5 md:px-8 max-w-screen-xl mx-auto">
          <p className="text-[10px] tracking-[0.5em] uppercase text-[var(--c-accent)] mb-3">
            Season I
          </p>
          <h1 className="font-display text-6xl md:text-8xl text-[var(--c-text)]">
            COLLECTION
          </h1>
          <p className="mt-4 text-[var(--c-text-dim)] text-sm font-light max-w-sm">
            {products.length} pieces. Limited quantities. No restocks.
          </p>
        </div>
      </div>

      {/* Filter bar */}
      <div className="sticky top-16 z-30 bg-[var(--c-dark)]/95 backdrop-blur-md border-b border-[var(--c-border)]">
        <div className="max-w-screen-xl mx-auto px-5 md:px-8 py-3 flex items-center justify-between gap-4">
          {/* Category tabs */}
          <div className="flex items-center gap-1 overflow-x-auto hide-scrollbar">
            {CATEGORIES.map(({ value, label }) => (
              <button
                key={value}
                onClick={() => setCategory(value)}
                className={`filter-tab ${category === value ? 'filter-tab-active' : ''}`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 flex-shrink-0">
            {/* Sort */}
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOrder)}
              className="text-[10px] tracking-[0.15em] uppercase bg-transparent border border-[var(--c-border)] text-[var(--c-muted)] px-3 py-2 focus:outline-none focus:border-[var(--c-border-light)] cursor-pointer appearance-none pr-6"
              style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%23686864'/%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 8px center' }}
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low–High</option>
              <option value="price-desc">Price: High–Low</option>
            </select>

            <span className="text-[10px] tracking-[0.15em] text-[var(--c-muted)] hidden md:block">
              {filtered.length} item{filtered.length !== 1 ? 's' : ''}
            </span>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-screen-xl mx-auto px-5 md:px-8 py-12">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 gap-5">
            <p className="text-[var(--c-muted)] text-sm tracking-wide">
              No pieces in this category
            </p>
            <button
              onClick={() => setCategory('all')}
              className="text-[10px] tracking-[0.2em] uppercase text-[var(--c-accent)] border border-[var(--c-accent)] px-6 py-3 hover:bg-[var(--c-accent)] hover:text-[var(--c-black)] transition-all duration-200"
            >
              View All
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10">
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}
      </div>

      {/* Bottom CTA */}
      <section className="border-t border-[var(--c-border)] bg-[var(--c-dark)] py-20 px-5 text-center">
        <p className="text-[10px] tracking-[0.5em] uppercase text-[var(--c-accent)] mb-3">
          Don't miss out
        </p>
        <h2 className="font-display text-4xl md:text-5xl text-[var(--c-text)] mb-6">
          GET EARLY ACCESS
        </h2>
        <p className="text-[var(--c-text-dim)] text-sm mb-8 font-light">
          Sign up to be first for upcoming drops.
        </p>
        <Link
          to="/#notify"
          className="inline-block px-8 py-3.5 border border-[var(--c-accent)] text-[var(--c-accent)] text-[11px] tracking-[0.25em] uppercase hover:bg-[var(--c-accent)] hover:text-[var(--c-black)] transition-all duration-300"
        >
          Join the List
        </Link>
      </section>
    </main>
  )
}
