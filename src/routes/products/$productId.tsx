import { Link, createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { ArrowLeft, ChevronDown, ChevronUp, Minus, Plus } from 'lucide-react'
import products from '../../data/products'
import { useCart } from '@/store/cart'
import { createCheckoutSession, getStripeEnabled } from '@/lib/stripe'

export const Route = createFileRoute('/products/$productId')({
  component: ProductPage,
  loader: async ({ params }) => {
    const product = products.find((p) => p.id === +params.productId)
    if (!product) throw new Error('Product not found')
    return product
  },
})

function ProductPage() {
  const product = Route.useLoaderData()
  const { addItem, openCart } = useCart()

  const [activeImg, setActiveImg] = useState(0)
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [detailsOpen, setDetailsOpen] = useState(true)
  const [shippingOpen, setShippingOpen] = useState(false)
  const [sizeError, setSizeError] = useState(false)
  const [addedFeedback, setAddedFeedback] = useState(false)
  const [buyLoading, setBuyLoading] = useState(false)

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true)
      setTimeout(() => setSizeError(false), 2500)
      return
    }
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: selectedSize,
      quantity,
    })
    setAddedFeedback(true)
    setTimeout(() => {
      setAddedFeedback(false)
      openCart()
    }, 600)
  }

  const handleBuyNow = async () => {
    if (!selectedSize) {
      setSizeError(true)
      setTimeout(() => setSizeError(false), 2500)
      return
    }
    setBuyLoading(true)
    try {
      const url = await createCheckoutSession({ data: product.id })
      if (url) window.location.href = url
    } catch (e) {
      console.error(e)
      setBuyLoading(false)
    }
  }

  return (
    <main className="pt-16 min-h-screen">
      {/* Breadcrumb */}
      <div className="px-5 md:px-8 max-w-screen-xl mx-auto py-5">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[var(--c-muted)] hover:text-[var(--c-text)] transition-colors"
        >
          <ArrowLeft size={13} />
          Collection
        </Link>
      </div>

      {/* Product layout */}
      <div className="max-w-screen-xl mx-auto px-5 md:px-8 pb-24">
        <div className="grid md:grid-cols-[1fr_420px] lg:grid-cols-[1fr_480px] gap-8 lg:gap-16">
          {/* ── Images ── */}
          <div className="flex flex-col gap-3">
            {/* Main image */}
            <div className="relative aspect-[4/5] overflow-hidden bg-[var(--c-card)]">
              {product.tag && (
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3 py-1 bg-[var(--c-accent)] text-[var(--c-black)] text-[9px] tracking-[0.2em] uppercase font-bold">
                    {product.tag}
                  </span>
                </div>
              )}
              <img
                key={activeImg}
                src={product.images[activeImg]}
                alt={`${product.name} view ${activeImg + 1}`}
                className="w-full h-full object-cover anim-fade-in"
                style={{ animationDuration: '0.3s' }}
              />
            </div>
            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-2">
                {product.images.map((src, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`relative aspect-square w-20 overflow-hidden border transition-all duration-200 ${
                      activeImg === i
                        ? 'border-[var(--c-accent)] thumb-active'
                        : 'border-[var(--c-border)] hover:border-[var(--c-border-light)]'
                    }`}
                    aria-label={`View image ${i + 1}`}
                  >
                    <img
                      src={src}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ── Details ── */}
          <div className="flex flex-col">
            {/* Category */}
            <p className="text-[10px] tracking-[0.4em] uppercase text-[var(--c-accent)] mb-3">
              {product.category === 'tracksuit'
                ? 'Tracksuit'
                : product.category === 'hoodie'
                  ? 'Hoodie'
                  : 'Matching Set'}
            </p>

            <h1 className="font-display text-4xl md:text-5xl text-[var(--c-text)] leading-tight mb-3">
              {product.name.toUpperCase()}
            </h1>

            <p className="text-2xl text-[var(--c-text)] font-light mb-6">
              ${product.price.toFixed(2)}
            </p>

            <p className="text-sm text-[var(--c-text-dim)] leading-relaxed mb-8 font-light">
              {product.shortDescription}
            </p>

            {/* Color swatches */}
            {product.colorSwatches.length > 0 && (
              <div className="mb-6">
                <p className="text-[10px] tracking-[0.25em] uppercase text-[var(--c-muted)] mb-3">
                  Colour — {product.colorSwatches[0].name}
                </p>
                <div className="flex gap-2">
                  {product.colorSwatches.map((swatch) => (
                    <div
                      key={swatch.name}
                      title={swatch.name}
                      className="w-7 h-7 rounded-full border-2 border-[var(--c-border-light)] cursor-default"
                      style={{ background: swatch.hex }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Size selector */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <p
                  className={`text-[10px] tracking-[0.25em] uppercase transition-colors ${
                    sizeError ? 'text-red-400' : 'text-[var(--c-muted)]'
                  }`}
                >
                  {sizeError ? 'Please select a size' : `Size${selectedSize ? ` — ${selectedSize}` : ''}`}
                </p>
                <button className="text-[10px] tracking-[0.15em] uppercase text-[var(--c-muted)] hover:text-[var(--c-text)] transition-colors underline underline-offset-2">
                  Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size.label}
                    onClick={() => {
                      if (!size.available) return
                      setSelectedSize(size.label)
                      setSizeError(false)
                    }}
                    disabled={!size.available}
                    className={`size-btn px-3 ${!size.available ? 'size-btn-unavailable' : ''} ${
                      selectedSize === size.label ? 'size-btn-selected' : ''
                    }`}
                    title={!size.available ? 'Out of stock' : size.label}
                  >
                    {size.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-6">
              <p className="text-[10px] tracking-[0.25em] uppercase text-[var(--c-muted)] mb-3">
                Quantity
              </p>
              <div className="inline-flex border border-[var(--c-border-light)] divide-x divide-[var(--c-border-light)]">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center text-[var(--c-muted)] hover:text-[var(--c-text)] transition-colors"
                  aria-label="Decrease"
                >
                  <Minus size={13} />
                </button>
                <span className="w-12 h-10 flex items-center justify-center text-sm text-[var(--c-text)]">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-10 h-10 flex items-center justify-center text-[var(--c-muted)] hover:text-[var(--c-text)] transition-colors"
                  aria-label="Increase"
                >
                  <Plus size={13} />
                </button>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col gap-3 mb-10">
              <button
                onClick={handleAddToCart}
                className={`w-full py-4 border text-[11px] tracking-[0.25em] uppercase font-semibold transition-all duration-200 ${
                  addedFeedback
                    ? 'border-[var(--c-accent)] bg-[var(--c-accent)]/10 text-[var(--c-accent)]'
                    : 'border-[var(--c-border-light)] text-[var(--c-text)] hover:border-[var(--c-text)]'
                }`}
              >
                {addedFeedback ? 'Added to Cart' : 'Add to Cart'}
              </button>
              <button
                onClick={handleBuyNow}
                disabled={buyLoading}
                className="w-full py-4 bg-[var(--c-accent)] text-[var(--c-black)] text-[11px] tracking-[0.25em] uppercase font-semibold hover:bg-[var(--c-accent-light)] disabled:opacity-60 disabled:cursor-wait transition-colors duration-200"
              >
                {buyLoading ? 'Redirecting...' : 'Buy Now'}
              </button>
            </div>

            {/* Shipping note */}
            <p className="text-[10px] tracking-[0.15em] text-[var(--c-muted)] mb-8 text-center">
              Free shipping on orders over $200 · Worldwide delivery
            </p>

            {/* Māori geometric accent */}
            <div className="flex items-center gap-3 mb-8 opacity-30">
              {Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={i}
                  className="w-4 h-4 border border-[var(--c-accent)]"
                  style={{ transform: i % 2 === 0 ? 'rotate(45deg)' : 'none' }}
                />
              ))}
            </div>

            {/* Accordions */}
            <div className="space-y-0 border-t border-[var(--c-border)]">
              {/* Details */}
              <div className="border-b border-[var(--c-border)]">
                <button
                  onClick={() => setDetailsOpen((v) => !v)}
                  className="w-full flex items-center justify-between py-4 text-[11px] tracking-[0.2em] uppercase text-[var(--c-text-dim)] hover:text-[var(--c-text)] transition-colors"
                >
                  Product Details
                  {detailsOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
                <div className={`accordion-content ${detailsOpen ? 'open' : ''}`}>
                  <div className="pb-5 space-y-3">
                    <p className="text-sm text-[var(--c-text-dim)] leading-relaxed font-light">
                      {product.description}
                    </p>
                    {product.fabric && (
                      <p className="text-[11px] tracking-[0.1em] text-[var(--c-muted)] uppercase mt-3">
                        {product.fabric}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Shipping */}
              <div className="border-b border-[var(--c-border)]">
                <button
                  onClick={() => setShippingOpen((v) => !v)}
                  className="w-full flex items-center justify-between py-4 text-[11px] tracking-[0.2em] uppercase text-[var(--c-text-dim)] hover:text-[var(--c-text)] transition-colors"
                >
                  Shipping & Returns
                  {shippingOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
                <div className={`accordion-content ${shippingOpen ? 'open' : ''}`}>
                  <div className="pb-5 space-y-2 text-sm text-[var(--c-text-dim)] font-light leading-relaxed">
                    <p>Free shipping on orders over $200. Standard 3–7 business days.</p>
                    <p>Express available at checkout. International shipping to 40+ countries.</p>
                    <p>Returns accepted within 14 days in original condition.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related products */}
        <div className="mt-24 pt-16 border-t border-[var(--c-border)]">
          <div className="flex items-end justify-between mb-10">
            <h2 className="font-display text-4xl text-[var(--c-text)]">
              YOU MAY ALSO LIKE
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {products
              .filter((p) => p.id !== product.id && p.category === product.category)
              .slice(0, 4)
              .concat(
                products
                  .filter(
                    (p) =>
                      p.id !== product.id && p.category !== product.category,
                  )
                  .slice(0, 4),
              )
              .slice(0, 4)
              .map((p, i) => (
                <Link
                  key={p.id}
                  to="/products/$productId"
                  params={{ productId: p.id.toString() }}
                  className="product-card block group"
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-[var(--c-card)] mb-3">
                    <img src={p.image} alt={p.name} className="img-primary" />
                    {p.images[1] && (
                      <img src={p.images[1]} alt="" className="img-secondary" />
                    )}
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-sm font-medium text-[var(--c-text)] group-hover:text-[var(--c-accent)] transition-colors">
                      {p.name}
                    </h3>
                    <p className="text-sm text-[var(--c-text-dim)] font-light">${p.price}</p>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </main>
  )
}
