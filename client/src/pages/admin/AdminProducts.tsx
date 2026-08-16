import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import {
  deleteProduct,
  fetchAdminProducts,
} from '../../store/slices/productSlice';
import { fetchCategories } from '../../store/slices/categorySlice';
import { useConfirm } from '../../hooks/useConfirm';

const AdminProducts = () => {
  const dispatch = useAppDispatch();
  const { adminProducts, loading, error } = useAppSelector((state) => state.products);
  const { categories } = useAppSelector((state) => state.categories);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const { showConfirm, ConfirmDialog } = useConfirm();

  useEffect(() => {
    dispatch(fetchAdminProducts());
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleDelete = async (id: string, name: string) => {
    const confirmed = await showConfirm({
      title: 'Delete Product',
      message: `Are you sure you want to delete "${name}"? This action cannot be undone.`,
      confirmText: 'Delete',
      cancelText: 'Cancel',
    });

    if (confirmed) {
      await dispatch(deleteProduct(id));
    }
  };

  const filteredProducts = adminProducts.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = !categoryFilter || (typeof product.category === 'object' && product.category._id === categoryFilter);
    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'active' && product.isActive) ||
      (statusFilter === 'inactive' && !product.isActive);
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const activeCount = adminProducts.filter((p) => p.isActive).length;
  const inactiveCount = adminProducts.filter((p) => !p.isActive).length;
  const outOfStockCount = adminProducts.filter((p) => p.stock === 0).length;

  return (
    <>
      <ConfirmDialog />
      <section className="admin-page">
        <div className="admin-page-heading">
          <div>
            <p>Products</p>
            <h1>Product Management</h1>
          </div>
          <Link to="/admin/products/new">+ Add Product</Link>
        </div>

        <div className="admin-cards">
          <article>
            <span>Total Products</span>
            <strong>{adminProducts.length}</strong>
          </article>
          <article>
            <span>Active Products</span>
            <strong>{activeCount}</strong>
          </article>
          <article>
            <span>Inactive Products</span>
            <strong style={{ color: 'rgba(255,255,255,0.5)' }}>{inactiveCount}</strong>
          </article>
          <article>
            <span>Out of Stock</span>
            <strong style={{ color: '#f87171' }}>{outOfStockCount}</strong>
          </article>
        </div>

        <div style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              flex: '1 1 250px',
              padding: '0.75rem',
              background: 'rgba(255, 255, 255, 0.045)',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              borderRadius: '0.5rem',
              color: 'white',
              fontSize: '0.9375rem',
            }}
          />

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            style={{
              flex: '0 1 200px',
              padding: '0.75rem',
              background: 'rgba(255, 255, 255, 0.045)',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              borderRadius: '0.5rem',
              color: 'white',
              fontSize: '0.9375rem',
              cursor: 'pointer',
            }}
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat._id} value={cat._id}>
                {cat.name}
              </option>
            ))}
          </select>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              onClick={() => setStatusFilter('all')}
              style={{
                padding: '0.75rem 1rem',
                background: statusFilter === 'all' ? '#a7ff9b' : 'rgba(255, 255, 255, 0.1)',
                color: statusFilter === 'all' ? '#071008' : '#fff',
                border: 'none',
                borderRadius: '0.5rem',
                fontWeight: 600,
                fontSize: '0.875rem',
                cursor: 'pointer',
              }}
            >
              All
            </button>
            <button
              onClick={() => setStatusFilter('active')}
              style={{
                padding: '0.75rem 1rem',
                background: statusFilter === 'active' ? '#a7ff9b' : 'rgba(255, 255, 255, 0.1)',
                color: statusFilter === 'active' ? '#071008' : '#fff',
                border: 'none',
                borderRadius: '0.5rem',
                fontWeight: 600,
                fontSize: '0.875rem',
                cursor: 'pointer',
              }}
            >
              Active
            </button>
            <button
              onClick={() => setStatusFilter('inactive')}
              style={{
                padding: '0.75rem 1rem',
                background: statusFilter === 'inactive' ? '#a7ff9b' : 'rgba(255, 255, 255, 0.1)',
                color: statusFilter === 'inactive' ? '#071008' : '#fff',
                border: 'none',
                borderRadius: '0.5rem',
                fontWeight: 600,
                fontSize: '0.875rem',
                cursor: 'pointer',
              }}
            >
              Inactive
            </button>
          </div>
        </div>

        {error && <p className="error-message">{error}</p>}

        <div className="admin-panel">
          <div className="admin-table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Status</th>
                  <th>Featured</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading && filteredProducts.length === 0 ? (
                  <tr>
                    <td colSpan={7} style={{ textAlign: 'center', padding: '2rem', color: 'rgba(255,255,255,0.5)' }}>
                      Loading products...
                    </td>
                  </tr>
                ) : filteredProducts.length === 0 ? (
                  <tr>
                    <td colSpan={7} style={{ textAlign: 'center', padding: '2rem', color: 'rgba(255,255,255,0.5)' }}>
                      No products found
                    </td>
                  </tr>
                ) : (
                  filteredProducts.map((product) => (
                    <tr key={product._id}>
                      <td style={{ fontWeight: 550 }}>{product.name}</td>
                      <td style={{ color: 'rgba(255,255,255,0.7)' }}>
                        {typeof product.category === 'string' ? product.category : product.category.name}
                      </td>
                      <td>₹{product.price}</td>
                      <td>
                        <span
                          style={{
                            color: product.stock === 0 ? '#f87171' : product.stock < 5 ? '#fbbf24' : '#4ade80',
                            fontWeight: 600,
                          }}
                        >
                          {product.stock}
                        </span>
                      </td>
                      <td>
                        <span
                          style={{
                            padding: '0.25rem 0.75rem',
                            borderRadius: '9999px',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            background: product.isActive ? 'rgba(34, 197, 94, 0.15)' : 'rgba(107, 114, 128, 0.15)',
                            color: product.isActive ? '#4ade80' : '#9ca3af',
                          }}
                        >
                          {product.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td style={{ color: product.featured ? '#a7ff9b' : 'rgba(255,255,255,0.4)' }}>
                        {product.featured ? 'Yes' : 'No'}
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <button
                            type="button"
                            onClick={() => handleDelete(product._id, product.name)}
                            style={{
                              padding: '0.375rem 0.75rem',
                              background: 'rgba(239, 68, 68, 0.2)',
                              border: '1px solid rgba(239, 68, 68, 0.4)',
                              borderRadius: '0.375rem',
                              color: '#fca5a5',
                              fontWeight: 600,
                              fontSize: '0.8125rem',
                              cursor: 'pointer',
                            }}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
};

export default AdminProducts;
