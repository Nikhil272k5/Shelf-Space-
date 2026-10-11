import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { CategorySummary } from '@/types'

interface SidebarProps {
  categories: CategorySummary[]
  activeSlug?: string
  className?: string
}

export const Sidebar: React.FC<SidebarProps> = ({
  categories,
  activeSlug,
  className = '',
}) => {
  const location = useLocation()
  const isAllActive = location.pathname === '/catalogue' && !activeSlug

  return (
    <aside className={`w-48 flex-shrink-0 ${className}`}>
      <div className="sticky top-20 bg-surface rounded border border-border p-3">
        <h3 className="label-field px-2 mb-2 text-text-muted">Categories</h3>
        <nav className="space-y-0.5 text-xs">
          <Link
            to="/catalogue"
            className={`block px-2.5 py-1.5 rounded transition-colors font-medium ${
              isAllActive
                ? 'bg-accent text-white font-semibold'
                : 'text-text-muted hover:text-text-primary hover:bg-surface-raised'
            }`}
          >
            All Books
          </Link>

          {categories.map(parent => (
            <div key={parent.id} className="pt-2">
              <span className="block px-2.5 py-1 text-[11px] font-semibold text-text-muted uppercase tracking-wider">
                {parent.name}
              </span>
              {parent.children && parent.children.length > 0 ? (
                <div className="ml-1 space-y-0.5 mt-0.5 border-l border-border pl-1.5">
                  {parent.children.map(child => {
                    const isSelected = activeSlug === child.slug
                    return (
                      <Link
                        key={child.id}
                        to={`/catalogue/${child.slug}`}
                        className={`block px-2 py-1 rounded transition-colors text-[11.5px] ${
                          isSelected
                            ? 'bg-accent text-white font-medium'
                            : 'text-text-muted hover:text-text-primary hover:bg-surface-raised'
                        }`}
                      >
                        {child.name}
                      </Link>
                    )
                  })}
                </div>
              ) : (
                <Link
                  to={`/catalogue/${parent.slug}`}
                  className={`block px-2.5 py-1 rounded transition-colors ${
                    activeSlug === parent.slug
                      ? 'bg-accent text-white font-semibold'
                      : 'text-text-muted hover:text-text-primary hover:bg-surface-raised'
                  }`}
                >
                  {parent.name}
                </Link>
              )}
            </div>
          ))}
        </nav>
      </div>
    </aside>
  )
}
