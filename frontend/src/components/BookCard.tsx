import React from 'react'
import { Link } from 'react-router-dom'
import { BookSummary } from '@/types'
import { StarRating } from './StarRating'

interface BookCardProps {
  book: BookSummary
  layout?: 'horizontal' | 'compact'
  onAddToCart?: (bookId: number) => void
}

export const BookCard: React.FC<BookCardProps> = ({
  book,
  layout = 'horizontal',
  onAddToCart,
}) => {
  if (layout === 'compact') {
    return (
      <Link
        to={`/books/${book.slug}`}
        className="flex space-x-3 p-2.5 rounded bg-surface hover:bg-surface-raised border border-border transition-colors group"
      >
        <img
          src={book.coverImageUrl}
          alt={book.title}
          className="w-14 h-20 object-cover rounded shadow-sm flex-shrink-0"
          loading="lazy"
        />
        <div className="flex flex-col justify-between overflow-hidden">
          <div>
            <h4 className="text-sm font-semibold text-text-primary line-clamp-1 group-hover:text-accent transition-colors">
              {book.title}
            </h4>
            <p className="text-xs text-text-muted line-clamp-1">by {book.author.name}</p>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-text-primary">₹{book.price.toFixed(2)}</span>
            <StarRating rating={book.averageRating} size="sm" />
          </div>
        </div>
      </Link>
    )
  }

  return (
    <div className="flex flex-col sm:flex-row gap-4 p-4 rounded bg-surface hover:bg-surface-raised border border-border transition-all duration-200 group">
      <Link to={`/books/${book.slug}`} className="flex-shrink-0 relative overflow-hidden rounded mx-auto sm:mx-0">
        <img
          src={book.coverImageUrl}
          alt={book.title}
          className="w-28 sm:w-32 h-40 sm:h-44 object-cover rounded shadow-md group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </Link>
      <div className="flex flex-col justify-between flex-grow">
        <div>
          <div className="flex items-start justify-between gap-2">
            <Link to={`/books/${book.slug}`}>
              <h3 className="text-base font-semibold text-text-primary group-hover:text-accent transition-colors line-clamp-1">
                {book.title}
              </h3>
            </Link>
          </div>
          <p className="text-xs text-accent mt-0.5">
            by{' '}
            <Link to={`/catalogue?q=${encodeURIComponent(book.author.name)}`} className="hover:underline">
              {book.author.name}
            </Link>
          </p>

          <p className="text-xs text-text-muted mt-2 line-clamp-2 leading-relaxed">{book.description}</p>

          <div className="flex flex-wrap items-center gap-1.5 mt-2">
            <span className="label-field bg-surface-raised px-1.5 py-0.5 rounded border border-border text-[10px]">
              {book.format}
            </span>
            {book.categories?.slice(0, 2).map(cat => (
              <Link
                key={cat.id}
                to={`/catalogue/${cat.slug}`}
                className="text-[11px] text-accent hover:underline"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-border flex items-center justify-between">
          <div>
            <div className="flex items-baseline space-x-2">
              <span className="text-base font-bold text-text-primary">₹{book.price.toFixed(2)}</span>
              {book.mrp > book.price && (
                <span className="text-xs text-text-muted line-through">₹{book.mrp.toFixed(2)}</span>
              )}
            </div>
            {book.deliveryDate && (
              <p className="text-[10px] text-text-muted mt-0.5">Delivery by {book.deliveryDate}</p>
            )}
          </div>

          {onAddToCart && (
            <button
              onClick={() => onAddToCart(book.id)}
              className="px-3 py-1.5 text-xs font-medium rounded bg-accent hover:bg-accent-hover text-white transition-colors flex items-center space-x-1"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
              </svg>
              <span>Add</span>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
