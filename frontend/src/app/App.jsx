import { Route, Routes } from 'react-router-dom'
import CategoryDeletePage from '@/features/admin/pages/categories/CategoryDeletePage'
import CategoryFormPage from '@/features/admin/pages/categories/CategoryFormPage'
import CategoryListPage from '@/features/admin/pages/categories/CategoryListPage'
import DashboardPage from '@/features/admin/pages/DashboardPage'
import MessageDeletePage from '@/features/admin/pages/messages/MessageDeletePage'
import MessageDetailPage from '@/features/admin/pages/messages/MessageDetailPage'
import MessageListPage from '@/features/admin/pages/messages/MessageListPage'
import AdminOrderDetailPage from '@/features/admin/pages/orders/OrderDetailPage'
import AdminOrderListPage from '@/features/admin/pages/orders/OrderListPage'
import ProductDeletePage from '@/features/admin/pages/products/ProductDeletePage'
import ProductFormPage from '@/features/admin/pages/products/ProductFormPage'
import ProductListPage from '@/features/admin/pages/products/ProductListPage'
import LoginPage from '@/features/auth/pages/LoginPage'
import RegisterPage from '@/features/auth/pages/RegisterPage'
import RequireAuth from '@/features/auth/RequireAuth'
import CartPage from '@/features/cart/pages/CartPage'
import CataloguePage from '@/features/catalog/pages/CataloguePage'
import CategoryPage from '@/features/catalog/pages/CategoryPage'
import ProductPage from '@/features/catalog/pages/ProductPage'
import FavoritesPage from '@/features/favorites/pages/FavoritesPage'
import HomePage from '@/features/home/HomePage'
import CheckoutPage from '@/features/orders/pages/CheckoutPage'
import ConfirmationPage from '@/features/orders/pages/ConfirmationPage'
import OrdersPage from '@/features/orders/pages/OrdersPage'
import AdminLayout from '@/layouts/AdminLayout'
import PublicLayout from '@/layouts/PublicLayout'
import { IS_SHOWCASE } from '@/showcase/isShowcase'
import NotFoundPage from './NotFoundPage'
import ScrollToTop from './ScrollToTop'

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route index element={<HomePage />} />
          <Route path="catalogue" element={<CataloguePage />} />
          <Route path="produit/:slug" element={<ProductPage />} />
          {!IS_SHOWCASE && (
            <>
              <Route path="compte/connexion" element={<LoginPage />} />
              <Route path="compte/inscription" element={<RegisterPage />} />
              <Route element={<RequireAuth />}>
                <Route path="favoris" element={<FavoritesPage />} />
                <Route path="panier" element={<CartPage />} />
                <Route path="commander" element={<CheckoutPage />} />
                <Route path="commande/:orderId/confirmation" element={<ConfirmationPage />} />
                <Route path="mes-commandes" element={<OrdersPage />} />
              </Route>
            </>
          )}

          <Route path=":slug" element={<CategoryPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        {!IS_SHOWCASE && (
          <Route path="gestion" element={<RequireAuth adminOnly />}>
            <Route element={<AdminLayout />}>
              <Route index element={<DashboardPage />} />
              <Route path="produits" element={<ProductListPage />} />
              <Route path="produits/nouveau" element={<ProductFormPage key="new" />} />
              <Route path="produits/:id/modifier" element={<ProductFormPage key="edit" />} />
              <Route path="produits/:id/supprimer" element={<ProductDeletePage />} />
              <Route path="categories" element={<CategoryListPage />} />
              <Route path="categories/nouvelle" element={<CategoryFormPage key="new" />} />
              <Route path="categories/:id/modifier" element={<CategoryFormPage key="edit" />} />
              <Route path="categories/:id/supprimer" element={<CategoryDeletePage />} />
              <Route path="commandes" element={<AdminOrderListPage />} />
              <Route path="commandes/:id" element={<AdminOrderDetailPage />} />
              <Route path="messages" element={<MessageListPage />} />
              <Route path="messages/:id" element={<MessageDetailPage />} />
              <Route path="messages/:id/supprimer" element={<MessageDeletePage />} />
            </Route>
          </Route>
        )}
      </Routes>
    </>
  )
}
