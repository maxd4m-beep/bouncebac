'use client'

import { createContext, useContext, useMemo, useState } from 'react'
import { PRODUCTS } from '@/lib/products'

export type CartVariantSelection = { productId: string; color: string; label: string }
export type CartItem = { productId: string; productName: string; color: string; quantity: number; variantSelections?: CartVariantSelection[] }

type CartContextValue = {
  cart: CartItem[]
  cartCount: number
  cartTotal: number
  addItem: (productId: string, productName: string, color: string, quantity: number, variantSelections?: CartVariantSelection[]) => void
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
    addItem: (productId: string, productName: string, color: string, quantity: number, variantSelections?: CartVariantSelection[]) => setCart((items) => {
      const selectionKey = JSON.stringify(variantSelections ?? [])
      const existing = items.find((item) => item.productId === productId && item.color === color && JSON.stringify(item.variantSelections ?? []) === selectionKey)
      if (existing) return items.map((item) => item.productId === productId && item.color === color && JSON.stringify(item.variantSelections ?? []) === selectionKey ? { ...item, quantity: Math.min(10, item.quantity + quantity) } : item)
      return [...items, { productId, productName, color, quantity, variantSelections }]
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
