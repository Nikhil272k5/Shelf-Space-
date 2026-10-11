import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { orderApi, paymentApi } from '@/api'
import { PaymentMethod } from '@/types'
import { useCart } from '@/context/CartContext'

export default function PaymentPage() {
  const { orderNumber } = useParams<{ orderNumber: string }>()
  const navigate = useNavigate()
  const { clearCart } = useCart()

  const [activeTab, setActiveTab] = useState<PaymentMethod>('CREDIT_CARD')
  const [isProcessing, setIsProcessing] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  // Form states - pre-filled with demo mock values for instant convenience
  const [cardNumber, setCardNumber] = useState('4000 0000 0000 0001')
  const [cardName, setCardName] = useState('Demo Shopper')
  const [cardExpiry, setCardExpiry] = useState('12/2028')
  const [cardCvv, setCardCvv] = useState('123')
  const [vpa, setVpa] = useState('shopper@upi')

  const { data: order, isLoading } = useQuery({
    queryKey: ['order', orderNumber],
    queryFn: () => orderApi.getOrder(orderNumber!),
    enabled: !!orderNumber,
  })

  // Format card number with spaces (XXXX XXXX XXXX XXXX)
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, '').substring(0, 16)
    const formatted = raw.match(/.{1,4}/g)?.join(' ') || raw
    setCardNumber(formatted)
  }

  // Format expiry (MM/YYYY)
  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let raw = e.target.value.replace(/\D/g, '').substring(0, 6)
    if (raw.length > 2) {
      raw = `${raw.substring(0, 2)}/${raw.substring(2)}`
    }
    setCardExpiry(raw)
  }

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage('')

    if (!order) return

    // Client validations
    if (activeTab === 'CREDIT_CARD' || activeTab === 'DEBIT_CARD') {
      const cleanNum = cardNumber.replace(/\s/g, '')
      if (cleanNum.length !== 16) {
        setErrorMessage('Please enter a valid 16-digit card number')
        return
      }
      if (!cardName.trim()) {
        setErrorMessage('Please enter the name on the card')
        return
      }
      if (!/^\d{2}\/\d{4}$/.test(cardExpiry)) {
        setErrorMessage('Please enter expiry in MM/YYYY format')
        return
      }
      if (!/^\d{3,4}$/.test(cardCvv)) {
        setErrorMessage('Please enter a valid 3 or 4-digit CVV')
        return
      }
    } else if (activeTab === 'UPI') {
      if (!/^[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}$/.test(vpa)) {
        setErrorMessage('Please enter a valid UPI ID (e.g. name@okhdfcbank)')
        return
      }
    }

    setIsProcessing(true)

    try {
      const cleanNum = cardNumber.replace(/\s/g, '')
      const methodEnum =
        activeTab === 'CARD'
          ? 'CREDIT_CARD'
          : activeTab === 'UPI'
          ? 'UPI'
          : 'WALLET'

      const res = await paymentApi.initiatePayment({
        orderNumber: order.orderNumber,
        method: methodEnum,
        cardLast4: cleanNum ? cleanNum.slice(-4) : undefined,
        maskedCardNumber: cleanNum ? `XXXX-XXXX-XXXX-${cleanNum.slice(-4)}` : undefined,
        nameOnCard: cardName || undefined,
        expiry: cardExpiry || undefined,
        vpa: vpa || undefined,
      })

      if (res.status === 'SUCCESS') {
        clearCart()
        navigate(`/orders/success/${order.orderNumber}`)
      } else {
        setErrorMessage('Payment simulation declined. Please try another card or method.')
      }
    } catch (err: unknown) {
      const e = err as { response?: { data?: { detail?: string } } }
      setErrorMessage(e.response?.data?.detail || 'Payment failed. Please check your credentials and try again.')
    } finally {
      setIsProcessing(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-accent border-t-transparent" />
      </div>
    )
  }

  if (!order) {
    return (
      <div className="text-center py-20 bg-surface rounded border border-border">
        <h2 className="text-lg font-bold text-text-primary">Order Not Found</h2>
        <button
          onClick={() => navigate('/')}
          className="mt-4 px-4 py-2 bg-accent text-white rounded text-xs font-semibold"
        >
          Return Home
        </button>
      </div>
    )
  }

  return (
    <div
      className="min-h-[75vh] flex items-center justify-center py-6 px-4"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(15,15,17,0.85), rgba(15,15,17,0.95)), url(/backdrops/payment.svg)`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="w-full max-w-2xl bg-surface/90 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-surface-raised border-b border-border flex items-center justify-between">
          <div>
            <h1 className="font-serif text-lg font-bold text-text-primary">Complete Payment</h1>
            <p className="text-[11px] text-text-muted">Order: {order.orderNumber}</p>
          </div>
          <div className="text-right">
            <span className="label-field block text-[10px]">Payable Amount</span>
            <span className="text-lg font-bold text-text-primary">₹{order.totalAmount.toFixed(2)}</span>
          </div>
        </div>

        {/* Modal Body: Tabs + Form */}
        <div className="grid grid-cols-1 md:grid-cols-12 min-h-[340px]">
          {/* Left Vertical Tabs */}
          <div className="md:col-span-4 border-r border-border bg-surface/50 p-3 space-y-1 text-xs font-medium">
            <button
              type="button"
              onClick={() => { setActiveTab('CREDIT_CARD'); setErrorMessage('') }}
              className={`w-full text-left px-3 py-2.5 rounded transition-colors flex items-center space-x-2 ${
                activeTab === 'CREDIT_CARD'
                  ? 'bg-accent text-white font-semibold'
                  : 'text-text-muted hover:text-text-primary hover:bg-surface-raised'
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
              <span>Credit Card</span>
            </button>

            <button
              type="button"
              onClick={() => { setActiveTab('DEBIT_CARD'); setErrorMessage('') }}
              className={`w-full text-left px-3 py-2.5 rounded transition-colors flex items-center space-x-2 ${
                activeTab === 'DEBIT_CARD'
                  ? 'bg-accent text-white font-semibold'
                  : 'text-text-muted hover:text-text-primary hover:bg-surface-raised'
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
              <span>Debit Card</span>
            </button>

            <button
              type="button"
              onClick={() => { setActiveTab('UPI'); setErrorMessage('') }}
              className={`w-full text-left px-3 py-2.5 rounded transition-colors flex items-center space-x-2 ${
                activeTab === 'UPI'
                  ? 'bg-accent text-white font-semibold'
                  : 'text-text-muted hover:text-text-primary hover:bg-surface-raised'
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span>UPI / QR</span>
            </button>

            <button
              type="button"
              onClick={() => { setActiveTab('WALLET'); setErrorMessage('') }}
              className={`w-full text-left px-3 py-2.5 rounded transition-colors flex items-center space-x-2 ${
                activeTab === 'WALLET'
                  ? 'bg-accent text-white font-semibold'
                  : 'text-text-muted hover:text-text-primary hover:bg-surface-raised'
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Gift Points Wallet</span>
            </button>
          </div>

          {/* Right Tab Content */}
          <div className="md:col-span-8 p-6 flex flex-col justify-between">
            {errorMessage && (
              <div className="p-3 mb-4 rounded bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handlePay} className="space-y-4 flex-1">
              {(activeTab === 'CREDIT_CARD' || activeTab === 'DEBIT_CARD') && (
                <div className="space-y-3 text-xs">
                  <div>
                    <label htmlFor="card-number" className="label-field block text-text-muted mb-1">Card Number</label>
                    <input
                      id="card-number"
                      type="text"
                      placeholder="4000 0000 0000 0001"
                      value={cardNumber}
                      onChange={handleCardNumberChange}
                      className="w-full bg-surface-raised border border-border rounded px-3 py-2 text-text-primary font-mono focus:border-accent focus:outline-none"
                    />
                    <span className="text-[10px] text-text-muted block mt-1">
                      Demo test card: 4000 0000 0000 0001 (success) | 4000 0000 0000 0002 (decline)
                    </span>
                  </div>

                  <div>
                    <label htmlFor="card-holder" className="label-field block text-text-muted mb-1">Cardholder Name</label>
                    <input
                      id="card-holder"
                      type="text"
                      placeholder="e.g. Priya Sharma"
                      value={cardName}
                      onChange={e => setCardName(e.target.value)}
                      className="w-full bg-surface-raised border border-border rounded px-3 py-2 text-text-primary focus:border-accent focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="card-expiry" className="label-field block text-text-muted mb-1">Expiry Date</label>
                      <input
                        id="card-expiry"
                        type="text"
                        placeholder="MM/YYYY"
                        value={cardExpiry}
                        onChange={handleExpiryChange}
                        className="w-full bg-surface-raised border border-border rounded px-3 py-2 text-text-primary font-mono focus:border-accent focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="card-cvv" className="label-field block text-text-muted mb-1">CVV</label>
                      <input
                        id="card-cvv"
                        type="password"
                        maxLength={4}
                        placeholder="123"
                        value={cardCvv}
                        onChange={e => setCardCvv(e.target.value.replace(/\D/g, ''))}
                        className="w-full bg-surface-raised border border-border rounded px-3 py-2 text-text-primary font-mono focus:border-accent focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'UPI' && (
                <div className="space-y-3 text-xs">
                  <p className="text-text-muted text-[11px]">
                    Mock Instant UPI: Enter any test Virtual Payment Address (VPA) to approve payment.
                  </p>
                  <div>
                    <label htmlFor="upi-vpa" className="label-field block text-text-muted mb-1">UPI ID</label>
                    <input
                      id="upi-vpa"
                      type="text"
                      placeholder="shopper@upi"
                      value={vpa}
                      onChange={e => setVpa(e.target.value)}
                      className="w-full bg-surface-raised border border-border rounded px-3 py-2 text-text-primary focus:border-accent focus:outline-none"
                    />
                  </div>
                  <div className="flex gap-2">
                    {['shopper@okaxis', 'shopper@okhdfcbank', 'shopper@paytm'].map(id => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setVpa(id)}
                        className="px-2 py-1 text-[10px] rounded bg-surface border border-border text-text-muted hover:text-text-primary hover:border-accent"
                      >
                        {id}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'WALLET' && (
                <div className="space-y-3 text-xs">
                  <div className="p-3 rounded bg-surface-raised border border-border space-y-1">
                    <span className="text-text-muted block text-[11px]">Mock Wallet / Gift Points:</span>
                    <span className="text-base font-bold text-emerald-400">Ready to Pay</span>
                  </div>
                  <p className="text-[11px] text-text-muted">
                    Instant mock wallet checkout. Click Pay Now below to confirm your purchase immediately.
                  </p>
                </div>
              )}

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-2.5 rounded bg-accent hover:bg-accent-hover text-white text-xs font-semibold flex items-center justify-center space-x-2 transition-colors disabled:opacity-50"
                >
                  {isProcessing ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                      <span>Processing Payment...</span>
                    </>
                  ) : (
                    <span>Pay ₹{order.totalAmount.toFixed(2)} Now</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
