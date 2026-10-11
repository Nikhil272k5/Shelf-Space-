import React from 'react'

export const Footer: React.FC = () => {
  return (
    <footer className="mt-auto border-t border-border bg-surface text-text-muted py-8 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <div className="w-6 h-6 rounded bg-accent flex items-center justify-center text-white font-bold font-serif text-xs">
                SS
              </div>
              <span className="font-serif font-bold text-base tracking-tight text-text-primary">
                ShelfSpace
              </span>
            </div>
            <p className="text-text-muted text-[11px] leading-relaxed">
              Discover stories, explore ideas, and connect with thinkers across literature. Handpicked titles delivered with care.
            </p>
          </div>

          <div>
            <h4 className="label-field text-text-primary mb-3">Explore</h4>
            <ul className="space-y-2">
              <li><a href="/catalogue" className="hover:text-text-primary transition-colors">All Books</a></li>
              <li><a href="/catalogue/fiction" className="hover:text-text-primary transition-colors">Fiction</a></li>
              <li><a href="/catalogue/non-fiction" className="hover:text-text-primary transition-colors">Non-Fiction</a></li>
              <li><a href="/catalogue/science" className="hover:text-text-primary transition-colors">Science & Tech</a></li>
            </ul>
          </div>

          <div>
            <h4 className="label-field text-text-primary mb-3">Account & Orders</h4>
            <ul className="space-y-2">
              <li><a href="/orders" className="hover:text-text-primary transition-colors">Track Orders</a></li>
              <li><a href="/wishlist" className="hover:text-text-primary transition-colors">My Wishlist</a></li>
              <li><a href="/writers" className="hover:text-text-primary transition-colors">Followed Writers</a></li>
              <li><a href="/cart" className="hover:text-text-primary transition-colors">Shopping Cart</a></li>
            </ul>
          </div>

          <div>
            <h4 className="label-field text-text-primary mb-3">About ShelfSpace</h4>
            <p className="text-[11px] leading-relaxed">
              Curated e-commerce bookstore powered by Spring Boot and React. Open-source, fast, and secure.
            </p>
            <p className="mt-3 text-[11px]">
              Currency: <strong>INR (₹)</strong> • GST included
            </p>
          </div>
        </div>

        <div className="pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px]">
          <p>© {new Date().getFullYear()} ShelfSpace Inc. All rights reserved.</p>
          <div className="flex space-x-4">
            <span className="text-text-muted">Designed for avid readers</span>
            <span>•</span>
            <span className="text-text-muted">Secure Payments</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
