import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { catalogApi, wishlistApi, shippingApi } from '@/api'
import { StarRating } from '@/components/StarRating'
import { BookCard } from '@/components/BookCard'
import { useCart } from '@/context/CartContext'
import { useAuth } from '@/context/AuthContext'

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const queryClient = useQueryClient()
  const { addItem } = useCart()
  const { isAuthenticated } = useAuth()

  const [pin, setPin] = useState('')
  const [pinEstimate, setPinEstimate] = useState<string | null>(null)
  const [reviewRating, setReviewRating] = useState(5)
  const [reviewBody, setReviewBody] = useState('')
  const [reviewError, setReviewError] = useState('')

  // Book detail
  const { data: book, isLoading, error } = useQuery({
    queryKey: ['book', slug],
    queryFn: () => catalogApi.getBookBySlug(slug!),
    enabled: !!slug,
  })

  // Related reads
  const { data: related = [] } = useQuery({
    queryKey: ['related', book?.id],
    queryFn: () => catalogApi.getRelatedBooks(book!.id, 4),
    enabled: !!book?.id,
  })

  // Reviews
  const { data: reviews = [] } = useQuery({
    queryKey: ['reviews', book?.id],
    queryFn: () => catalogApi.getReviews(book!.id),
    enabled: !!book?.id,
  })

  // Author details (for follow status and bio)
  const { data: author } = useQuery({
    queryKey: ['author', book?.author?.slug],
    queryFn: () => catalogApi.getAuthorBySlug(book!.author.slug),
    enabled: !!book?.author?.slug,
  })

  // Follow/unfollow author
  const followMutation = useMutation({
    mutationFn: () =>
      author?.followed
        ? catalogApi.unfollowAuthor(author.id)
        : catalogApi.followAuthor(author!.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['author', book?.author?.slug] })
      queryClient.invalidateQueries({ queryKey: ['followedAuthors'] })
    },
  })

  // Wishlist toggle
  const wishlistMutation = useMutation({
    mutationFn: () =>
      book?.isWishlisted
        ? wishlistApi.removeFromWishlist(book.id)
        : wishlistApi.addToWishlist(book!.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['book', slug] })
      queryClient.invalidateQueries({ queryKey: ['wishlist'] })
    },
  })

  // Add review
  const reviewMutation = useMutation({
    mutationFn: () =>
      catalogApi.addReview(book!.id, {
        rating: reviewRating,
        body: reviewBody,
      }),
    onSuccess: () => {
      setReviewBody('')
      setReviewError('')
      queryClient.invalidateQueries({ queryKey: ['reviews', book?.id] })
      queryClient.invalidateQueries({ queryKey: ['book', slug] })
    },
    onError: () => {
      setReviewError('Failed to submit review. Please try again.')
    },
  })

  const handlePinCheck = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!/^\d{6}$/.test(pin)) {
      setPinEstimate('Please enter a valid 6-digit pin code')
      return
    }
    try {
      const est = await shippingApi.getEstimate(pin)
      setPinEstimate(`Estimated delivery by ${est.deliveryDate}`)
    } catch {
      setPinEstimate('Delivery service unavailable for this pincode')
    }
  }

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!isAuthenticated) {
      setReviewError('Please sign in to submit a review')
      return
    }
    if (!reviewBody.trim() || reviewBody.length > 100) {
      setReviewError('Review must be between 1 and 100 characters')
      return
    }
    reviewMutation.mutate()
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-accent border-t-transparent" />
      </div>
    )
  }

  if (error || !book) {
    return (
      <div className="text-center py-16 bg-surface rounded border border-border">
        <h3 className="text-lg font-semibold text-text-primary">Book Not Found</h3>
        <p className="text-xs text-text-muted mt-2">The book you are looking for does not exist.</p>
        <Link to="/catalogue" className="mt-4 inline-block px-4 py-2 bg-accent text-white rounded text-xs font-semibold">
          Back to Catalogue
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-12">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-xs text-text-muted">
        <Link to="/" className="hover:text-text-primary">Home</Link>
        <span>/</span>
        <Link to="/catalogue" className="hover:text-text-primary">Books</Link>
        {book.categories?.[0] && (
          <>
            <span>/</span>
            <Link to={`/catalogue/${book.categories[0].slug}`} className="hover:text-text-primary">
              {book.categories[0].name}
            </Link>
          </>
        )}
        <span>/</span>
        <span className="text-text-primary truncate max-w-xs">{book.title}</span>
      </nav>

      {/* Main 3-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Cover & Back Cover Panel */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-surface p-4 rounded-lg border border-border text-center shadow-lg">
            <img
              src={book.coverImageUrl}
              alt={book.title}
              className="w-56 h-80 object-cover rounded mx-auto shadow-md"
            />
          </div>

          {/* Rendered Back-Cover Panel */}
          <div className="bg-surface-raised p-4 rounded-lg border border-border space-y-3">
            <span className="label-field text-text-muted">Back Cover Excerpt</span>
            {book.pullQuote && (
              <blockquote className="text-xs italic text-text-primary border-l-2 border-accent pl-2.5 my-2 font-serif">
                "{book.pullQuote}"
              </blockquote>
            )}
            <p className="text-[11px] text-text-muted leading-relaxed line-clamp-4">
              {book.description}
            </p>
            <div className="pt-2 border-t border-border flex items-center justify-between text-[10px] text-text-muted">
              <span>ISBN: {book.isbn || '978-0-123456-78-9'}</span>
              <span className="font-mono tracking-widest">||| | |||| | ||</span>
            </div>
          </div>
        </div>

        {/* Centre Column: Details, Pricing, Add to Cart */}
        <div className="lg:col-span-5 space-y-5">
          <div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-text-primary tracking-tight">
              {book.title}
            </h1>
            <p className="text-sm text-accent mt-1">
              by{' '}
              <Link to={`/catalogue?q=${encodeURIComponent(book.author.name)}`} className="hover:underline font-medium">
                {book.author.name}
              </Link>
            </p>
          </div>

          {/* Publisher & Format */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {book.publisher && (
              <span className="text-text-muted">
                Published by:{' '}
                <Link
                  to={`/catalogue?publisherId=${book.publisher.id}`}
                  className="text-text-primary hover:underline font-medium"
                >
                  {book.publisher.name}
                </Link>
              </span>
            )}
            <span className="label-field bg-surface-raised px-2 py-0.5 rounded border border-border">
              {book.format}
            </span>
            <span className="label-field bg-surface-raised px-2 py-0.5 rounded border border-border">
              {book.language}
            </span>
          </div>

          {/* Genre Tags */}
          <div className="flex flex-wrap gap-1.5">
            {book.categories?.map(cat => (
              <Link
                key={cat.id}
                to={`/catalogue/${cat.slug}`}
                className="text-xs text-accent hover:underline bg-accent/10 px-2 py-0.5 rounded"
              >
                #{cat.name}
              </Link>
            ))}
          </div>

          {/* Description */}
          <div className="text-xs text-text-muted leading-relaxed space-y-2">
            <p>{book.longDescription || book.description}</p>
          </div>

          {/* Metrics Strip */}
          <div className="grid grid-cols-3 gap-2 p-3 bg-surface rounded border border-border text-center">
            <div>
              <span className="label-field block text-[10px]">Language</span>
              <span className="text-xs font-semibold text-text-primary">{book.language}</span>
            </div>
            <div>
              <span className="label-field block text-[10px]">Rating</span>
              <div className="flex items-center justify-center space-x-1 mt-0.5">
                <span className="text-xs font-semibold text-amber-400">★ {book.averageRating.toFixed(1)}</span>
              </div>
            </div>
            <div>
              <span className="label-field block text-[10px]">Copies Sold</span>
              <span className="text-xs font-semibold text-text-primary">{book.copiesSold.toLocaleString()}</span>
            </div>
          </div>

          {/* Price & Delivery */}
          <div className="p-4 rounded-lg bg-surface border border-border space-y-4">
            <div className="flex items-baseline space-x-3">
              <span className="text-2xl font-bold text-text-primary">₹{book.price.toFixed(2)}</span>
              {book.mrp > book.price && (
                <span className="text-sm text-text-muted line-through">₹{book.mrp.toFixed(2)}</span>
              )}
              {book.mrp > book.price && (
                <span className="text-xs text-emerald-400 font-semibold">
                  {Math.round(((book.mrp - book.price) / book.mrp) * 100)}% off
                </span>
              )}
            </div>

            {/* Pincode Estimator */}
            <form onSubmit={handlePinCheck} className="space-y-1.5">
              <label htmlFor="pincode-input" className="label-field block text-text-muted">Check Delivery Pincode</label>
              <div className="flex gap-2">
                <input
                  id="pincode-input"
                  type="text"
                  maxLength={6}
                  value={pin}
                  onChange={e => setPin(e.target.value)}
                  placeholder="Enter 6-digit pin"
                  className="bg-surface-raised border border-border rounded px-2.5 py-1.5 text-xs text-text-primary focus:border-accent focus:outline-none w-36"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 bg-surface-raised border border-border hover:bg-surface text-text-primary rounded text-xs font-medium transition-colors"
                >
                  Check
                </button>
              </div>
              {pinEstimate && (
                <p className="text-[11px] text-accent mt-1">{pinEstimate}</p>
              )}
            </form>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => addItem(book.id, 1)}
                className="flex-1 py-2.5 px-4 rounded bg-accent hover:bg-accent-hover text-white text-xs font-semibold flex items-center justify-center space-x-2 transition-colors shadow"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <span>Add to Cart</span>
              </button>

              <button
                onClick={() => {
                  if (!isAuthenticated) return
                  wishlistMutation.mutate()
                }}
                className={`py-2.5 px-4 rounded border text-xs font-semibold flex items-center justify-center space-x-2 transition-colors ${
                  book.isWishlisted
                    ? 'bg-rose-500/10 border-rose-500/30 text-rose-400'
                    : 'bg-surface-raised border-border hover:bg-surface text-text-primary'
                }`}
              >
                <svg
                  className={`w-4 h-4 ${book.isWishlisted ? 'fill-rose-400 text-rose-400' : 'text-text-muted'}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
                <span>{book.isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Related Reads */}
        <div className="lg:col-span-3 space-y-3">
          <h3 className="label-field text-text-muted">Related Reads</h3>
          <div className="space-y-3">
            {related.map(rel => (
              <BookCard key={rel.id} book={rel} layout="compact" />
            ))}
          </div>
        </div>
      </div>

      {/* Author Section */}
      {author && (
        <section className="bg-surface p-6 rounded-lg border border-border">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
            <img
              src={author.photoUrl || '/authors/amrita-kaur.svg'}
              alt={author.name}
              className="w-20 h-20 rounded-full object-cover border-2 border-border flex-shrink-0"
            />
            <div className="flex-1 text-center sm:text-left space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="font-serif text-lg font-bold text-text-primary">{author.name}</h3>
                  {author.city && <p className="text-xs text-text-muted">Based in {author.city}</p>}
                </div>
                {isAuthenticated && (
                  <button
                    onClick={() => followMutation.mutate()}
                    className={`px-4 py-1.5 rounded text-xs font-semibold border transition-colors ${
                      author.followed
                        ? 'bg-surface-raised border-border text-text-muted hover:text-red-400'
                        : 'bg-accent hover:bg-accent-hover text-white border-transparent'
                    }`}
                  >
                    {author.followed ? 'Following' : 'Follow Author'}
                  </button>
                )}
              </div>
              <p className="text-xs text-text-muted leading-relaxed max-w-2xl">
                {author.bio || 'Author of contemporary literature and thoughtful narratives.'}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Reviews Section */}
      <section className="space-y-6">
        <h2 className="font-serif text-xl font-bold text-text-primary border-b border-border pb-2">
          Customer Reviews ({reviews.length})
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Leave Review Form */}
          <div className="lg:col-span-5 bg-surface p-5 rounded-lg border border-border space-y-4">
            <h3 className="text-sm font-semibold text-text-primary">Leave Your Review</h3>

            {reviewError && (
              <div className="p-2.5 rounded bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
                {reviewError}
              </div>
            )}

            <form onSubmit={handleReviewSubmit} className="space-y-3">
              <div>
                <label className="label-field block text-text-muted mb-1">Your Rating</label>
                <StarRating
                  rating={reviewRating}
                  size="lg"
                  interactive={true}
                  onChange={setReviewRating}
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label htmlFor="review-body" className="label-field text-text-muted">Your Thoughts</label>
                  <span className={`text-[10px] ${reviewBody.length > 100 ? 'text-red-400 font-bold' : 'text-text-muted'}`}>
                    {reviewBody.length}/100
                  </span>
                </div>
                <textarea
                  id="review-body"
                  value={reviewBody}
                  onChange={e => setReviewBody(e.target.value)}
                  maxLength={100}
                  rows={3}
                  placeholder="Share a concise summary of what you thought..."
                  className="w-full bg-surface-raised border border-border rounded p-2.5 text-xs text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={reviewMutation.isPending || !reviewBody.trim()}
                className="w-full py-2 rounded bg-accent hover:bg-accent-hover text-white text-xs font-semibold disabled:opacity-50 transition-colors"
              >
                {reviewMutation.isPending ? 'Submitting...' : 'Submit Review →'}
              </button>
            </form>
          </div>

          {/* Review List */}
          <div className="lg:col-span-7 space-y-3">
            {reviews.length > 0 ? (
              reviews.map(rev => (
                <div key={rev.id} className="p-4 rounded-lg bg-surface border border-border space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-text-primary">{rev.reviewerName}</span>
                    <StarRating rating={rev.rating} size="sm" />
                  </div>
                  <p className="text-xs text-text-muted leading-relaxed">{rev.body}</p>
                  <span className="text-[10px] text-text-muted block">
                    {new Date(rev.createdAt).toLocaleDateString()}
                  </span>
                </div>
              ))
            ) : (
              <div className="p-8 text-center bg-surface rounded-lg border border-border">
                <p className="text-xs text-text-muted">Be the first to review this book!</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
