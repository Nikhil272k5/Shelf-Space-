import React from 'react'

export interface FilterState {
  q: string
  language: string
  format: string
  priceRange: string
  sort: string
  publisherId?: string
}

interface FilterRowProps {
  filters: FilterState
  onChange: (newFilters: FilterState) => void
  showPublisherFilter?: boolean
  publishers?: Array<{ id: number; name: string }>
}

export const FilterRow: React.FC<FilterRowProps> = ({
  filters,
  onChange,
  showPublisherFilter = false,
  publishers = [],
}) => {
  const handleChange = (key: keyof FilterState, value: string) => {
    onChange({
      ...filters,
      [key]: value,
    })
  }

  return (
    <div className="bg-surface p-3 rounded border border-border flex flex-wrap items-center gap-3">
      {/* Search Input */}
      <div className="relative flex-grow min-w-[200px]">
        <input
          type="text"
          value={filters.q}
          onChange={e => handleChange('q', e.target.value)}
          placeholder="Search by title, author, description..."
          className="w-full bg-surface-raised border border-border rounded pl-8 pr-3 py-1.5 text-xs text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none transition-colors"
        />
        <svg
          className="w-4 h-4 text-text-muted absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>

      {/* Language */}
      <select
        value={filters.language}
        onChange={e => handleChange('language', e.target.value)}
        className="bg-surface-raised border border-border rounded px-2.5 py-1.5 text-xs text-text-primary focus:border-accent focus:outline-none"
        aria-label="Filter by Language"
      >
        <option value="">Language: All</option>
        <option value="English">English</option>
        <option value="Hindi">Hindi</option>
        <option value="Tamil">Tamil</option>
        <option value="French">French</option>
      </select>

      {/* Format */}
      <select
        value={filters.format}
        onChange={e => handleChange('format', e.target.value)}
        className="bg-surface-raised border border-border rounded px-2.5 py-1.5 text-xs text-text-primary focus:border-accent focus:outline-none"
        aria-label="Filter by Format"
      >
        <option value="">Format: All</option>
        <option value="PAPERBACK">Paperback</option>
        <option value="HARDCOVER">Hardcover</option>
        <option value="EBOOK">eBook</option>
      </select>

      {/* Price Range */}
      <select
        value={filters.priceRange}
        onChange={e => handleChange('priceRange', e.target.value)}
        className="bg-surface-raised border border-border rounded px-2.5 py-1.5 text-xs text-text-primary focus:border-accent focus:outline-none"
        aria-label="Filter by Price"
      >
        <option value="">Price: All</option>
        <option value="0-300">Under ₹300</option>
        <option value="300-600">₹300 - ₹600</option>
        <option value="600-1000">₹600 - ₹1000</option>
        <option value="1000-">Above ₹1000</option>
      </select>

      {/* Publisher Filter if needed */}
      {showPublisherFilter && publishers.length > 0 && (
        <select
          value={filters.publisherId || ''}
          onChange={e => handleChange('publisherId', e.target.value)}
          className="bg-surface-raised border border-border rounded px-2.5 py-1.5 text-xs text-text-primary focus:border-accent focus:outline-none"
          aria-label="Filter by Publisher"
        >
          <option value="">Publisher: All</option>
          {publishers.map(pub => (
            <option key={pub.id} value={pub.id}>
              {pub.name}
            </option>
          ))}
        </select>
      )}

      {/* Sort By */}
      <select
        value={filters.sort}
        onChange={e => handleChange('sort', e.target.value)}
        className="bg-surface-raised border border-border rounded px-2.5 py-1.5 text-xs text-text-primary focus:border-accent focus:outline-none ml-auto"
        aria-label="Sort books by"
      >
        <option value="RELEVANCE">Sort: Relevance</option>
        <option value="PRICE_ASC">Price: Low to High</option>
        <option value="PRICE_DESC">Price: High to Low</option>
        <option value="RATING">Highest Rated</option>
        <option value="NEWEST">Newest Arrivals</option>
      </select>
    </div>
  )
}
