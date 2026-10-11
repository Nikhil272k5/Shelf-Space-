import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { orderApi } from '@/api'

export default function OrderSuccessPage() {
  const { orderNumber } = useParams<{ orderNumber: string }>()
  const queryClient = useQueryClient()
  const [cancelMessage, setCancelMessage] = useState('')

  const { data: order, isLoading } = useQuery({
    queryKey: ['order', orderNumber],
    queryFn: () => orderApi.getOrder(orderNumber!),
    enabled: !!orderNumber,
  })

  const cancelMutation = useMutation({
    mutationFn: () => orderApi.cancelOrder(orderNumber!),
    onSuccess: () => {
      setCancelMessage('Order has been successfully cancelled.')
      queryClient.invalidateQueries({ queryKey: ['order', orderNumber] })
    },
    onError: () => {
      setCancelMessage('Order cannot be cancelled at this stage.')
    },
  })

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
        <Link to="/" className="mt-4 inline-block px-4 py-2 bg-accent text-white rounded text-xs font-semibold">
          Return Home
        </Link>
      </div>
    )
  }

  const isCancellable =
    order.status !== 'CANCELLED' &&
    order.cancellableUntil &&
    new Date(order.cancellableUntil) > new Date()

  return (
    <div
      className="min-h-[75vh] flex items-center justify-center py-8 px-4"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(15,15,17,0.85), rgba(15,15,17,0.95)), url(/backdrops/success.svg)`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="w-full max-w-xl bg-surface/90 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl p-8 space-y-6">
        {/* Success Icon & Headings */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/30">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="font-serif text-2xl font-bold text-text-primary">Payment Successful</h1>
          <p className="text-xs text-text-muted">
            Your purchase of the following reads is confirmed. Order #{order.orderNumber}
          </p>
        </div>

        {cancelMessage && (
          <div className="p-3 rounded bg-accent/10 border border-accent/20 text-accent text-xs text-center">
            {cancelMessage}
          </div>
        )}

        {/* Purchased Items List */}
        <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
          {order.items.map(item => (
            <div
              key={item.id}
              className="flex items-center justify-between p-3 rounded bg-surface-raised border border-border text-xs"
            >
              <div className="flex items-center space-x-3">
                <img
                  src={item.book.coverImageUrl}
                  alt={item.titleSnapshot}
                  className="w-10 h-14 object-cover rounded shadow flex-shrink-0"
                />
                <div>
                  <h4 className="font-semibold text-text-primary line-clamp-1">{item.titleSnapshot}</h4>
                  <p className="text-[11px] text-text-muted">Qty: {item.quantity}</p>
                </div>
              </div>
              <span className="font-semibold text-text-primary">₹{item.lineTotal.toFixed(2)}</span>
            </div>
          ))}
        </div>

        {/* Order Details Grid */}
        <div className="p-3.5 bg-surface-raised rounded border border-border text-xs space-y-1.5">
          <div className="flex justify-between text-text-muted">
            <span>Status:</span>
            <span className="font-semibold text-emerald-400">{order.status}</span>
          </div>
          <div className="flex justify-between text-text-muted">
            <span>Amount Paid:</span>
            <span className="font-bold text-text-primary">₹{order.totalAmount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-text-muted">
            <span>Shipping To:</span>
            <span className="text-text-primary truncate max-w-[200px]">
              {order.shippingAddress.city}, {order.shippingAddress.pin}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3 pt-2 text-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link
              to="/my-orders"
              className="py-2.5 rounded bg-surface-raised border border-border hover:bg-surface text-text-primary text-xs font-semibold flex items-center justify-center space-x-2 transition-colors shadow-sm"
            >
              <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
              </svg>
              <span>Track in My Orders</span>
            </Link>
            <Link
              to="/catalogue"
              className="py-2.5 rounded bg-accent hover:bg-accent-hover text-white text-xs font-semibold flex items-center justify-center space-x-2 transition-colors shadow"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              <span>Continue Shopping</span>
            </Link>
          </div>

          {isCancellable && (
            <div>
              <button
                onClick={() => cancelMutation.mutate()}
                disabled={cancelMutation.isPending}
                className="text-xs text-text-muted hover:text-red-400 underline transition-colors"
              >
                Cancel this order (within 48 hours)
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
