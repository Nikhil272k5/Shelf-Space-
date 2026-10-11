import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { Cart } from '@/types'
import { cartApi } from '@/api'
import { useAuth } from './AuthContext'

interface CartContextType {
  cart: Cart | null
  itemCount: number
  isLoading: boolean
  addItem: (bookId: number, quantity?: number) => Promise<void>
  updateItem: (itemId: number, quantity: number) => Promise<void>
  removeItem: (itemId: number) => Promise<void>
  refreshCart: () => Promise<void>
  clearCart: () => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<Cart | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const { isAuthenticated } = useAuth()

  const ensureSessionKey = (): string => {
    let key = localStorage.getItem('bw_session_key')
    if (!key) {
      key = 'sess_' + Math.random().toString(36).substring(2, 15) + Date.now().toString(36)
      localStorage.setItem('bw_session_key', key)
    }
    return key
  }

  const fetchCart = useCallback(async () => {
    ensureSessionKey()
    try {
      setIsLoading(true)
      const data = await cartApi.getCart()
      setCart(data)
    } catch {
      // silently fail or initialize empty
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchCart()
  }, [fetchCart])

  useEffect(() => {
    if (isAuthenticated) {
      const sessionKey = localStorage.getItem('bw_session_key')
      if (sessionKey) {
        cartApi
          .mergeCart(sessionKey)
          .then(updated => {
            setCart(updated)
            localStorage.removeItem('bw_session_key')
          })
          .catch(() => {
            fetchCart()
          })
      } else {
        fetchCart()
      }
    }
  }, [isAuthenticated, fetchCart])

  const addItem = async (bookId: number, quantity = 1) => {
    ensureSessionKey()
    const updated = await cartApi.addItem(bookId, quantity)
    setCart(updated)
  }

  const updateItem = async (itemId: number, quantity: number) => {
    if (quantity <= 0) {
      return removeItem(itemId)
    }
    const updated = await cartApi.updateItem(itemId, quantity)
    setCart(updated)
  }

  const removeItem = async (itemId: number) => {
    const updated = await cartApi.removeItem(itemId)
    setCart(updated)
  }

  const clearCart = () => {
    setCart(null)
  }

  const itemCount = cart?.items?.reduce((sum, item) => sum + item.quantity, 0) || 0

  return (
    <CartContext.Provider
      value={{
        cart,
        itemCount,
        isLoading,
        addItem,
        updateItem,
        removeItem,
        refreshCart: fetchCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = (): CartContextType => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
