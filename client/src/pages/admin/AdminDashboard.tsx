import { useEffect } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import Sidebar from '../../components/layout/Sidebar';
import useAuth from '../../hooks/useAuth';
import { fetchAdminProducts } from '../../store/slices/productSlice';
import { fetchAllOrders } from '../../store/slices/orderSlice';
import { fetchCategories } from '../../store/slices/categorySlice';

const AdminDashboard = () => {
  const { isAdmin } = useAuth();
  const dispatch = useAppDispatch();
  const { adminProducts } = useAppSelector((state) => state.products);
  const { orders } = useAppSelector((state) => state.orders);
  const { categories } = useAppSelector((state) => state.categories);

  useEffect(() => {
    if (isAdmin) {
      dispatch(fetchAdminProducts());
      dispatch(fetchAllOrders());
      dispatch(fetchCategories());
    }
  }, [dispatch, isAdmin]);

  if (!isAdmin) return <Navigate to="/" />;

  return (
    <div className="admin-layout">
      <Sidebar />
      <div className="admin-content">
        <h1 className="page-title">Admin Dashboard</h1>
        <div className="admin-summary-cards">
          <div className="summary-card">
            <h3>Products</h3>
            <p>{adminProducts.length}</p>
          </div>
          <div className="summary-card">
            <h3>Categories</h3>
            <p>{categories.length}</p>
          </div>
          <div className="summary-card">
            <h3>Orders</h3>
            <p>{orders.length}</p>
          </div>
        </div>
        <p>Use the sidebar to manage products, categories, and orders.</p>
        <Outlet />
      </div>
    </div>
  );
};

export default AdminDashboard;
