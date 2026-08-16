import { useEffect, useState } from 'react';
import api from '../../services/api';
import { useAppSelector } from '../../store/hooks';
import { Product } from '../../types';

interface InventoryProduct extends Product {
  _id: string;
  name: string;
  stock: number;
  isActive: boolean;
}

const AdminInventory = () => {
  const [products, setProducts] = useState<InventoryProduct[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState<'all' | 'low' | 'out'>('all');
  const [updating, setUpdating] = useState<string | null>(null);
  const token = useAppSelector((state) => state.auth.token);

  const lowStockThreshold = 5;

  useEffect(() => {
    fetchInventory();
  }, []);

  const fetchInventory = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.get<{ success: boolean; data: InventoryProduct[] }>(
        '/admin/inventory',
        token ?? undefined
      );
      setProducts(data.data);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const updateStock = async (productId: string, newStock: number) => {
    if (newStock < 0) return;
    setUpdating(productId);
    try {
      await api.put(`/products/${productId}`, { stock: newStock }, token ?? undefined);
      setProducts((prev) =>
        prev.map((p) => (p._id === productId ? { ...p, stock: newStock } : p))
      );
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setUpdating(null);
    }
  };

  const filteredProducts = products.filter((p) => {
    if (filter === 'out') return p.stock === 0;
    if (filter === 'low') return p.stock > 0 && p.stock <= lowStockThreshold;
    return true;
  });

  const outOfStock = products.filter((p) => p.stock === 0).length;
  const lowStock = products.filter((p) => p.stock > 0 && p.stock <= lowStockThreshold).length;
  const inStock = products.filter((p) => p.stock > lowStockThreshold).length;

  if (loading && products.length === 0) {
    return <div className="admin-state">Loading inventory...</div>;
  }

  if (error && products.length === 0) {
    return (
      <div className="admin-state">
        {error}
        <button onClick={fetchInventory}>Retry</button>
      </div>
    );
  }

  return (
    <section className="admin-page">
      <div className="admin-page-heading">
        <div>
          <p>Inventory</p>
          <h1>Stock Management</h1>
        </div>
      </div>

      <div className="admin-cards">
        <article>
          <span>In Stock</span>
          <strong>{inStock}</strong>
        </article>
        <article>
          <span>Low Stock</span>
          <strong style={{ color: '#fbbf24' }}>{lowStock}</strong>
        </article>
        <article>
          <span>Out of Stock</span>
          <strong style={{ color: '#f87171' }}>{outOfStock}</strong>
        </article>
      </div>

      <div style={{ marginBottom: '1.5rem', display: 'flex', gap: '0.75rem' }}>
        <button
          onClick={() => setFilter('all')}
          style={{
            padding: '0.5rem 1rem',
            background: filter === 'all' ? '#a7ff9b' : 'rgba(255, 255, 255, 0.1)',
            color: filter === 'all' ? '#071008' : '#fff',
            border: 'none',
            borderRadius: '0.5rem',
            fontWeight: 600,
            fontSize: '0.875rem',
            cursor: 'pointer',
          }}
        >
          All Products
        </button>
        <button
          onClick={() => setFilter('low')}
          style={{
            padding: '0.5rem 1rem',
            background: filter === 'low' ? '#a7ff9b' : 'rgba(255, 255, 255, 0.1)',
            color: filter === 'low' ? '#071008' : '#fff',
            border: 'none',
            borderRadius: '0.5rem',
            fontWeight: 600,
            fontSize: '0.875rem',
            cursor: 'pointer',
          }}
        >
          Low Stock ({lowStock})
        </button>
        <button
          onClick={() => setFilter('out')}
          style={{
            padding: '0.5rem 1rem',
            background: filter === 'out' ? '#a7ff9b' : 'rgba(255, 255, 255, 0.1)',
            color: filter === 'out' ? '#071008' : '#fff',
            border: 'none',
            borderRadius: '0.5rem',
            fontWeight: 600,
            fontSize: '0.875rem',
            cursor: 'pointer',
          }}
        >
          Out of Stock ({outOfStock})
        </button>
      </div>

      {error && <p className="error-message">{error}</p>}

      <div className="admin-panel">
        <div className="admin-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Current Stock</th>
                <th>Status</th>
                <th>Quick Update</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={5} style={{ textAlign: 'center', padding: '2rem', color: 'rgba(255,255,255,0.5)' }}>
                    No products found
                  </td>
                </tr>
              ) : (
                filteredProducts.map((product) => {
                  const category = typeof product.category === 'string' ? '' : product.category.name;
                  const stockStatus =
                    product.stock === 0 ? 'Out of Stock' : product.stock <= lowStockThreshold ? 'Low Stock' : 'In Stock';
                  const statusColor =
                    product.stock === 0 ? '#f87171' : product.stock <= lowStockThreshold ? '#fbbf24' : '#4ade80';

                  return (
                    <tr key={product._id}>
                      <td style={{ fontWeight: 550 }}>{product.name}</td>
                      <td style={{ color: 'rgba(255,255,255,0.7)' }}>{category}</td>
                      <td>
                        <span style={{ fontSize: '1.125rem', fontWeight: 600, color: statusColor }}>
                          {product.stock}
                        </span>
                      </td>
                      <td>
                        <span
                          style={{
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            color: statusColor,
                          }}
                        >
                          {stockStatus}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                          <button
                            onClick={() => updateStock(product._id, Math.max(0, product.stock - 1))}
                            disabled={updating === product._id || product.stock === 0}
                            style={{
                              padding: '0.375rem 0.75rem',
                              background: 'rgba(239, 68, 68, 0.2)',
                              border: '1px solid rgba(239, 68, 68, 0.4)',
                              borderRadius: '0.375rem',
                              color: '#fca5a5',
                              fontWeight: 600,
                              fontSize: '0.875rem',
                              cursor: product.stock === 0 ? 'not-allowed' : 'pointer',
                              opacity: product.stock === 0 ? 0.5 : 1,
                            }}
                          >
                            -
                          </button>
                          <input
                            type="number"
                            value={product.stock}
                            onChange={(e) => updateStock(product._id, Number(e.target.value))}
                            disabled={updating === product._id}
                            style={{
                              width: '70px',
                              padding: '0.375rem',
                              background: 'rgba(255, 255, 255, 0.05)',
                              border: '1px solid rgba(255, 255, 255, 0.14)',
                              borderRadius: '0.375rem',
                              color: 'white',
                              textAlign: 'center',
                              fontSize: '0.875rem',
                            }}
                            min="0"
                          />
                          <button
                            onClick={() => updateStock(product._id, product.stock + 1)}
                            disabled={updating === product._id}
                            style={{
                              padding: '0.375rem 0.75rem',
                              background: 'rgba(34, 197, 94, 0.2)',
                              border: '1px solid rgba(34, 197, 94, 0.4)',
                              borderRadius: '0.375rem',
                              color: '#86efac',
                              fontWeight: 600,
                              fontSize: '0.875rem',
                              cursor: 'pointer',
                            }}
                          >
                            +
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default AdminInventory;
