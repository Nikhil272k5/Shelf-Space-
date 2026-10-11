import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Link, useNavigate } from 'react-router-dom'
import { orderApi, shippingApi } from '@/api'
import { useCart } from '@/context/CartContext'
import { Order } from '@/types'

export default function MyOrdersPage() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const { addItem } = useCart()

  const [expandedOrder, setExpandedOrder] = useState<string | null>(null)
  const [cancelModalOrder, setCancelModalOrder] = useState<Order | null>(null)

  const { data: orderPage, isLoading } = useQuery({
    queryKey: ['myOrders'],
    queryFn: () => orderApi.getMyOrders(0, 20),
  })

  const { data: trackingInfo } = useQuery({
    queryKey: ['tracking', expandedOrder],
    queryFn: () => shippingApi.getTracking(expandedOrder!),
    enabled: !!expandedOrder,
  })

  const cancelMutation = useMutation({
    mutationFn: (orderNum: string) => orderApi.cancelOrder(orderNum),
    onSuccess: () => {
      setCancelModalOrder(null)
      queryClient.invalidateQueries({ queryKey: ['myOrders'] })
    },
  })

  const handleBuyAgain = async (order: Order) => {
    for (const item of order.items) {
      await addItem(item.book.id, item.quantity)
    }
    navigate('/cart')
  }

  const toggleExpand = (orderNumber: string) => {
    setExpandedOrder(prev => (prev === orderNumber ? null : orderNumber))
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-accent border-t-transparent" />
      </div>
    )
  }

  const orders = orderPage?.content || []

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="border-b border-border pb-3">
        <h1 className="font-serif text-2xl font-bold text-text-primary">My Orders</h1>
        <p className="text-xs text-text-muted mt-0.5">Manage and track your past bookstore purchases</p>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-16 bg-surface rounded-lg border border-border space-y-3">
          <svg className="w-12 h-12 text-text-muted mx-auto opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
          <h3 className="text-base font-semibold text-text-primary">No orders placed yet</h3>
          <p className="text-xs text-text-muted">Start adding reads to your cart to see them here.</p>
          <Link to="/catalogue" className="inline-block mt-2 px-4 py-2 bg-accent text-white rounded text-xs font-semibold">
            Explore Books
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map(order => {
            const isExpanded = expandedOrder === order.orderNumber
            const isCancellable =
              order.status !== 'CANCELLED' &&
              order.status !== 'DELIVERED' &&
              order.cancellableUntil &&
              new Date(order.cancellableUntil) > new Date()

            return (
              <div
                key={order.id}
                className="rounded-lg bg-surface border border-border overflow-hidden transition-all"
              >
                {/* Order Summary Row */}
                <div className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-surface-raised/40">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="font-mono text-xs font-bold text-text-primary">
                        {order.orderNumber}
                      </span>
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded font-semibold ${
                          order.status === 'DELIVERED' || order.status === 'CONFIRMED' || order.status === 'PAID'
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : order.status === 'CANCELLED'
                            ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                            : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                    <p className="text-[11px] text-text-muted">
                      Placed on {new Date(order.placedAt).toLocaleDateString()} • {order.items.length}{' '}
                      {order.items.length === 1 ? 'item' : 'items'}
                    </p>
                  </div>

                  <div className="flex items-center space-x-3 w-full sm:w-auto justify-between sm:justify-end">
                    <span className="text-sm font-bold text-text-primary">
                      ₹{order.totalAmount.toFixed(2)}
                    </span>
                    <button
                      onClick={() => toggleExpand(order.orderNumber)}
                      className="px-3 py-1.5 rounded bg-surface border border-border text-xs text-text-muted hover:text-text-primary hover:bg-surface-raised transition-colors"
                    >
                      {isExpanded ? 'Hide Details ▲' : 'View Details ▼'}
                    </button>
                  </div>
                </div>

                {/* Expanded Section */}
                {isExpanded && (
                  <div className="p-4 border-t border-border space-y-4 animate-in fade-in duration-150">
                    {/* Line Items */}
                    <div className="space-y-2">
                      {order.items.map(item => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between p-2.5 rounded bg-surface-raised border border-border text-xs"
                        >
                          <div className="flex items-center space-x-3">
                            <img
                              src={item.book.coverImageUrl}
                              alt={item.titleSnapshot}
                              className="w-10 h-14 object-cover rounded shadow flex-shrink-0"
                            />
                            <div>
                              <Link
                                to={`/books/${item.book.slug}`}
                                className="font-semibold text-text-primary hover:text-accent line-clamp-1"
                              >
                                {item.titleSnapshot}
                              </Link>
                              <p className="text-[11px] text-text-muted">
                                Qty: {item.quantity} × ₹{item.unitPrice.toFixed(2)}
                              </p>
                            </div>
                          </div>
                          <span className="font-semibold text-text-primary">
                            ₹{item.lineTotal.toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Shipment Tracking Timeline */}
                    {trackingInfo && (
                      <div className="p-3.5 bg-surface-raised rounded border border-border text-xs space-y-2">
                        <span className="label-field block text-[10px] text-text-muted">
                          Shipment Tracking
                        </span>
                        <div className="flex items-center justify-between text-[11px]">
                          <span>Courier: <strong className="text-text-primary">{trackingInfo.courierName}</strong></span>
                          <span>Tracking #: <strong className="font-mono text-text-primary">{trackingInfo.trackingNumber}</strong></span>
                        </div>
                        {trackingInfo.expectedDeliveryDate && (
                          <p className="text-[11px] text-accent">
                            Expected delivery by {new Date(trackingInfo.expectedDeliveryDate).toLocaleDateString()}
                          </p>
                        )}
                      </div>
                    )}

                    {/* Actions row */}
                    <div className="flex items-center justify-between pt-2 border-t border-border">
                      <button
                        onClick={() => handleBuyAgain(order)}
                        className="px-3 py-1.5 bg-accent hover:bg-accent-hover text-white text-xs font-semibold rounded flex items-center space-x-1.5 transition-colors"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                        <span>Buy It Again</span>
                      </button>

                      {isCancellable && (
                        <button
                          onClick={() => setCancelModalOrder(order)}
                          className="text-xs text-red-400 hover:underline"
                        >
                          Cancel Order
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}

      {/* Cancel Order Confirmation Modal */}
      {cancelModalOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-lg bg-surface border border-border p-6 space-y-4 shadow-xl">
            <h3 className="font-serif text-lg font-bold text-text-primary">Cancel Order?</h3>
            <p className="text-xs text-text-muted leading-relaxed">
              Are you sure you want to cancel order #{cancelModalOrder.orderNumber}? Any points and inventory reserved will be refunded.
            </p>
            <div className="flex justify-end space-x-3 pt-2">
              <button
                onClick={() => setCancelModalOrder(null)}
                className="px-3 py-1.5 rounded bg-surface-raised border border-border text-xs text-text-primary"
              >
                No, Keep
              </button>
              <button
                onClick={() => cancelMutation.mutate(cancelModalOrder.orderNumber)}
                disabled={cancelMutation.isPending}
                className="px-3 py-1.5 rounded bg-red-500 hover:bg-red-600 text-white text-xs font-semibold transition-colors disabled:opacity-50"
              >
                {cancelMutation.isPending ? 'Cancelling...' : 'Yes, Cancel Order'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
