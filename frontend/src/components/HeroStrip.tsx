import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { BookSummary } from '@/types'

interface HeroStripProps {
  books: BookSummary[]
  onAddToCart?: (bookId: number) => void
}

export const HeroStrip: React.FC<HeroStripProps> = ({ books, onAddToCart }) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const count = books.length

  useEffect(() => {
    if (count <= 1 || isPaused) return
    const timer = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % count)
    }, 6000)
    return () => clearInterval(timer)
  }, [count, isPaused])

  if (!books || books.length === 0) return null

  const currentBook = books[currentIndex]
  const nextBook = books[(currentIndex + 1) % count]

  const handlePrev = () => {
    setCurrentIndex(prev => (prev - 1 + count) % count)
  }

  const handleNext = () => {
    setCurrentIndex(prev => (prev + 1) % count)
  }

  return (
    <div
      className="relative rounded-lg overflow-hidden border border-border bg-surface-raised mb-8 group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      style={{
        backgroundImage: `linear-gradient(to right, rgba(15,15,17,0.95) 0%, rgba(15,15,17,0.8) 60%, rgba(15,15,17,0.95) 100%), url(/backdrops/hero-dark.svg)`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Left: Book Meta */}
        <div className="flex-1 space-y-4 max-w-xl">
          <div className="flex items-center space-x-2">
            <span className="label-field text-accent bg-accent/10 px-2 py-0.5 rounded border border-accent/20">
              Featured Read
            </span>
            <span className="text-xs text-text-muted">
              {String(currentIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
            </span>
          </div>

          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-text-primary tracking-tight">
            <Link to={`/books/${currentBook.slug}`} className="hover:text-accent transition-colors">
              {currentBook.title}
            </Link>
          </h2>

          <p className="text-sm text-text-muted leading-relaxed line-clamp-3">
            {currentBook.description}
          </p>

          <div className="flex items-center space-x-4 text-xs text-text-muted pt-1">
            <span>By <strong className="text-text-primary">{currentBook.author.name}</strong></span>
            <span>•</span>
            <span>Rating: <strong className="text-amber-400">★ {currentBook.averageRating.toFixed(1)}</strong></span>
            <span>•</span>
            <span className="text-base font-bold text-text-primary">₹{currentBook.price.toFixed(2)}</span>
          </div>

          <div className="flex items-center space-x-3 pt-2">
            <Link
              to={`/books/${currentBook.slug}`}
              className="px-4 py-2 rounded text-xs font-semibold bg-accent hover:bg-accent-hover text-white transition-colors"
            >
              View Book
            </Link>
            {onAddToCart && (
              <button
                onClick={() => onAddToCart(currentBook.id)}
                className="px-4 py-2 rounded text-xs font-medium bg-surface border border-border hover:bg-surface-raised text-text-primary transition-colors"
              >
                Add to Cart
              </button>
            )}
          </div>
        </div>

        {/* Right: Cover & Up Next */}
        <div className="flex items-center space-x-6">
          <Link to={`/books/${currentBook.slug}`} className="relative group/cover flex-shrink-0">
            <img
              src={currentBook.coverImageUrl}
              alt={currentBook.title}
              className="w-36 h-52 object-cover rounded shadow-2xl transition-transform duration-300 group-hover/cover:scale-105 border border-white/10"
            />
          </Link>

          {/* Up Next Peek */}
          {nextBook && (
            <div className="hidden lg:block w-32 p-3 rounded bg-surface/80 border border-border backdrop-blur-sm">
              <span className="label-field text-[10px] text-text-muted block mb-1">Up Next</span>
              <img
                src={nextBook.coverImageUrl}
                alt={nextBook.title}
                className="w-16 h-24 object-cover rounded shadow mb-1.5"
              />
              <p className="text-[11px] font-medium text-text-primary line-clamp-1">{nextBook.title}</p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-4 right-6 flex items-center space-x-2">
        <button
          onClick={handlePrev}
          className="w-7 h-7 rounded-full bg-surface/80 hover:bg-surface border border-border flex items-center justify-center text-text-muted hover:text-text-primary transition-colors"
          aria-label="Previous slide"
        >
          ‹
        </button>
        <button
          onClick={handleNext}
          className="w-7 h-7 rounded-full bg-surface/80 hover:bg-surface border border-border flex items-center justify-center text-text-muted hover:text-text-primary transition-colors"
          aria-label="Next slide"
        >
          ›
        </button>
      </div>
    </div>
  )
}
