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

export const PRODUCTS: Product[] = [
  {
    id: 'bouncebackfitt-tumbler-cup',
    name: 'BounceBackFiTT LLC Tumbler Cup',
    description: 'Insulated handled tumbler cup with the BounceBackFiTT LLC logo. Choose your color on the shop page.',
    priceInCents: 2500,
    images: TUMBLER_COLORS.map(({ image }) => image),
  },
]
