import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { catalogApi, recommendationApi } from '@/api'
import { Sidebar } from '@/components/Sidebar'
import { FilterRow, FilterState } from '@/components/FilterRow'
import { HeroStrip } from '@/components/HeroStrip'
import { BookCard } from '@/components/BookCard'
import { useCart } from '@/context/CartContext'

export default function HomePage() {
  const navigate = useNavigate()
  const { addItem } = useCart()

  const [filters, setFilters] = useState<FilterState>({
    q: '',
    language: '',
    format: '',
    priceRange: '',
    sort: 'RELEVANCE',
  })

  // Queries
  const { data: categories = [] } = useQuery({
    queryKey: ['categories'],
    queryFn: () => catalogApi.getCategories(),
  })

  const { data: personalised = [] } = useQuery({
    queryKey: ['recommendations', 'personalised'],
    queryFn: () => recommendationApi.getPersonalised(6),
  })

  const { data: bestsellers = [] } = useQuery({
    queryKey: ['recommendations', 'bestsellers'],
    queryFn: () => recommendationApi.getBestsellers(6),
  })

  const { data: newLaunches = [] } = useQuery({
    queryKey: ['recommendations', 'newLaunches'],
    queryFn: () => recommendationApi.getNewLaunches(6),
  })

  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters)
    const params = new URLSearchParams()
    if (newFilters.q) params.set('q', newFilters.q)
    if (newFilters.language) params.set('language', newFilters.language)
    if (newFilters.format) params.set('format', newFilters.format)
    if (newFilters.priceRange) params.set('priceRange', newFilters.priceRange)
    if (newFilters.sort && newFilters.sort !== 'RELEVANCE') params.set('sort', newFilters.sort)
    navigate(`/catalogue?${params.toString()}`)
  }

  const handleAddToCart = async (bookId: number) => {
    try {
      await addItem(bookId, 1)
    } catch {
      // ignore
    }
  }

  // Hero books derived from bestsellers or fallbacks
  const heroBooks = bestsellers.slice(0, 4)

  return (
    <div className="flex gap-6">
      {/* Sidebar Categories */}
      <Sidebar categories={categories} className="hidden lg:block" />

      {/* Main Content */}
      <div className="flex-1 min-w-0">
        {/* Top Filter Row */}
        <div className="mb-6">
          <FilterRow filters={filters} onChange={handleFilterChange} />
        </div>

        {/* Hero Featured Strip */}
        {heroBooks.length > 0 && (
          <HeroStrip books={heroBooks} onAddToCart={handleAddToCart} />
        )}

        {/* Section: Recommended for You */}
        <section className="mb-10">
          <div className="flex items-center justify-between mb-4 border-b border-border pb-2">
            <div>
              <h2 className="font-serif text-xl font-bold text-text-primary">Recommended For You</h2>
              <p className="text-xs text-text-muted mt-0.5">Handpicked based on popular interest</p>
            </div>
            <a href="/catalogue" className="text-xs text-accent hover:underline font-medium">
              See All →
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {personalised.map(book => (
              <BookCard key={book.id} book={book} onAddToCart={handleAddToCart} />
            ))}
          </div>
        </section>

        {/* Section: Bestsellers this Month */}
        <section className="mb-10">
          <div className="flex items-center justify-between mb-4 border-b border-border pb-2">
            <div>
              <h2 className="font-serif text-xl font-bold text-text-primary">Bestsellers This Month</h2>
              <p className="text-xs text-text-muted mt-0.5">Top trending titles across all categories</p>
            </div>
            <a href="/catalogue" className="text-xs text-accent hover:underline font-medium">
              See All →
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {bestsellers.map(book => (
              <BookCard key={book.id} book={book} onAddToCart={handleAddToCart} />
            ))}
          </div>
        </section>

        {/* Section: New Launches */}
        <section className="mb-10">
          <div className="flex items-center justify-between mb-4 border-b border-border pb-2">
            <div>
              <h2 className="font-serif text-xl font-bold text-text-primary">New Launches</h2>
              <p className="text-xs text-text-muted mt-0.5">Fresh additions to our collection</p>
            </div>
            <a href="/catalogue" className="text-xs text-accent hover:underline font-medium">
              See All →
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {newLaunches.map(book => (
              <BookCard key={book.id} book={book} onAddToCart={handleAddToCart} />
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
