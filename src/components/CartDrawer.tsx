import { X, Minus, Plus, ShoppingBag } from 'lucide-react'
import { useCart } from '@/store/cart'
import { createCheckoutSession, getStripeEnabled } from '@/lib/stripe'
import { useState, useEffect } from 'react'
import { Link } from '@tanstack/react-router'

export function CartDrawer() {
  const { items, isOpen, subtotal, closeCart, removeItem, updateQty } = useCart()
  const [stripeEnabled, setStripeEnabled] = useState<boolean | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    getStripeEnabled().then(setStripeEnabled)
  }, [])

  if (!isOpen) return null

  const handleCheckout = async () => {
    if (!items.length || !stripeEnabled) return
    setLoading(true)
    try {
      const first = items[0]
      const url = await createCheckoutSession({ data: first.productId })
      if (url) window.location.href = url
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* Overlay */}
      <div
        className="cart-overlay"
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div className="cart-drawer" role="dialog" aria-label="Shopping cart">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--c-border)]">
          <div className="flex items-center gap-3">
            <ShoppingBag size={18} strokeWidth={1.5} className="text-[var(--c-text-dim)]" />
            <span className="font-display text-xl tracking-wider">CART</span>
            <span className="text-xs text-[var(--c-muted)]">
              ({items.reduce((s, i) => s + i.quantity, 0)})
            </span>
          </div>
          <button
            onClick={closeCart}
            className="text-[var(--c-muted)] hover:text-[var(--c-text)] transition-colors"
            aria-label="Close cart"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-5 py-16">
              <ShoppingBag size={40} strokeWidth={1} className="text-[var(--c-border-light)]" />
              <p className="text-[var(--c-muted)] text-sm tracking-wide">Your cart is empty</p>
              <Link
                to="/shop"
                onClick={closeCart}
                className="text-[11px] tracking-[0.2em] uppercase border border-[var(--c-border-light)] px-6 py-3 text-[var(--c-text-dim)] hover:border-[var(--c-accent)] hover:text-[var(--c-accent)] transition-all duration-200"
              >
                Browse Collection
              </Link>
            </div>
          ) : (
            <div className="flex flex-col gap-5">
              {items.map((item) => (
                <div
                  key={`${item.productId}-${item.size}`}
                  className="flex gap-4 pb-5 border-b border-[var(--c-border)] last:border-0"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-24 object-cover flex-shrink-0 bg-[var(--c-card)]"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-[var(--c-text)] leading-tight mb-0.5 truncate">
                      {item.name}
                    </h4>
                    <p className="text-[11px] text-[var(--c-muted)] tracking-wider uppercase mb-3">
                      Size {item.size}
                    </p>
                    <div className="flex items-center justify-between">
                      {/* Qty controls */}
                      <div className="flex items-center border border-[var(--c-border-light)] divide-x divide-[var(--c-border-light)]">
                        <button
                          onClick={() => updateQty(item.productId, item.size, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center text-[var(--c-muted)] hover:text-[var(--c-text)] transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-8 h-8 flex items-center justify-center text-xs text-[var(--c-text)]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQty(item.productId, item.size, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center text-[var(--c-muted)] hover:text-[var(--c-text)] transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <div className="text-sm font-medium text-[var(--c-text)]">
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                    <button
                      onClick={() => removeItem(item.productId, item.size)}
                      className="mt-2 text-[10px] tracking-[0.15em] uppercase text-[var(--c-muted)] hover:text-[var(--c-text)] transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-[var(--c-border)] bg-[var(--c-card)]">
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs tracking-[0.15em] uppercase text-[var(--c-muted)]">Subtotal</span>
              <span className="text-sm font-medium text-[var(--c-text)]">${subtotal.toFixed(2)}</span>
            </div>
            <p className="text-[10px] text-[var(--c-muted)] mb-5">
              Shipping and taxes calculated at checkout
            </p>

            {stripeEnabled ? (
              <button
                onClick={handleCheckout}
                disabled={loading}
                className="w-full bg-[var(--c-accent)] text-[var(--c-black)] py-4 text-[11px] tracking-[0.25em] uppercase font-semibold hover:bg-[var(--c-accent-light)] disabled:opacity-60 disabled:cursor-wait transition-colors duration-200"
              >
                {loading ? 'Processing...' : 'Proceed to Checkout'}
              </button>
            ) : (
              <div className="w-full border border-[var(--c-border-light)] py-4 text-[11px] tracking-[0.2em] uppercase text-center text-[var(--c-muted)]">
                Checkout Unavailable
              </div>
            )}
          </div>
        )}
      </div>
    </>
  )
}
