import { Link } from '@tanstack/react-router'
import type { Product } from '@/data/products'
import { useCart } from '@/store/cart'
import { useState } from 'react'

interface ProductCardProps {
  product: Product
  index?: number
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addItem, openCart } = useCart()
  const [adding, setAdding] = useState(false)

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const firstAvailable = product.sizes.find((s) => s.available)
    if (!firstAvailable) return
    setAdding(true)
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: firstAvailable.label,
      quantity: 1,
    })
    setTimeout(() => {
      setAdding(false)
      openCart()
    }, 400)
  }

  return (
    <Link
      to="/products/$productId"
      params={{ productId: product.id.toString() }}
      className="product-card block group"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Image area */}
      <div className="relative aspect-[3/4] overflow-hidden bg-[var(--c-card)] mb-3">
        {/* Hover overlay with quick-add */}
        <div className="absolute inset-0 z-10 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={handleQuickAdd}
            className="mx-4 mb-4 py-3 bg-[var(--c-black)]/90 backdrop-blur-sm text-[var(--c-text)] text-[10px] tracking-[0.25em] uppercase font-medium hover:bg-[var(--c-accent)] hover:text-[var(--c-black)] transition-all duration-200"
          >
            {adding ? 'Added' : 'Quick Add'}
          </button>
        </div>

        {/* Primary image */}
        <img
          src={product.image}
          alt={product.name}
          className="img-primary"
        />
        {/* Secondary image (hover) */}
        {product.images[1] && (
          <img
            src={product.images[1]}
            alt={`${product.name} alternate view`}
            className="img-secondary"
          />
        )}

        {/* Tag badge */}
        {product.tag && (
          <div className="absolute top-3 left-3 z-20">
            <span className="px-2.5 py-1 bg-[var(--c-accent)] text-[var(--c-black)] text-[9px] tracking-[0.2em] uppercase font-bold">
              {product.tag}
            </span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="space-y-1.5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-medium text-[var(--c-text)] leading-tight group-hover:text-[var(--c-accent)] transition-colors duration-200">
            {product.name}
          </h3>
          <span className="text-sm text-[var(--c-text-dim)] flex-shrink-0 font-light">
            ${product.price}
          </span>
        </div>
        <p className="text-[11px] text-[var(--c-muted)] tracking-wider uppercase">
          {product.category === 'tracksuit'
            ? 'Tracksuit'
            : product.category === 'hoodie'
              ? 'Hoodie'
              : product.category === 'set'
                ? 'Matching Set'
                : 'Tee'}
        </p>
        {/* Color dots */}
        {product.colorSwatches.length > 1 && (
          <div className="flex gap-1.5 pt-0.5">
            {product.colorSwatches.map((swatch) => (
              <div
                key={swatch.name}
                title={swatch.name}
                className="w-3 h-3 rounded-full border border-[var(--c-border-light)]"
                style={{ background: swatch.hex }}
              />
            ))}
          </div>
        )}
      </div>
    </Link>
  )
}
