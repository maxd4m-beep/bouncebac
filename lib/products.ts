export interface Product {
  id: string
  name: string
  description: string
  priceInCents: number
  images?: string[]
}

export const TUMBLER_COLORS = [
  { name: 'Orange', image: '/images/tumbler-orange.png' },
  { name: 'White', image: '/images/tumbler-white.png' },
  { name: 'Black', image: '/images/tumbler-black.png' },
  { name: 'Green', image: '/images/tumbler-green.png' },
  { name: 'Red', image: '/images/tumbler-red.png' },
  { name: 'Blue', image: '/images/tumbler-blue.png' },
  { name: 'Pink', image: '/images/tumbler-pink.png' },
  { name: 'Purple', image: '/images/tumbler-purple.png' },
  { name: 'Navy', image: '/images/tumbler-navy.png' },
  { name: 'Teal', image: '/images/tumbler-teal.png' },
  { name: 'Gray', image: '/images/tumbler-gray.png' },
]

export const HAT_COLORS = [
  { name: 'Black & Cream', image: '/images/hat-black-cream.png' },
  { name: 'Cream & Black', image: '/images/hat-cream-black.png' },
  { name: 'Black & Red', image: '/images/hat-black-red.png' },
  { name: 'Slate Blue', image: '/images/hat-slate.png' },
  { name: 'Charcoal', image: '/images/hat-charcoal.png' },
  { name: 'Camo', image: '/images/hat-camo.png' },
  { name: 'Pink', image: '/images/hat-pink.png' },
  { name: 'Red', image: '/images/hat-red.png' },
  { name: 'White & Red', image: '/images/hat-white-red.png' },
]

export const DRAWSTRING_BAG_COLORS = [
  { name: 'Lavender', image: '/images/drawstring-lavender.png' },
  { name: 'Cream', image: '/images/drawstring-cream.png' },
  { name: 'Charcoal', image: '/images/drawstring-gray.png' },
]

export const HOODIE_COLORS = [
  { name: 'Pink', front: '/images/hoodie-pink-front.png', back: '/images/hoodie-pink-back.png' },
  { name: 'Red', front: '/images/hoodie-red-front.png', back: '/images/hoodie-red-back.png' },
  { name: 'Black', front: '/images/hoodie-black-front.png', back: '/images/hoodie-black-back.png' },
]

export const ADULT_SHIRT_COLORS = [
  { name: 'Black', front: '/images/adult-shirt-black-front.png', back: '/images/adult-shirt-black-back.png' },
  { name: 'Pink', front: '/images/adult-shirt-pink-front.png', back: '/images/adult-shirt-pink-back.png' },
  { name: 'White', front: '/images/adult-shirt-white-front.png', back: '/images/adult-shirt-white-back.png' },
  { name: 'Red', front: '/images/adult-shirt-red-front.png', back: '/images/adult-shirt-red-back.png' },
]

export const KIDS_SHIRT_COLORS = [
  { name: 'Red', front: '/images/kids-shirt-red-front.png', back: '/images/kids-shirt-red-back.png' },
  { name: 'Pink', front: '/images/kids-shirt-pink-front.png', back: '/images/kids-shirt-pink-back.png' },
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
    priceInCents: 2500,
    images: HAT_COLORS.map(({ image }) => image),
  },
  {
    id: 'bouncebackfitt-kids-shirt',
    name: 'BounceBackFiTT LLC Kids Shirt',
    description: 'Soft kids’ T-shirt with BounceBackFiTT LLC front and back graphics.',
    priceInCents: 2000,
    images: KIDS_SHIRT_COLORS.flatMap(({ front, back }) => [front, back]),
  },
  {
    id: 'bouncebackfitt-adult-shirt',
    name: 'BounceBackFiTT LLC Adult Shirt',
    description: 'Adult T-shirt with BounceBackFiTT LLC front and back graphics.',
    priceInCents: 2500,
    images: ADULT_SHIRT_COLORS.flatMap(({ front, back }) => [front, back]),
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
    priceInCents: 1500,
    images: DRAWSTRING_BAG_COLORS.map(({ image }) => image),
  },
]
