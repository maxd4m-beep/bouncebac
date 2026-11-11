'use client'

import { createContext, useContext, useMemo, useState } from 'react'
import { PRODUCTS } from '@/lib/products'

export type CartItem = { productId: string; productName: string; color: string; quantity: number }

type CartContextValue = {
  cart: CartItem[]
  cartCount: number
  cartTotal: number
  addItem: (productId: string, productName: string, color: string, quantity: number) => void
  removeItem: (productId: string, color: string) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([])
  const value = useMemo(() => ({
    cart,
    cartCount: cart.reduce((total, item) => total + item.quantity, 0),
    cartTotal: cart.reduce((total, item) => {
      const product = PRODUCTS.find(({ id }) => id === item.productId)
      return total + item.quantity * (product?.priceInCents ?? 0) / 100
    }, 0),
    addItem: (productId: string, productName: string, color: string, quantity: number) => setCart((items) => {
      const existing = items.find((item) => item.productId === productId && item.color === color)
      if (existing) return items.map((item) => item.productId === productId && item.color === color ? { ...item, quantity: Math.min(10, item.quantity + quantity) } : item)
      return [...items, { productId, productName, color, quantity }]
    }),
    removeItem: (productId: string, color: string) => setCart((items) => items.filter((item) => !(item.productId === productId && item.color === color))),
    clearCart: () => setCart([]),
  }), [cart])
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within CartProvider')
  return context
}
