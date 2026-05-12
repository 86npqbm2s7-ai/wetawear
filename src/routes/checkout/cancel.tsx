import { Link, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/checkout/cancel')({
  component: CheckoutCancel,
})

function CheckoutCancel() {
  return (
    <main className="min-h-screen flex items-center justify-center px-5">
      <div className="max-w-md w-full text-center py-20">
        {/* Geometric X */}
        <div className="flex items-center justify-center mb-8">
          <div
            className="w-20 h-20 border border-[var(--c-border-light)] flex items-center justify-center"
            style={{ transform: 'rotate(45deg)' }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              style={{ transform: 'rotate(-45deg)' }}
            >
              <path
                d="M2 2L18 18M18 2L2 18"
                stroke="var(--c-muted)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        <p className="text-[10px] tracking-[0.5em] uppercase text-[var(--c-muted)] mb-4">
          Checkout Cancelled
        </p>
        <h1 className="font-display text-5xl md:text-6xl text-[var(--c-text)] mb-6">
          NO CHARGE
        </h1>
        <p className="text-[var(--c-text-dim)] text-sm font-light leading-relaxed mb-10">
          Your payment was cancelled. No charges were made to your account.
          Your cart items are still saved — pick up where you left off.
        </p>

        <div className="border-t border-[var(--c-border)] pt-8 flex flex-col gap-3">
          <Link
            to="/shop"
            className="block w-full py-3.5 border border-[var(--c-accent)] text-[var(--c-accent)] text-[11px] tracking-[0.25em] uppercase hover:bg-[var(--c-accent)] hover:text-[var(--c-black)] transition-all duration-300 font-medium"
          >
            Return to Shop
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
