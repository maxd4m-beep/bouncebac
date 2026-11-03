'use client'

import { createContext, useContext, useMemo, useState } from 'react'

type CartItem = { color: string; quantity: number }

type CartContextValue = {
  cart: CartItem[]
  cartCount: number
  cartTotal: number
  addItem: (color: string, quantity: number) => void
  removeItem: (color: string) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([])
  const value = useMemo(() => ({
    cart,
    cartCount: cart.reduce((total, item) => total + item.quantity, 0),
    cartTotal: cart.reduce((total, item) => total + item.quantity, 0) * 25,
    addItem: (color: string, quantity: number) => setCart((items) => {
      const existing = items.find((item) => item.color === color)
      if (existing) return items.map((item) => item.color === color ? { ...item, quantity: Math.min(10, item.quantity + quantity) } : item)
      return [...items, { color, quantity }]
    }),
    removeItem: (color: string) => setCart((items) => items.filter((item) => item.color !== color)),
    clearCart: () => setCart([]),
  }), [cart])
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within CartProvider')
  return context
}
