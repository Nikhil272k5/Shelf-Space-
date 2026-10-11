import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { wishlistApi } from '@/api'
import { useCart } from '@/context/CartContext'
import { StarRating } from '@/components/StarRating'

export default function WishlistPage() {
  const queryClient = useQueryClient()
  const { addItem } = useCart()

  const { data: wishlist, isLoading } = useQuery({
    queryKey: ['wishlist'],
    queryFn: () => wishlistApi.getWishlist(),
  })

  const removeMutation = useMutation({
    mutationFn: (bookId: number) => wishlistApi.removeFromWishlist(bookId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wishlist'] })
    },
  })

  const handleMoveToCart = async (bookId: number) => {
    await addItem(bookId, 1)
    await wishlistApi.removeFromWishlist(bookId)
    queryClient.invalidateQueries({ queryKey: ['wishlist'] })
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-accent border-t-transparent" />
      </div>
    )
  }

  const items = wishlist?.items || []

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="border-b border-border pb-3">
        <h1 className="font-serif text-2xl font-bold text-text-primary">My Wishlist</h1>
        <p className="text-xs text-text-muted mt-0.5">Books saved for later consideration</p>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-16 bg-surface rounded-lg border border-border space-y-3">
          <svg className="w-12 h-12 text-text-muted mx-auto opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          <h3 className="text-base font-semibold text-text-primary">Your wishlist is empty</h3>
          <p className="text-xs text-text-muted">Save books you'd like to read later by clicking the bookmark or heart icon.</p>
          <Link to="/catalogue" className="inline-block mt-2 px-4 py-2 bg-accent text-white rounded text-xs font-semibold">
            Browse Books
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map(book => (
            <div
              key={book.id}
              className="flex gap-4 p-4 rounded-lg bg-surface border border-border hover:bg-surface-raised transition-colors group"
            >
              <Link to={`/books/${book.slug}`} className="flex-shrink-0">
                <img
                  src={book.coverImageUrl}
                  alt={book.title}
                  className="w-24 h-36 object-cover rounded shadow group-hover:scale-105 transition-transform"
                />
              </Link>

              <div className="flex flex-col justify-between flex-1">
                <div className="space-y-1">
                  <Link
                    to={`/books/${book.slug}`}
                    className="text-sm font-semibold text-text-primary hover:text-accent line-clamp-1"
                  >
                    {book.title}
                  </Link>
                  <p className="text-xs text-accent">by {book.author.name}</p>
                  <div className="flex items-center space-x-2 pt-1">
                    <StarRating rating={book.averageRating} size="sm" />
                    <span className="text-xs font-bold text-text-primary">₹{book.price.toFixed(2)}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-2 pt-3 border-t border-border">
                  <button
                    onClick={() => handleMoveToCart(book.id)}
                    className="flex-1 py-1.5 px-3 rounded bg-accent hover:bg-accent-hover text-white text-xs font-semibold flex items-center justify-center space-x-1 transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                    <span>Move to Cart</span>
                  </button>

                  <button
                    onClick={() => removeMutation.mutate(book.id)}
                    className="p-1.5 rounded border border-border text-text-muted hover:text-red-400 hover:bg-surface transition-colors"
                    aria-label="Remove from wishlist"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
