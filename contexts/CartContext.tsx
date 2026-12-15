'use client'

import { createContext, useContext, useReducer, useState, ReactNode } from 'react'
import { trackEvent } from '@/lib/tracking'

export type CartItem = {
  slug: string
  name: string
  price: number
  image: string
  size: string
  quantity: number
  shopifyVariantId?: string
  subscription?: boolean
}

type CartState = {
  items: CartItem[]
  isOpen: boolean
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: Omit<CartItem, 'quantity'> }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'UPDATE_QTY'; payload: { slug: string; qty: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'RESTORE'; payload: CartItem[] }
  | { type: 'OPEN' }
  | { type: 'CLOSE' }
  | { type: 'TOGGLE' }

const initialState: CartState = { items: [], isOpen: false }

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      void trackEvent({
        event_name: 'cart_item_added',
        properties: {
          product_slug: action.payload.slug,
          product_name: action.payload.name,
          price: action.payload.price,
          size: action.payload.size,
          subscription: Boolean(action.payload.subscription),
        },
      })
      const existing = state.items.find((i) => i.slug === action.payload.slug)
      if (existing) {
        return {
          ...state,
          isOpen: true,
          items: state.items.map((i) =>
            i.slug === action.payload.slug ? { ...i, quantity: i.quantity + 1 } : i,
          ),
        }
      }
      return {
        ...state,
        isOpen: true,
        items: [...state.items, { ...action.payload, quantity: 1 }],
      }
    }
    case 'REMOVE_ITEM': {
      const removed = state.items.find((i) => i.slug === action.payload)
      if (removed) {
        void trackEvent({
          event_name: 'cart_item_removed',
          properties: {
            product_slug: removed.slug,
            product_name: removed.name,
            price: removed.price,
            quantity: removed.quantity,
          },
        })
      }
      return { ...state, items: state.items.filter((i) => i.slug !== action.payload) }
    }
    case 'UPDATE_QTY': {
      const changed = state.items.find((i) => i.slug === action.payload.slug)
      if (changed) {
        void trackEvent({
          event_name: 'cart_quantity_updated',
          properties: {
            product_slug: changed.slug,
            product_name: changed.name,
            previous_quantity: changed.quantity,
            next_quantity: action.payload.qty,
          },
        })
      }
      if (action.payload.qty <= 0) {
        return { ...state, items: state.items.filter((i) => i.slug !== action.payload.slug) }
      }
      return {
        ...state,
        items: state.items.map((i) =>
          i.slug === action.payload.slug ? { ...i, quantity: action.payload.qty } : i,
        ),
      }
    }
    case 'CLEAR_CART':
      return { ...state, items: [], isOpen: false }
    case 'RESTORE':
      return { ...state, items: action.payload }
    case 'OPEN':
      return { ...state, isOpen: true }
    case 'CLOSE':
      return { ...state, isOpen: false }
    case 'TOGGLE':
      return { ...state, isOpen: !state.isOpen }
    default:
      return state
  }
}

type CartContextType = {
  state: CartState
  dispatch: React.Dispatch<CartAction>
  total: number
  itemCount: number
  initiateCheckout: () => Promise<void>
  isCheckingOut: boolean
}

const CartContext = createContext<CartContextType | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState)
  const [isCheckingOut, setIsCheckingOut] = useState(false)

  // The actual basket lives in WooCommerce. Never restore an unrelated historical
  // Shopify selection or write an empty basket when someone browses the guides.
  const total = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const itemCount = state.items.reduce((sum, item) => sum + item.quantity, 0)

  async function initiateCheckout() {
    setIsCheckingOut(true)
    window.location.assign('/shop')
  }

  return (
    <CartContext.Provider value={{ state, dispatch, total, itemCount, initiateCheckout, isCheckingOut }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
