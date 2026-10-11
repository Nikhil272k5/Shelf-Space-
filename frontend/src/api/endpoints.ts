import { apiClient } from './client'
import {
  AuthTokens,
  User,
  Address,
  AddressRequest,
  Cart,
  QuoteRequest,
  QuoteResponse,
  CouponValidation,
  Order,
  PageMeta,
  InitiatePaymentRequest,
  PaymentResponse,
  ShippingEstimate,
  ShipmentResponse,
  BookSummary,
  Wishlist,
} from '@/types'

export const authApi = {
  login: async (credentials: { email: string; password: string }): Promise<AuthTokens> => {
    const res = await apiClient.post<AuthTokens>('/auth/login', credentials)
    return res.data
  },

  register: async (data: { firstName: string; lastName: string; email: string; password: string }): Promise<AuthTokens> => {
    const res = await apiClient.post<AuthTokens>('/auth/register', data)
    return res.data
  },

  getProfile: async (): Promise<User> => {
    const res = await apiClient.get<User>('/auth/me')
    return res.data
  },

  logout: async (refreshToken?: string): Promise<void> => {
    await apiClient.post('/auth/logout', { refreshToken })
  },
}

export const cartApi = {
  getCart: async (): Promise<Cart> => {
    const res = await apiClient.get<Cart>('/cart')
    return res.data
  },

  addItem: async (bookId: number, quantity: number): Promise<Cart> => {
    const res = await apiClient.post<Cart>('/cart/items', { bookId, quantity })
    return res.data
  },

  updateItem: async (itemId: number, quantity: number): Promise<Cart> => {
    const res = await apiClient.patch<Cart>(`/cart/items/${itemId}`, { quantity })
    return res.data
  },

  removeItem: async (itemId: number): Promise<Cart> => {
    const res = await apiClient.delete<Cart>(`/cart/items/${itemId}`)
    return res.data
  },

  mergeCart: async (sessionKey: string): Promise<Cart> => {
    const res = await apiClient.post<Cart>('/cart/merge', { sessionKey })
    return res.data
  },
}

export const addressApi = {
  getAddresses: async (): Promise<Address[]> => {
    const res = await apiClient.get<Address[]>('/addresses')
    return res.data
  },

  createAddress: async (data: AddressRequest): Promise<Address> => {
    const res = await apiClient.post<Address>('/addresses', data)
    return res.data
  },

  updateAddress: async (id: number, data: AddressRequest): Promise<Address> => {
    const res = await apiClient.put<Address>(`/addresses/${id}`, data)
    return res.data
  },

  deleteAddress: async (id: number): Promise<void> => {
    await apiClient.delete(`/addresses/${id}`)
  },
}

export const pricingApi = {
  getQuote: async (req: QuoteRequest): Promise<QuoteResponse> => {
    const res = await apiClient.post<QuoteResponse>('/checkout/quote', req)
    return res.data
  },

  validateCoupon: async (code: string, orderSubtotal: number): Promise<CouponValidation> => {
    const res = await apiClient.post<CouponValidation>('/coupons/validate', { code, orderSubtotal })
    return res.data
  },
}

export const orderApi = {
  placeOrder: async (data: { addressId: number; pin: string; couponCode?: string; giftPointsUsed?: number }, idempotencyKey?: string): Promise<Order> => {
    const key = idempotencyKey || (typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : 'ord-' + Date.now() + '-' + Math.random().toString(36).substring(2, 9))
    const res = await apiClient.post<Order>('/orders', data, {
      headers: { 'Idempotency-Key': key }
    })
    return res.data
  },

  getOrder: async (orderNumber: string): Promise<Order> => {
    const res = await apiClient.get<Order>(`/orders/${orderNumber}`)
    return res.data
  },

  getMyOrders: async (page = 0, size = 10): Promise<PageMeta<Order>> => {
    const res = await apiClient.get<PageMeta<Order>>('/orders', { params: { page, size } })
    return res.data
  },

  cancelOrder: async (orderNumber: string): Promise<Order> => {
    const res = await apiClient.post<Order>(`/orders/${orderNumber}/cancel`)
    return res.data
  },
}

export const paymentApi = {
  initiatePayment: async (data: InitiatePaymentRequest, idempotencyKey?: string): Promise<PaymentResponse> => {
    const key = idempotencyKey || (typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : 'pay-' + Date.now() + '-' + Math.random().toString(36).substring(2, 9))
    const res = await apiClient.post<PaymentResponse>('/payments/initiate', data, {
      headers: { 'Idempotency-Key': key }
    })
    return res.data
  },
}

export const shippingApi = {
  getEstimate: async (pin: string): Promise<ShippingEstimate> => {
    const res = await apiClient.get<ShippingEstimate>('/shipping/estimate', { params: { pin } })
    return res.data
  },

  getTracking: async (orderNumber: string): Promise<ShipmentResponse> => {
    const res = await apiClient.get<ShipmentResponse>(`/shipping/tracking/${orderNumber}`)
    return res.data
  },
}

export const recommendationApi = {
  getPersonalised: async (limit = 6): Promise<BookSummary[]> => {
    const res = await apiClient.get<BookSummary[]>('/recommendations/personalised', { params: { limit } })
    return res.data
  },

  getBestsellers: async (limit = 6): Promise<BookSummary[]> => {
    const res = await apiClient.get<BookSummary[]>('/recommendations/bestsellers', { params: { limit } })
    return res.data
  },

  getNewLaunches: async (limit = 6): Promise<BookSummary[]> => {
    const res = await apiClient.get<BookSummary[]>('/recommendations/new-launches', { params: { limit } })
    return res.data
  },
}

export const wishlistApi = {
  getWishlist: async (): Promise<Wishlist> => {
    const res = await apiClient.get<Wishlist>('/wishlist')
    return res.data
  },

  addToWishlist: async (bookId: number): Promise<Wishlist> => {
    const res = await apiClient.post<Wishlist>('/wishlist/items', { bookId })
    return res.data
  },

  removeFromWishlist: async (bookId: number): Promise<Wishlist> => {
    const res = await apiClient.delete<Wishlist>(`/wishlist/items/${bookId}`)
    return res.data
  },
}
