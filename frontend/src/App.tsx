import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AuthProvider } from '@/context/AuthContext'
import { CartProvider } from '@/context/CartContext'
import { ThemeProvider } from '@/context/ThemeContext'
import MainLayout from '@/layouts/MainLayout'
import HomePage from '@/features/home/HomePage'
import CataloguePage from '@/features/catalogue/CataloguePage'
import ProductDetailPage from '@/features/product/ProductDetailPage'
import CartPage from '@/features/cart/CartPage'
import PaymentPage from '@/features/payment/PaymentPage'
import OrderSuccessPage from '@/features/order/OrderSuccessPage'
import MyOrdersPage from '@/features/order/MyOrdersPage'
import WishlistPage from '@/features/wishlist/WishlistPage'
import MyWritersPage from '@/features/writers/MyWritersPage'
import LoginPage from '@/features/auth/LoginPage'
import NotFoundPage from '@/features/common/NotFoundPage'
import ProtectedRoute from '@/components/ProtectedRoute'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 2,
      retry: 1,
    },
  },
})

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <CartProvider>
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<MainLayout />}>
                  <Route index element={<HomePage />} />
                  <Route path="catalogue" element={<CataloguePage />} />
                  <Route path="catalogue/:categorySlug" element={<CataloguePage />} />
                  <Route path="books/:slug" element={<ProductDetailPage />} />
                  <Route path="cart" element={<CartPage />} />
                  <Route path="login" element={<LoginPage />} />
                  <Route
                    path="payment/:orderNumber"
                    element={
                      <ProtectedRoute>
                        <PaymentPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="orders/success/:orderNumber"
                    element={
                      <ProtectedRoute>
                        <OrderSuccessPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="orders"
                    element={
                      <ProtectedRoute>
                        <MyOrdersPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="my-orders"
                    element={
                      <ProtectedRoute>
                        <MyOrdersPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="wishlist"
                    element={
                      <ProtectedRoute>
                        <WishlistPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="writers"
                    element={
                      <ProtectedRoute>
                        <MyWritersPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route path="*" element={<NotFoundPage />} />
                </Route>
              </Routes>
            </BrowserRouter>
          </CartProvider>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  )
}
