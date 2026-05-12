import { useEffect, useState } from 'react'
import { createCheckoutSession, getStripeEnabled } from '@/lib/stripe'

export function BuyButton({
  productId,
  className = '',
}: {
  productId: number
  className?: string
}) {
  const [loading, setLoading] = useState(false)
  const [stripeEnabled, setStripeEnabled] = useState<boolean | null>(null)

  useEffect(() => {
    getStripeEnabled().then(setStripeEnabled)
  }, [])

  const handleClick = async () => {
    setLoading(true)
    try {
      const url = await createCheckoutSession({ data: productId })
      if (url) window.location.href = url
    } catch (error) {
      console.error('Checkout error:', error)
      setLoading(false)
    }
  }

  if (stripeEnabled === false) {
    return (
      <button
        disabled
        className={`px-6 py-3 border border-[var(--c-border)] text-[11px] tracking-[0.2em] uppercase text-[var(--c-muted)] cursor-not-allowed ${className}`}
      >
        Unavailable
      </button>
    )
  }

  return (
    <button
      onClick={handleClick}
      disabled={loading || stripeEnabled === null}
      className={`px-8 py-3.5 bg-[var(--c-accent)] text-[var(--c-black)] text-[11px] tracking-[0.25em] uppercase font-semibold hover:bg-[var(--c-accent-light)] disabled:opacity-50 disabled:cursor-wait transition-colors duration-200 ${className}`}
    >
      {loading ? 'Processing...' : 'Buy Now'}
    </button>
  )
}
