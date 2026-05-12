import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'
import { CartProvider } from '@/store/cart'
import { Nav } from '@/components/Nav'
import { CartDrawer } from '@/components/CartDrawer'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'MAKEA — Urban Luxury Streetwear' },
      {
        name: 'description',
        content:
          'Premium streetwear for those who move with intention. Tracksuits, hoodies, and matching sets.',
      },
    ],
    links: [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="grain-overlay">
        <CartProvider>
          <Nav />
          <CartDrawer />
          {children}
        </CartProvider>
        <Scripts />
      </body>
    </html>
  )
}
