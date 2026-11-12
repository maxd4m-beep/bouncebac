export interface Product {
  id: string
  name: string
  description: string
  priceInCents: number
  images?: string[]
}

export const COMBO_BUNDLES = [
  {
    id: 'combo-hat-shirt',
    name: 'Hat + Adult Shirt (Front & Back)',
    priceInCents: 4000,
    regularPriceInCents: 4500,
    includes: [
      { productId: 'bouncebackfitt-snapback-hat', label: 'Hat' },
      { productId: 'bouncebackfitt-adult-shirt', label: 'Adult shirt · front & back' },
    ],
  },
  {
    id: 'combo-hoodie-hat',
    name: 'Hoodie + Hat',
    priceInCents: 6000,
    regularPriceInCents: 6500,
    includes: [
      { productId: 'bouncebackfitt-hoodie', label: 'Hoodie' },
      { productId: 'bouncebackfitt-snapback-hat', label: 'Hat' },
    ],
  },
  {
    id: 'combo-tumbler-bag',
    name: 'Stainless Steel Tumbler + Drawstring Bag',
    priceInCents: 3000,
    regularPriceInCents: 3200,
    includes: [
      { productId: 'bouncebackfitt-tumbler-cup', label: 'Stainless steel tumbler' },
      { productId: 'bouncebackfitt-drawstring-backpack', label: 'Drawstring bag' },
    ],
  },
  {
    id: 'combo-everything',
    name: 'Full Gear Bundle',
    priceInCents: 8500,
    regularPriceInCents: 12200,
    includes: [
      { productId: 'bouncebackfitt-snapback-hat', label: 'Hat' },
      { productId: 'bouncebackfitt-hoodie', label: 'Hoodie' },
      { productId: 'bouncebackfitt-adult-shirt', label: 'Adult shirt · front & back' },
      { productId: 'bouncebackfitt-tumbler-cup', label: 'Stainless steel tumbler' },
      { productId: 'bouncebackfitt-drawstring-backpack', label: 'Drawstring bag' },
    ],
  },
] as const

export const TUMBLER_COLORS = [
  { name: 'Orange', image: '/images/tumbler-orange.webp' },
  { name: 'White', image: '/images/tumbler-white.webp' },
  { name: 'Black', image: '/images/tumbler-black.webp' },
  { name: 'Green', image: '/images/tumbler-green.webp' },
  { name: 'Red', image: '/images/tumbler-red.webp' },
  { name: 'Blue', image: '/images/tumbler-blue.webp' },
  { name: 'Pink', image: '/images/tumbler-pink.webp' },
  { name: 'Purple', image: '/images/tumbler-purple.webp' },
  { name: 'Navy', image: '/images/tumbler-navy.webp' },
  { name: 'Teal', image: '/images/tumbler-teal.webp' },
  { name: 'Gray', image: '/images/tumbler-gray.webp' },
]

export const HAT_COLORS = [
  { name: 'Black & Cream', image: '/images/hat-black-cream.webp' },
  { name: 'Cream & Black', image: '/images/hat-cream-black.webp' },
  { name: 'Black & Red', image: '/images/hat-black-red.webp' },
  { name: 'Slate Blue', image: '/images/hat-slate.webp' },
  { name: 'Charcoal', image: '/images/hat-charcoal.webp' },
  { name: 'Camo', image: '/images/hat-camo.webp' },
  { name: 'Pink', image: '/images/hat-pink.webp' },
  { name: 'Red', image: '/images/hat-red.webp' },
  { name: 'White & Red', image: '/images/hat-white-red.webp' },
]

export const DRAWSTRING_BAG_COLORS = [
  { name: 'Lavender', image: '/images/drawstring-lavender.webp' },
  { name: 'Cream', image: '/images/drawstring-cream.webp' },
  { name: 'Charcoal', image: '/images/drawstring-gray.webp' },
]

export const HOODIE_COLORS = [
  { name: 'Pink', front: '/images/hoodie-pink-front.webp', back: '/images/hoodie-pink-back.webp' },
  { name: 'Red', front: '/images/hoodie-red-front.webp', back: '/images/hoodie-red-back.webp' },
  { name: 'Black', front: '/images/hoodie-black-front.webp', back: '/images/hoodie-black-back.webp' },
]

export const ADULT_SHIRT_COLORS = [
  { name: 'Black', front: '/images/adult-shirt-black-front.webp', back: '/images/adult-shirt-black-back.webp' },
  { name: 'Pink', front: '/images/adult-shirt-pink-front.webp', back: '/images/adult-shirt-pink-back.webp' },
  { name: 'White', front: '/images/adult-shirt-white-front.webp', back: '/images/adult-shirt-white-back.webp' },
  { name: 'Red', front: '/images/adult-shirt-red-front.webp', back: '/images/adult-shirt-red-back.webp' },
]

export const KIDS_SHIRT_COLORS = [
  { name: 'Red', front: '/images/kids-shirt-red-front.webp', back: '/images/kids-shirt-red-back.webp' },
  { name: 'Pink', front: '/images/kids-shirt-pink-front.webp', back: '/images/kids-shirt-pink-back.webp' },
]

export const PRODUCTS: Product[] = [
  {
    id: 'bouncebackfitt-tumbler-cup',
    name: 'BounceBackFiTT LLC Tumbler Cup',
    description: 'Insulated handled tumbler cup with the BounceBackFiTT LLC logo. Choose your color on the shop page.',
    priceInCents: 2500,
    images: TUMBLER_COLORS.map(({ image }) => image),
  },
  {
    id: 'bouncebackfitt-snapback-hat',
    name: 'BounceBackFiTT LLC Snapback Hat',
    description: 'Structured snapback hat with an embroidered BounceBackFiTT LLC patch.',
    priceInCents: 2000,
    images: HAT_COLORS.map(({ image }) => image),
  },
  {
    id: 'bouncebackfitt-kids-shirt',
    name: 'BounceBackFiTT LLC Kids Shirt',
    description: 'Soft kids’ T-shirt with BounceBackFiTT LLC front and back graphics.',
    priceInCents: 1500,
    images: KIDS_SHIRT_COLORS.flatMap(({ front, back }) => [front, back]),
  },
  {
    id: 'bouncebackfitt-adult-shirt',
    name: 'BounceBackFiTT LLC Adult Shirt — Front & Back',
    description: 'Adult T-shirt with BounceBackFiTT LLC front and back graphics.',
    priceInCents: 2500,
    images: ADULT_SHIRT_COLORS.flatMap(({ front, back }) => [front, back]),
  },
  {
    id: 'bouncebackfitt-adult-shirt-front-only',
    name: 'BounceBackFiTT LLC Adult Shirt — Front Only',
    description: 'Adult T-shirt with the BounceBackFiTT LLC front design only.',
    priceInCents: 2000,
    images: ADULT_SHIRT_COLORS.map(({ front }) => front),
  },
  {
    id: 'bouncebackfitt-hoodie',
    name: 'BounceBackFiTT LLC Hoodie',
    description: 'Cozy hoodie with BounceBackFiTT LLC chest logo and sleeve/back graphics.',
    priceInCents: 4500,
    images: HOODIE_COLORS.flatMap(({ front, back }) => [front, back]),
  },
  {
    id: 'bouncebackfitt-drawstring-backpack',
    name: 'BounceBackFiTT LLC Drawstring Backpack',
    description: 'Lightweight drawstring backpack with BounceBackFiTT LLC logo.',
    priceInCents: 700,
    images: DRAWSTRING_BAG_COLORS.map(({ image }) => image),
  },
  ...COMBO_BUNDLES.map((bundle) => ({
    id: bundle.id,
    name: `BounceBackFiTT LLC ${bundle.name}`,
    description: `Bundle includes ${bundle.includes.map((item) => item.label).join(', ')}.`,
    priceInCents: bundle.priceInCents,
  })),
]
