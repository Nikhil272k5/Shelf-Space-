import { useMemo } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { catalogApi } from '@/api'
import { Sidebar } from '@/components/Sidebar'
import { FilterRow, FilterState } from '@/components/FilterRow'
import { BookCard } from '@/components/BookCard'
import { useCart } from '@/context/CartContext'

export default function CataloguePage() {
  const { categorySlug } = useParams<{ categorySlug?: string }>()
  const [searchParams, setSearchParams] = useSearchParams()
  const { addItem } = useCart()

  // Categories
  const { data: categories = [] } = useQuery({
    queryKey: ['categories'],
    queryFn: () => catalogApi.getCategories(),
  })

  // Publishers
  const { data: publishers = [] } = useQuery({
    queryKey: ['publishers'],
    queryFn: () => catalogApi.getPublishers(),
  })

  // Find active category ID from tree
  const activeCategoryId = useMemo(() => {
    if (!categorySlug) return undefined
    for (const cat of categories) {
      if (cat.slug === categorySlug) return cat.id
      if (cat.children) {
        const sub = cat.children.find(c => c.slug === categorySlug)
        if (sub) return sub.id
      }
    }
    return undefined
  }, [categories, categorySlug])

  // Extract filters from URL
  const q = searchParams.get('q') || ''
  const language = searchParams.get('language') || ''
  const format = searchParams.get('format') || ''
  const priceRange = searchParams.get('priceRange') || ''
  const publisherId = searchParams.get('publisherId') || ''
  const sort = searchParams.get('sort') || 'RELEVANCE'
  const page = parseInt(searchParams.get('page') || '0', 10)

  // Parse price range
  let minPrice: number | undefined
  let maxPrice: number | undefined
  if (priceRange) {
    const [min, max] = priceRange.split('-')
    if (min) minPrice = parseFloat(min)
    if (max) maxPrice = parseFloat(max)
  }

  // Fetch books
  const { data: bookPage, isLoading } = useQuery({
    queryKey: [
      'books',
      { q, activeCategoryId, publisherId, language, format, minPrice, maxPrice, sort, page },
    ],
    queryFn: () =>
      catalogApi.getBooks({
        q: q || undefined,
        categoryId: activeCategoryId,
        publisherId: publisherId ? parseInt(publisherId, 10) : undefined,
        language: language || undefined,
        format: format || undefined,
        minPrice,
        maxPrice,
        sort,
        page,
        size: 12,
      }),
  })

  const currentFilters: FilterState = {
    q,
    language,
    format,
    priceRange,
    publisherId,
    sort,
  }

  const handleFilterChange = (newFilters: FilterState) => {
    const params = new URLSearchParams()
    if (newFilters.q) params.set('q', newFilters.q)
    if (newFilters.language) params.set('language', newFilters.language)
    if (newFilters.format) params.set('format', newFilters.format)
    if (newFilters.priceRange) params.set('priceRange', newFilters.priceRange)
    if (newFilters.publisherId) params.set('publisherId', newFilters.publisherId)
    if (newFilters.sort && newFilters.sort !== 'RELEVANCE') params.set('sort', newFilters.sort)
    params.set('page', '0') // reset page
    setSearchParams(params)
  }

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams)
    params.set('page', String(newPage))
    setSearchParams(params)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const clearFilter = (key: string) => {
    const params = new URLSearchParams(searchParams)
    params.delete(key)
    params.set('page', '0')
    setSearchParams(params)
  }

  const clearAllFilters = () => {
    setSearchParams({})
  }

  const activeChips = []
  if (q) activeChips.push({ key: 'q', label: `Search: "${q}"` })
  if (language) activeChips.push({ key: 'language', label: `Language: ${language}` })
  if (format) activeChips.push({ key: 'format', label: `Format: ${format}` })
  if (priceRange) activeChips.push({ key: 'priceRange', label: `Price: ${priceRange}` })
  if (publisherId) {
    const pub = publishers.find(p => String(p.id) === publisherId)
    activeChips.push({ key: 'publisherId', label: `Publisher: ${pub?.name || publisherId}` })
  }

  return (
    <div className="flex gap-6">
      {/* Category Sidebar */}
      <Sidebar categories={categories} activeSlug={categorySlug} className="hidden lg:block" />

      {/* Main Content */}
      <div className="flex-1 min-w-0">
        {/* Filter Row */}
        <div className="mb-4">
          <FilterRow
            filters={currentFilters}
            onChange={handleFilterChange}
            showPublisherFilter={true}
            publishers={publishers}
          />
        </div>

        {/* Active Filter Chips & Result Count */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4 text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            {activeChips.map(chip => (
              <span
                key={chip.key}
                className="inline-flex items-center gap-1 bg-surface-raised border border-border px-2 py-0.5 rounded text-text-primary"
              >
                <span>{chip.label}</span>
                <button
                  onClick={() => clearFilter(chip.key)}
                  className="hover:text-red-400 p-0.5"
                  aria-label={`Remove filter ${chip.label}`}
                >
                  ✕
                </button>
              </span>
            ))}
            {activeChips.length > 0 && (
              <button
                onClick={clearAllFilters}
                className="text-accent hover:underline ml-1 font-medium"
              >
                Clear all
              </button>
            )}
          </div>

          <div className="text-text-muted">
            {bookPage ? (
              <span>
                Showing {bookPage.content.length > 0 ? page * 12 + 1 : 0}–
                {Math.min((page + 1) * 12, bookPage.totalElements)} of {bookPage.totalElements} results
              </span>
            ) : null}
          </div>
        </div>

        {/* Book Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div key={idx} className="h-48 rounded bg-surface-raised animate-pulse border border-border" />
            ))}
          </div>
        ) : bookPage?.content && bookPage.content.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {bookPage.content.map(book => (
                <BookCard
                  key={book.id}
                  book={book}
                  onAddToCart={id => addItem(id, 1)}
                />
              ))}
            </div>

            {/* Pagination */}
            {bookPage.totalPages > 1 && (
              <div className="flex items-center justify-center space-x-2 mt-8 pt-4 border-t border-border">
                <button
                  disabled={page <= 0}
                  onClick={() => handlePageChange(page - 1)}
                  className="px-3 py-1.5 rounded bg-surface border border-border text-xs text-text-primary hover:bg-surface-raised disabled:opacity-40 disabled:hover:bg-surface transition-colors"
                >
                  Previous
                </button>

                {Array.from({ length: bookPage.totalPages }).map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => handlePageChange(idx)}
                    className={`w-8 h-8 rounded text-xs font-medium border transition-colors ${
                      page === idx
                        ? 'bg-accent border-accent text-white font-bold'
                        : 'bg-surface border-border text-text-muted hover:text-text-primary hover:bg-surface-raised'
                    }`}
                  >
                    {idx + 1}
                  </button>
                ))}

                <button
                  disabled={page >= bookPage.totalPages - 1}
                  onClick={() => handlePageChange(page + 1)}
                  className="px-3 py-1.5 rounded bg-surface border border-border text-xs text-text-primary hover:bg-surface-raised disabled:opacity-40 disabled:hover:bg-surface transition-colors"
                >
                  Next
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-16 bg-surface rounded border border-border">
            <svg
              className="w-12 h-12 text-text-muted mx-auto mb-3 opacity-50"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
              />
            </svg>
            <h3 className="text-base font-semibold text-text-primary">No books found</h3>
            <p className="text-xs text-text-muted mt-1 max-w-sm mx-auto">
              We couldn't find any books matching your current filters. Try clearing some filters or searching for something else.
            </p>
            <button
              onClick={clearAllFilters}
              className="mt-4 px-4 py-2 rounded bg-accent text-white text-xs font-semibold hover:bg-accent-hover transition-colors"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
