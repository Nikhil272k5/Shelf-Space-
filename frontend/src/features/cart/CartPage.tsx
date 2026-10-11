import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { addressApi, pricingApi, orderApi } from '@/api'
import { useCart } from '@/context/CartContext'
import { useAuth } from '@/context/AuthContext'
import { QuantityStepper } from '@/components/QuantityStepper'
import { QuoteResponse } from '@/types'

export default function CartPage() {
  const navigate = useNavigate()
  const { cart, updateItem, removeItem } = useCart()
  const { isAuthenticated, user } = useAuth()

  // Saved Addresses
  const { data: addresses = [] } = useQuery({
    queryKey: ['addresses'],
    queryFn: () => addressApi.getAddresses(),
    enabled: isAuthenticated,
  })

  // Selected address state
  const [useSavedAddress, setUseSavedAddress] = useState(false)
  const [selectedAddressId, setSelectedAddressId] = useState<number | null>(null)
  const [addressForm, setAddressForm] = useState({
    firstName: '',
    lastName: '',
    line1: '',
    line2: '',
    email: '',
    city: 'Bengaluru',
    pin: '560001',
    phone: '',
    state: 'Karnataka',
    country: 'India',
  })

  // Quote calculation state
  const [couponCode, setCouponCode] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState('')
  const [couponError, setCouponError] = useState('')
  const [giftPointsInput, setGiftPointsInput] = useState(0)
  const [quote, setQuote] = useState<QuoteResponse | null>(null)
  const [isSubmittingOrder, setIsSubmittingOrder] = useState(false)
  const [orderError, setOrderError] = useState('')

  // Pre-fill user details if logged in
  useEffect(() => {
    if (user) {
      setAddressForm(prev => ({
        ...prev,
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        email: user.email || '',
        phone: user.phone || '',
      }))
    }
  }, [user])

  // Pre-fill if saved address chosen
  useEffect(() => {
    if (useSavedAddress && addresses.length > 0) {
      const def = addresses.find(a => a.isDefault) || addresses[0]
      setSelectedAddressId(def.id)
      setAddressForm(prev => ({
        ...prev,
        line1: def.line1,
        line2: def.line2 || '',
        city: def.city,
        state: def.state,
        pin: def.pin,
        country: def.country,
      }))
    }
  }, [useSavedAddress, addresses])

  // Recalculate quote whenever items, pin, coupon, or gift points change
  useEffect(() => {
    if (!cart?.items || cart.items.length === 0) {
      setQuote(null)
      return
    }

    const subtotal = cart.items.reduce((sum, item) => sum + item.lineTotal, 0)
    const tax = Math.round(subtotal * 0.1236 * 100) / 100
    const fallbackQuote: QuoteResponse = {
      subtotal,
      discount: 0,
      giftPointsUsed: 0,
      giftDiscount: 0,
      taxableAmount: subtotal,
      tax,
      deliveryCharge: subtotal >= 500 ? 0 : 50,
      totalAmount: subtotal + tax + (subtotal >= 500 ? 0 : 50),
    }

    if (/^\d{6}$/.test(addressForm.pin)) {
      pricingApi
        .getQuote({
          pin: addressForm.pin,
          couponCode: appliedCoupon || undefined,
          giftPointsUsed: giftPointsInput,
        })
        .then(res => {
          setQuote(res)
        })
        .catch(() => {
          setQuote(fallbackQuote)
        })
    } else {
      setQuote(fallbackQuote)
    }
  }, [cart?.items, addressForm.pin, appliedCoupon, giftPointsInput])

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault()
    setCouponError('')
    if (!couponCode.trim()) return

    const subtotal = cart?.items.reduce((sum, item) => sum + item.lineTotal, 0) || 0
    try {
      const res = await pricingApi.validateCoupon(couponCode.trim(), subtotal)
      if (res.valid) {
        setAppliedCoupon(couponCode.trim())
      } else {
        setCouponError(res.message || 'Invalid coupon code')
      }
    } catch {
      setCouponError('Failed to validate coupon')
    }
  }

  const handleProceedToPayment = async () => {
    if (!isAuthenticated) {
      navigate('/login?redirect=/cart')
      return
    }

    setOrderError('')

    // Validate form
    if (!addressForm.line1 || !addressForm.city || !addressForm.state || !/^\d{6}$/.test(addressForm.pin)) {
      setOrderError('Please fill in a valid shipping address with a 6-digit pin code')
      return
    }

    setIsSubmittingOrder(true)
    try {
      let addressId = selectedAddressId

      // If not using saved or no saved address ID, create address
      if (!addressId || !useSavedAddress) {
        const created = await addressApi.createAddress({
          line1: addressForm.line1.trim(),
          line2: addressForm.line2 ? addressForm.line2.trim() : undefined,
          city: addressForm.city.trim(),
          state: addressForm.state.trim(),
          pin: addressForm.pin.trim(),
          country: addressForm.country || 'India',
          isDefault: true,
        })
        addressId = created.id
      }

      const order = await orderApi.placeOrder({
        addressId: addressId!,
        pin: addressForm.pin.trim(),
        couponCode: appliedCoupon || undefined,
        giftPointsUsed: giftPointsInput,
      })

      navigate(`/payment/${order.orderNumber}`)
    } catch (err: unknown) {
      const e = err as { response?: { data?: { detail?: string; message?: string } } }
      const msg = e.response?.data?.detail || e.response?.data?.message || (err instanceof Error ? err.message : 'Failed to place order. Please check address fields and retry.')
      setOrderError(msg)
    } finally {
      setIsSubmittingOrder(false)
    }
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="text-center py-20 bg-surface rounded-lg border border-border space-y-4">
        <svg
          className="w-16 h-16 text-text-muted mx-auto opacity-40"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
            d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
          />
        </svg>
        <h2 className="font-serif text-2xl font-bold text-text-primary">Your Cart is Empty</h2>
        <p className="text-xs text-text-muted max-w-sm mx-auto">
          Looks like you haven't added any reads to your cart yet. Explore our curated catalogue.
        </p>
        <Link
          to="/catalogue"
          className="inline-block px-5 py-2.5 rounded bg-accent hover:bg-accent-hover text-white text-xs font-semibold transition-colors"
        >
          Browse Catalogue
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <h1 className="font-serif text-2xl sm:text-3xl font-bold text-text-primary border-b border-border pb-3">
        Shopping Cart ({cart.items.length} {cart.items.length === 1 ? 'item' : 'items'})
      </h1>

      {orderError && (
        <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded text-xs">
          {orderError}
        </div>
      )}

      {/* Cart Items List */}
      <div className="space-y-3">
        {cart.items.map(item => (
          <div
            key={item.id}
            className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-lg bg-surface border border-border"
          >
            <div className="flex items-center space-x-4">
              <img
                src={item.book.coverImageUrl}
                alt={item.book.title}
                className="w-16 h-24 object-cover rounded shadow flex-shrink-0"
              />
              <div className="space-y-1">
                <Link
                  to={`/books/${item.book.slug}`}
                  className="text-sm font-semibold text-text-primary hover:text-accent transition-colors line-clamp-1"
                >
                  {item.book.title}
                </Link>
                <p className="text-xs text-text-muted">by {item.book.author.name}</p>
                <div className="flex items-center space-x-2 text-[11px] text-text-muted">
                  <span className="label-field">{item.book.format}</span>
                  <span>•</span>
                  <span>₹{item.unitPriceSnapshot.toFixed(2)} each</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto space-x-6">
              <QuantityStepper
                quantity={item.quantity}
                onChange={q => updateItem(item.id, q)}
              />
              <div className="text-right min-w-[80px]">
                <span className="text-sm font-bold text-text-primary">
                  ₹{item.lineTotal.toFixed(2)}
                </span>
              </div>
              <button
                onClick={() => removeItem(item.id)}
                className="text-text-muted hover:text-red-400 p-1 transition-colors"
                aria-label="Remove item"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Checkout Section: Address Form & Grand Total Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
        {/* Left Column: Address Form */}
        <div className="lg:col-span-7 bg-surface p-6 rounded-lg border border-border space-y-4">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <h2 className="font-serif text-lg font-bold text-text-primary">Delivery Address</h2>
            {isAuthenticated && addresses.length > 0 && (
              <label className="flex items-center space-x-2 text-xs text-text-muted cursor-pointer">
                <input
                  type="checkbox"
                  checked={useSavedAddress}
                  onChange={e => setUseSavedAddress(e.target.checked)}
                  className="rounded border-border text-accent focus:ring-accent"
                />
                <span>Use Saved Address</span>
              </label>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div>
              <label htmlFor="first-name" className="label-field block text-text-muted mb-1">First Name</label>
              <input
                id="first-name"
                type="text"
                disabled={useSavedAddress}
                value={addressForm.firstName}
                onChange={e => setAddressForm({ ...addressForm, firstName: e.target.value })}
                className="w-full bg-surface-raised border border-border rounded px-3 py-1.5 text-text-primary disabled:opacity-60 focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="last-name" className="label-field block text-text-muted mb-1">Last Name</label>
              <input
                id="last-name"
                type="text"
                disabled={useSavedAddress}
                value={addressForm.lastName}
                onChange={e => setAddressForm({ ...addressForm, lastName: e.target.value })}
                className="w-full bg-surface-raised border border-border rounded px-3 py-1.5 text-text-primary disabled:opacity-60 focus:border-accent focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="address-line1" className="label-field block text-text-muted mb-1">Address Line 1</label>
              <input
                id="address-line1"
                type="text"
                disabled={useSavedAddress}
                value={addressForm.line1}
                onChange={e => setAddressForm({ ...addressForm, line1: e.target.value })}
                className="w-full bg-surface-raised border border-border rounded px-3 py-1.5 text-text-primary disabled:opacity-60 focus:border-accent focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="address-line2" className="label-field block text-text-muted mb-1">Address Line 2 (Optional)</label>
              <input
                id="address-line2"
                type="text"
                disabled={useSavedAddress}
                value={addressForm.line2}
                onChange={e => setAddressForm({ ...addressForm, line2: e.target.value })}
                className="w-full bg-surface-raised border border-border rounded px-3 py-1.5 text-text-primary disabled:opacity-60 focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="city" className="label-field block text-text-muted mb-1">City</label>
              <input
                id="city"
                type="text"
                disabled={useSavedAddress}
                value={addressForm.city}
                onChange={e => setAddressForm({ ...addressForm, city: e.target.value })}
                className="w-full bg-surface-raised border border-border rounded px-3 py-1.5 text-text-primary disabled:opacity-60 focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="pin-code" className="label-field block text-text-muted mb-1">Pincode</label>
              <input
                id="pin-code"
                type="text"
                maxLength={6}
                disabled={useSavedAddress}
                value={addressForm.pin}
                onChange={e => setAddressForm({ ...addressForm, pin: e.target.value })}
                className="w-full bg-surface-raised border border-border rounded px-3 py-1.5 text-text-primary disabled:opacity-60 focus:border-accent focus:outline-none font-mono"
              />
            </div>

            <div>
              <label htmlFor="state" className="label-field block text-text-muted mb-1">State</label>
              <input
                id="state"
                type="text"
                disabled={useSavedAddress}
                value={addressForm.state}
                onChange={e => setAddressForm({ ...addressForm, state: e.target.value })}
                className="w-full bg-surface-raised border border-border rounded px-3 py-1.5 text-text-primary disabled:opacity-60 focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="country" className="label-field block text-text-muted mb-1">Country</label>
              <input
                id="country"
                type="text"
                disabled
                value="India"
                className="w-full bg-surface-raised border border-border rounded px-3 py-1.5 text-text-primary opacity-60"
              />
            </div>
          </div>
        </div>

        {/* Right Column: Grand Total Summary & Coupon */}
        <div className="lg:col-span-5 bg-surface p-6 rounded-lg border border-border space-y-5">
          <h2 className="font-serif text-lg font-bold text-text-primary border-b border-border pb-3">
            Order Summary
          </h2>

          {/* Coupon Input */}
          <div>
            <form onSubmit={handleApplyCoupon} className="flex gap-2">
              <input
                type="text"
                value={couponCode}
                onChange={e => setCouponCode(e.target.value.toUpperCase())}
                placeholder="PROMO CODE"
                className="flex-1 bg-surface-raised border border-border rounded px-3 py-1.5 text-xs text-text-primary uppercase focus:border-accent focus:outline-none font-mono"
              />
              <button
                type="submit"
                className="px-3 py-1.5 rounded bg-surface-raised border border-border hover:bg-surface text-text-primary text-xs font-semibold transition-colors"
              >
                Apply
              </button>
            </form>
            {appliedCoupon && (
              <p className="text-[11px] text-emerald-400 mt-1 flex items-center justify-between">
                <span>Coupon '{appliedCoupon}' applied!</span>
                <button onClick={() => setAppliedCoupon('')} className="underline text-text-muted hover:text-red-400">
                  Remove
                </button>
              </p>
            )}
            {couponError && <p className="text-[11px] text-red-400 mt-1">{couponError}</p>}
          </div>

          {/* Gift Points Control */}
          {user && user.giftPoints > 0 && (
            <div className="p-3 rounded bg-surface-raised border border-border space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-text-muted">Available Gift Points:</span>
                <span className="font-semibold text-accent">{user.giftPoints}</span>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={0}
                  max={Math.min(user.giftPoints, Math.floor((quote?.subtotal || 0) * 0.2))}
                  value={giftPointsInput}
                  onChange={e => setGiftPointsInput(Math.max(0, parseInt(e.target.value, 10) || 0))}
                  className="w-24 bg-surface border border-border rounded px-2 py-1 text-xs text-text-primary font-mono"
                />
                <span className="text-[10px] text-text-muted">(Max 20% of order)</span>
              </div>
            </div>
          )}

          {/* Price Rows */}
          {quote ? (
            <div className="space-y-2 text-xs border-t border-border pt-4">
              <div className="flex justify-between text-text-muted">
                <span>Price ({cart.items.length} items)</span>
                <span>₹{quote.subtotal.toFixed(2)}</span>
              </div>

              {quote.discount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Coupon Discount</span>
                  <span>-₹{quote.discount.toFixed(2)}</span>
                </div>
              )}

              {quote.giftDiscount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Gift Points Redeemed</span>
                  <span>-₹{quote.giftDiscount.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between text-text-muted">
                <span>Tax (12.36% GST)</span>
                <span>₹{quote.tax.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-text-muted">
                <span>Delivery Charges</span>
                <span>
                  {quote.deliveryCharge === 0 ? (
                    <span className="text-emerald-400 font-semibold">FREE</span>
                  ) : (
                    `₹${quote.deliveryCharge.toFixed(2)}`
                  )}
                </span>
              </div>

              <div className="flex justify-between text-base font-bold text-text-primary border-t border-border pt-3">
                <span>Grand Total</span>
                <span>₹{quote.totalAmount.toFixed(2)}</span>
              </div>
            </div>
          ) : (
            <div className="h-28 rounded bg-surface-raised animate-pulse" />
          )}

          {/* Checkout CTA */}
          <button
            onClick={handleProceedToPayment}
            disabled={isSubmittingOrder}
            className="w-full py-3 rounded bg-accent hover:bg-accent-hover text-white text-xs font-semibold flex items-center justify-center space-x-2 transition-colors disabled:opacity-50 shadow-md"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
            <span>{isSubmittingOrder ? 'Processing...' : 'Proceed to Payment →'}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
