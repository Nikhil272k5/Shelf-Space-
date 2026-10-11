import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { useCart } from '@/context/CartContext'
import { useTheme } from '@/context/ThemeContext'

export const Header: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuth()
  const { itemCount } = useCart()
  const { theme, toggleTheme } = useTheme()
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (!target.closest('#user-menu-button') && !target.closest('#user-dropdown')) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [])

  const handleLogout = async () => {
    setDropdownOpen(false)
    await logout()
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-surface/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center space-x-6">
          <Link to="/" className="flex items-center space-x-2.5">
            <div className="w-7 h-7 rounded bg-accent flex items-center justify-center text-white font-bold font-serif text-sm">
              SS
            </div>
            <span className="font-serif font-bold text-lg tracking-tight text-text-primary">
              ShelfSpace
            </span>
          </Link>

          {/* Navigation links */}
          <nav className="hidden md:flex items-center space-x-5 text-xs font-medium text-text-muted">
            <Link to="/catalogue" className="hover:text-text-primary transition-colors">
              Catalogue
            </Link>
            {isAuthenticated && (
              <>
                <Link to="/orders" className="hover:text-text-primary transition-colors">
                  My Orders
                </Link>
                <Link to="/wishlist" className="hover:text-text-primary transition-colors">
                  My Wishlist
                </Link>
                <Link to="/writers" className="hover:text-text-primary transition-colors">
                  My Writers
                </Link>
              </>
            )}
          </nav>
        </div>

        {/* Right actions */}
        <div className="flex items-center space-x-3">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-1.5 rounded text-text-muted hover:text-text-primary hover:bg-surface-raised transition-colors"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                />
              </svg>
            )}
          </button>

          {/* Cart Icon */}
          <Link
            to="/cart"
            className="relative p-1.5 rounded text-text-muted hover:text-text-primary hover:bg-surface-raised transition-colors"
            aria-label={`Shopping cart with ${itemCount} items`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 min-w-[16px] px-1 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-white">
                {itemCount}
              </span>
            )}
          </Link>

          {/* Account Dropdown */}
          {isAuthenticated && user ? (
            <div className="relative">
              <button
                id="user-menu-button"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center space-x-2 text-xs font-medium text-text-primary bg-surface-raised px-2.5 py-1.5 rounded border border-border hover:border-accent transition-colors"
              >
                <div className="w-5 h-5 rounded-full bg-accent text-white flex items-center justify-center text-[10px] font-bold">
                  {user.firstName[0]}
                </div>
                <span className="max-w-[100px] truncate">{user.firstName}</span>
                <svg className="w-3.5 h-3.5 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {dropdownOpen && (
                <div
                  id="user-dropdown"
                  className="absolute right-0 mt-2 w-52 rounded-md bg-surface border border-border shadow-xl py-1 z-50 text-xs animate-in fade-in duration-100"
                >
                  <div className="px-3 py-2 border-b border-border">
                    <p className="font-semibold text-text-primary">{user.firstName} {user.lastName}</p>
                    <p className="text-[11px] text-text-muted truncate">{user.email}</p>
                    <div className="mt-1 flex items-center text-[11px] text-accent">
                      <span>Points: {user.giftPoints || 0}</span>
                    </div>
                  </div>

                  <Link
                    to="/orders"
                    onClick={() => setDropdownOpen(false)}
                    className="block px-3 py-2 text-text-muted hover:text-text-primary hover:bg-surface-raised transition-colors"
                  >
                    My Orders
                  </Link>
                  <Link
                    to="/wishlist"
                    onClick={() => setDropdownOpen(false)}
                    className="block px-3 py-2 text-text-muted hover:text-text-primary hover:bg-surface-raised transition-colors"
                  >
                    My Wishlist
                  </Link>
                  <Link
                    to="/writers"
                    onClick={() => setDropdownOpen(false)}
                    className="block px-3 py-2 text-text-muted hover:text-text-primary hover:bg-surface-raised transition-colors"
                  >
                    My Writers
                  </Link>

                  <div className="border-t border-border mt-1">
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-3 py-2 text-red-400 hover:bg-surface-raised transition-colors"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="text-xs font-semibold px-3 py-1.5 rounded bg-accent hover:bg-accent-hover text-white transition-colors"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
