export type UserRole = 'GUEST' | 'CUSTOMER' | 'ADMIN'

export interface User {
  id: number
  email: string
  firstName: string
  lastName: string
  phone?: string
  role: UserRole
  giftPoints: number
}

export interface AuthTokens {
  accessToken: string
  refreshToken: string
  expiresIn: number
}

export interface CategorySummary {
  id: number
  name: string
  slug: string
  children?: CategorySummary[]
}

export interface AuthorSummary {
  id: number
  name: string
  slug: string
  photoUrl?: string
}

export interface AuthorDetail extends AuthorSummary {
  bio?: string
  city?: string
  followed?: boolean
}

export interface PublisherSummary {
  id: number
  name: string
}

export type BookFormat = 'PAPERBACK' | 'HARDCOVER' | 'EBOOK'

export interface BookSummary {
  id: number
  title: string
  slug: string
  author: AuthorSummary
  description: string
  format: BookFormat
  language: string
  categories: CategorySummary[]
  price: number
  mrp: number
  coverImageUrl: string
  accentColour?: string
  averageRating: number
  copiesSold: number
  stockQuantity: number
  deliveryDate?: string
}

export interface BookDetail extends BookSummary {
  publisher?: PublisherSummary
  longDescription?: string
  pullQuote?: string
  isbn?: string
  publishedDate?: string
  isWishlisted?: boolean
}

export interface PageMeta<T> {
  content: T[]
  page: number
  size: number
  totalElements: number
  totalPages: number
  last?: boolean
  first?: boolean
  number?: number
  numberOfElements?: number
  empty?: boolean
}

export interface CartItem {
  id: number
  book: BookSummary
  quantity: number
  unitPriceSnapshot: number
  lineTotal: number
}

export interface Cart {
  id: number
  sessionKey: string
  items: CartItem[]
  itemCount: number
}

export interface Address {
  id: number
  line1: string
  line2?: string
  city: string
  state: string
  pin: string
  country: string
  label?: string
  isDefault: boolean
}

export interface AddressRequest {
  line1: string
  line2?: string
  city: string
  state: string
  pin: string
  country: string
  label?: string
  isDefault?: boolean
}

export interface QuoteRequest {
  pin: string
  couponCode?: string
  giftPointsUsed?: number
}

export interface QuoteResponse {
  subtotal: number
  couponCode?: string
  discount: number
  giftDiscount: number
  taxableAmount: number
  tax: number
  deliveryCharge: number
  totalAmount: number
  giftPointsUsed: number
}

export interface CouponValidation {
  valid: boolean
  discount: number
  message: string
}

export type OrderStatus = 'CREATED' | 'PAID' | 'CONFIRMED' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED' | 'RETURNED'

export interface OrderItem {
  id: number
  book: BookSummary
  titleSnapshot: string
  quantity: number
  unitPrice: number
  lineTotal: number
  expectedDeliveryDate?: string
}

export interface Order {
  id: number
  orderNumber: string
  status: OrderStatus
  items: OrderItem[]
  subtotal: number
  couponCode?: string
  discount: number
  giftPointsRedeemed: number
  tax: number
  deliveryCharge: number
  totalAmount: number
  shippingAddress: Address
  placedAt: string
  cancellableUntil?: string
}

export type PaymentMethod = 'CREDIT_CARD' | 'DEBIT_CARD' | 'UPI' | 'WALLET'

export interface InitiatePaymentRequest {
  orderNumber: string
  method: PaymentMethod
  cardLast4?: string
  maskedCardNumber?: string
  nameOnCard?: string
  expiry?: string
  vpa?: string
}

export interface PaymentResponse {
  reference: string
  status: 'INITIATED' | 'SUCCESS' | 'FAILED' | 'REFUNDED'
  method: string
  amount: number
  maskedReference?: string
}

export interface ShippingEstimate {
  pin: string
  etaDays: number
  baseRate: number
  freeAboveAmount: number
  deliveryDate: string
}

export interface ShipmentResponse {
  orderNumber: string
  courierName: string
  trackingNumber: string
  status: string
  shippedAt?: string
  expectedDeliveryDate?: string
  deliveredAt?: string
}

export interface Review {
  id: number
  reviewerName: string
  rating: number
  body: string
  createdAt: string
}

export interface ReviewRequest {
  rating: number
  body: string
}

export interface Wishlist {
  items: BookSummary[]
}
