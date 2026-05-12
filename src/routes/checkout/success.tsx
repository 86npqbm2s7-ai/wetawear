import { Link, createFileRoute } from '@tanstack/react-router'
import { useEffect } from 'react'
import { useCart } from '@/store/cart'

export const Route = createFileRoute('/checkout/success')({
  component: CheckoutSuccess,
})

function CheckoutSuccess() {
  const { clearCart } = useCart()

  useEffect(() => {
    clearCart()
  }, [clearCart])

  return (
    <main className="min-h-screen flex items-center justify-center px-5">
      <div className="max-w-md w-full text-center py-20">
        {/* Geometric checkmark */}
        <div className="flex items-center justify-center mb-8">
          <div className="relative w-20 h-20 border border-[var(--c-accent)] flex items-center justify-center" style={{ transform: 'rotate(45deg)' }}>
            <svg
              width="28"
              height="22"
              viewBox="0 0 28 22"
              fill="none"
              style={{ transform: 'rotate(-45deg)' }}
            >
              <path
                d="M2 11L9.5 19L26 2"
                stroke="var(--c-accent)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        <p className="text-[10px] tracking-[0.5em] uppercase text-[var(--c-accent)] mb-4">
          Order Confirmed
        </p>
        <h1 className="font-display text-5xl md:text-6xl text-[var(--c-text)] mb-6">
          THANK YOU
        </h1>
        <p className="text-[var(--c-text-dim)] text-sm font-light leading-relaxed mb-10">
          Your order has been placed and is being processed. You'll receive a
          confirmation email shortly. Expect delivery within 3–7 business days.
        </p>

        <div className="border-t border-[var(--c-border)] pt-8 flex flex-col gap-3">
          <Link
            to="/shop"
            className="block w-full py-3.5 bg-[var(--c-accent)] text-[var(--c-black)] text-[11px] tracking-[0.25em] uppercase font-semibold hover:bg-[var(--c-accent-light)] transition-colors duration-200"
          >
            Continue Shopping
          </Link>
          <Link
            to="/"
            className="block w-full py-3.5 border border-[var(--c-border-light)] text-[var(--c-text-dim)] text-[11px] tracking-[0.2em] uppercase hover:border-[var(--c-text)] hover:text-[var(--c-text)] transition-all duration-200"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  )
}
