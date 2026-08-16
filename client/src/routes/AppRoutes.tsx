import { Routes, Route } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import HomePage from '../pages/HomePage';
import ProductsPage from '../pages/ProductsPage';
import ProductDetailPage from '../pages/ProductDetailPage';
import CartPage from '../pages/CartPage';
import CheckoutPage from '../pages/CheckoutPage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import ForgotPasswordPage from '../pages/ForgotPasswordPage';
import OAuthCallbackPage from '../pages/OAuthCallbackPage';
import ProfilePage from '../pages/ProfilePage';
import OrderHistoryPage from '../pages/OrderHistoryPage';
import AdminDashboard from '../pages/admin/AdminDashboard';
import AdminProducts from '../pages/admin/AdminProducts';
import AdminAddProduct from '../pages/admin/AdminAddProduct';
import AdminCategories from '../pages/admin/AdminCategories';
import AdminOrders from '../pages/admin/AdminOrders';
import AdminOrderDetails from '../pages/admin/AdminOrderDetails';
import AdminInventory from '../pages/admin/AdminInventory';
import AdminCustomers from '../pages/admin/AdminCustomers';
import AdminSettings from '../pages/admin/AdminSettings';
import AdminLayout from '../components/admin/AdminLayout';
import AdminLogin from '../pages/admin/AdminLogin';

const AppRoutes = () => (
  <Routes>
    {/* Customer Routes with Header/Footer */}
    <Route path="/" element={<Layout />}>
      <Route index element={<HomePage />} />

      <Route path="products" element={<ProductsPage />} />
      <Route path="products/:slug" element={<ProductDetailPage />} />

      <Route path="cart" element={<CartPage />} />
      <Route path="checkout" element={<CheckoutPage />} />

      <Route path="login" element={<LoginPage />} />
      <Route path="register" element={<RegisterPage />} />
      <Route path="forgot-password" element={<ForgotPasswordPage />} />
      <Route path="auth/callback" element={<OAuthCallbackPage />} />

      <Route path="profile" element={<ProfilePage />} />
      <Route path="orders" element={<OrderHistoryPage />} />
    </Route>

    {/* Admin Routes - Completely separate from customer layout */}
    <Route path="admin/login" element={<AdminLogin />} />
    <Route path="admin" element={<AdminLayout />}>
      <Route index element={<AdminDashboard />} />
      <Route path="dashboard" element={<AdminDashboard />} />
      <Route path="products" element={<AdminProducts />} />
      <Route path="products/new" element={<AdminAddProduct />} />
      <Route path="categories" element={<AdminCategories />} />
      <Route path="orders" element={<AdminOrders />} />
      <Route path="orders/:id" element={<AdminOrderDetails />} />
      <Route path="inventory" element={<AdminInventory />} />
      <Route path="customers" element={<AdminCustomers />} />
      <Route path="settings" element={<AdminSettings />} />
    </Route>
  </Routes>
);

export default AppRoutes;
