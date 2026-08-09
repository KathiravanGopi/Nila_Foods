import { FormEvent, useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import {
  createProduct,
  deleteProduct,
  fetchAdminProducts,
} from '../../store/slices/productSlice';
import { fetchCategories } from '../../store/slices/categorySlice';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';

const AdminProducts = () => {
  const dispatch = useAppDispatch();
  const { adminProducts, loading, error } = useAppSelector((state) => state.products);
  const { categories } = useAppSelector((state) => state.categories);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState(0);
  const [category, setCategory] = useState('');
  const [stock, setStock] = useState(0);
  const [featured, setFeatured] = useState(false);
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    dispatch(fetchAdminProducts());
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleAddProduct = async (e: FormEvent) => {
    e.preventDefault();
    if (!name || !description || !price || !category) return;

    await dispatch(
      createProduct({
        name,
        description,
        price,
        category,
        stock,
        featured,
        isActive,
      })
    );

    setName('');
    setDescription('');
    setPrice(0);
    setCategory('');
    setStock(0);
    setFeatured(false);
    setIsActive(true);
  };

  const handleDelete = async (id: string) => {
    await dispatch(deleteProduct(id));
  };

  return (
    <div>
      <h2>Manage Products</h2>
      <section className="admin-section admin-form-section">
        <h3>Add New Product</h3>
        <form className="admin-form" onSubmit={handleAddProduct}>
          <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <Input label="Description" value={description} onChange={(e) => setDescription(e.target.value)} required />
          <Input label="Price" type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} required />
          <label>
            Category
            <select value={category} onChange={(e) => setCategory(e.target.value)} required>
              <option value="">Select category</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>{cat.name}</option>
              ))}
            </select>
          </label>
          <Input label="Stock" type="number" value={stock} onChange={(e) => setStock(Number(e.target.value))} required />
          <label>
            <input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)} />
            Featured
          </label>
          <label>
            <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} />
            Active
          </label>
          <Button type="submit" variant="primary" disabled={loading}>
            {loading ? 'Saving...' : 'Add Product'}
          </Button>
          {error && <p className="error-message">{error}</p>}
        </form>
      </section>

      <section className="admin-section">
        <h3>Existing Products</h3>
        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {adminProducts.map((product) => (
                <tr key={product._id}>
                  <td>{product.name}</td>
                  <td>{typeof product.category === 'string' ? product.category : product.category.name}</td>
                  <td>₹{product.price}</td>
                  <td>{product.stock}</td>
                  <td>{product.isActive ? 'Active' : 'Inactive'}</td>
                  <td>
                    <Button type="button" variant="danger" onClick={() => handleDelete(product._id)}>
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default AdminProducts;
