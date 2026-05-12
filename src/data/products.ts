export interface ProductSize {
  label: string
  available: boolean
}

export interface ColorSwatch {
  name: string
  hex: string
}

export interface Product {
  id: number
  name: string
  category: 'full tracksuit' | 'hoodie' | 'track pants'
  image: string
  images: string[]
  description: string
  shortDescription: string
  price: number
  colors: string[]
  colorSwatches: ColorSwatch[]
  sizes: ProductSize[]
  limited?: boolean
  tag?: string
  fabric?: string
}

const products: Array<Product> = [
  {
    id: 1,
    name: 'Phantom Tracksuit',
    category: 'full tracksuit',
    image:
      'https://images.unsplash.com/photo-1556821840-3a63f15732ce?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f15732ce?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=800&q=80',
    ],
    description:
      'The Phantom Tracksuit is engineered for those who move with intention. Cut from 320gsm French terry cotton blend with minimal seaming and a structured silhouette that holds its shape through every wear. Features a half-zip upper, tapered leg with ribbed ankle cuffs, and deep side pockets.',
    shortDescription: 'French terry cotton blend. Structured fit. Minimal seaming.',
    price: 289,
    colors: ['Obsidian'],
    colorSwatches: [{ name: 'Obsidian', hex: '#1a1a1a' }],
    sizes: [
      { label: 'XS', available: true },
      { label: 'S', available: true },
      { label: 'M', available: true },
      { label: 'L', available: true },
      { label: 'XL', available: true },
    ],
    limited: true,
    tag: 'NEW DROP',
    fabric: '80% Cotton, 20% Polyester — 320gsm French terry',
  },
  {
    id: 2,
    name: 'Slate Pullover Hoodie',
    category: 'hoodie',
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1556821840-3a63f15732ce?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80',
    ],
    description:
      'Oversized silhouette with a dropped shoulder construction. The Slate Hoodie uses 400gsm heavyweight fleece for maximum warmth without compromising movement. Double-lined hood, kangaroo pocket with internal zip, ribbed cuffs and hem.',
    shortDescription: 'Heavyweight fleece. Oversized fit. Dropped shoulder.',
    price: 149,
    colors: ['Slate', 'Bone', 'Ash'],
    colorSwatches: [
      { name: 'Slate', hex: '#4a5568' },
      { name: 'Bone', hex: '#e8e0d0' },
      { name: 'Ash', hex: '#9ca3af' },
    ],
    sizes: [
      { label: 'XS', available: true },
      { label: 'S', available: true },
      { label: 'M', available: true },
      { label: 'L', available: true },
      { label: 'XL', available: true },
    ],
    fabric: '100% Cotton — 400gsm heavyweight fleece',
  },
  {
    id: 3,
    name: 'Ghost Matching Set',
    category: 'full tracksuit',
    image:
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80',
    ],
    description:
      'Two-piece matching set in off-white — our most versatile colourway. The Ghost Set includes a pullover crewneck with dropped shoulders and wide-leg sweatpants with an elasticated waist. Both pieces cut from the same 340gsm loopback terry for a unified, effortless look.',
    shortDescription: 'Loopback terry. Wide-leg pants. Two-piece set.',
    price: 249,
    colors: ['Ghost', 'Ink'],
    colorSwatches: [
      { name: 'Ghost', hex: '#f0ece4' },
      { name: 'Ink', hex: '#2d2d2d' },
    ],
    sizes: [
      { label: 'XS', available: true },
      { label: 'S', available: true },
      { label: 'M', available: false },
      { label: 'L', available: true },
      { label: 'XL', available: true },
    ],
    limited: true,
    tag: 'LIMITED',
    fabric: '95% Cotton, 5% Elastane — 340gsm loopback terry',
  },
  {
    id: 4,
    name: 'Carbon Two-Piece',
    category: 'full tracksuit',
    image:
      'https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80',
    ],
    description:
      'Precision-cut from graphite-dyed cotton with a matte finish. The Carbon Two-Piece features utility pockets at the thigh, zip-off cuffs on both pieces, and micro-piping along the seams for a technical aesthetic. One of our most detail-intensive releases.',
    shortDescription: 'Graphite-dyed cotton. Utility pockets. Micro-piping.',
    price: 279,
    colors: ['Carbon'],
    colorSwatches: [{ name: 'Carbon', hex: '#2a2a2a' }],
    sizes: [
      { label: 'XS', available: true },
      { label: 'S', available: false },
      { label: 'M', available: true },
      { label: 'L', available: true },
      { label: 'XL', available: false },
    ],
    fabric: '100% Combed Cotton — 300gsm',
  },
  {
    id: 5,
    name: 'Void Zip Hoodie',
    category: 'hoodie',
    image:
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1556821840-3a63f15732ce?auto=format&fit=crop&w=800&q=80',
    ],
    description:
      'Full-zip construction with a stand collar for wind protection. The Void Zip Hoodie is lined with a micro-sherpa interior that traps warmth without bulk. YKK zipper hardware, ribbed inner collar, and dual zip pockets.',
    shortDescription: 'Full-zip. Micro-sherpa interior. Wind-resistant.',
    price: 169,
    colors: ['Void', 'Forest'],
    colorSwatches: [
      { name: 'Void', hex: '#1e1e2e' },
      { name: 'Forest', hex: '#2d4a3e' },
    ],
    sizes: [
      { label: 'XS', available: true },
      { label: 'S', available: true },
      { label: 'M', available: true },
      { label: 'L', available: false },
      { label: 'XL', available: true },
    ],
    fabric: '85% Cotton, 15% Polyester — 380gsm brushed fleece',
  },
  {
    id: 6,
    name: 'Dusk Lounge Set',
    category: 'full tracksuit',
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80',
    ],
    description:
      'Warm stone-coloured matching set built for the intersection of comfort and street presence. Ultra-soft loopback interior with a relaxed-tapered fit on both pieces. The Dusk Set comes with a cropped crewneck and wide-leg pants, both preshrunk and enzyme-washed.',
    shortDescription: 'Stone colourway. Ultra-soft loopback. Relaxed-tapered.',
    price: 239,
    colors: ['Dusk', 'Pebble'],
    colorSwatches: [
      { name: 'Dusk', hex: '#c4b5a0' },
      { name: 'Pebble', hex: '#8b7d6b' },
    ],
    sizes: [
      { label: 'XS', available: false },
      { label: 'S', available: true },
      { label: 'M', available: true },
      { label: 'L', available: true },
      { label: 'XL', available: true },
    ],
    fabric: '90% Cotton, 10% Elastane — 320gsm loopback',
  },
  {
    id: 7,
    name: 'Eclipse Tracksuit',
    category: 'full tracksuit',
    image:
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1556821840-3a63f15732ce?auto=format&fit=crop&w=800&q=80',
    ],
    description:
      'Deep forest green tracksuit with tonal embroidery and a matte enzyme wash. The Eclipse is our most refined silhouette — tapered through the leg, structured at the waist, with a half-zip upper and ribbed ankle cuffs. A collector piece.',
    shortDescription: 'Forest green. Tonal embroidery. Tapered silhouette.',
    price: 269,
    colors: ['Eclipse'],
    colorSwatches: [{ name: 'Eclipse', hex: '#1e3a2f' }],
    sizes: [
      { label: 'XS', available: true },
      { label: 'S', available: true },
      { label: 'M', available: false },
      { label: 'L', available: false },
      { label: 'XL', available: true },
    ],
    limited: true,
    tag: 'SELLING FAST',
    fabric: '100% Cotton — 340gsm enzyme-washed fleece',
  },
  {
    id: 8,
    name: 'Drift Heavyweight Hoodie',
    category: 'hoodie',
    image:
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80',
    ],
    description:
      'The staple heavyweight hoodie. Sand-washed to perfection with a lived-in softness from the first wear. The Drift features a spacious kangaroo pocket, double-stitched hems throughout, and a relaxed, genderless fit that works across silhouettes.',
    shortDescription: 'Sand-washed. Heavyweight. Double-stitched hems.',
    price: 159,
    colors: ['Sand', 'Chalk'],
    colorSwatches: [
      { name: 'Sand', hex: '#c8b89a' },
      { name: 'Chalk', hex: '#e8e4dc' },
    ],
    sizes: [
      { label: 'XS', available: true },
      { label: 'S', available: true },
      { label: 'M', available: true },
      { label: 'L', available: true },
      { label: 'XL', available: true },
    ],
    fabric: '100% Cotton — 420gsm heavyweight fleece',
  },
]

export default products
