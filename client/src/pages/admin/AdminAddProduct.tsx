import { FormEvent, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { createProduct } from '../../store/slices/productSlice';
import { fetchCategories } from '../../store/slices/categorySlice';
import ProductImageUploader from '../../components/admin/ProductImageUploader';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';

const AdminAddProduct = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { loading, error } = useAppSelector((state) => state.products);
  const { categories } = useAppSelector((state) => state.categories);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [price, setPrice] = useState(0);
  const [compareAtPrice, setCompareAtPrice] = useState(0);
  const [category, setCategory] = useState('');
  const [stock, setStock] = useState(0);
  const [sku, setSku] = useState('');
  const [weight, setWeight] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [usageInstructions, setUsageInstructions] = useState('');
  const [featured, setFeatured] = useState(false);
  const [isActive, setIsActive] = useState(true);
  const [images, setImages] = useState<string[]>([]);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name || !description || !price || !category) {
      return;
    }

    // Convert base64 strings to image objects format expected by backend
    const imageObjects = images.map(url => ({ url, altText: name }));

    const result = await dispatch(
      createProduct({
        name,
        description,
        shortDescription : shortDescription || undefined,
        price,
        compareAtPrice: compareAtPrice || undefined,
        category,
        stock,
        sku: sku || undefined,
        weight: weight || undefined,
        ingredients: ingredients || undefined,
        usageInstructions: usageInstructions || undefined,
        images: imageObjects,
        featured,
        isActive,
      })
    );

    if (createProduct.fulfilled.match(result)) {
      navigate('/admin/products');
    }
  };

  return (
    <section className="admin-page">
      <div className="admin-page-heading">
        <div>
          <p>Products</p>
          <h1>Add New Product</h1>
        </div>
        <button type="button" onClick={() => navigate('/admin/products')}>
          Cancel
        </button>
      </div>

      <div className="admin-form-section">
        <form className="admin-form" onSubmit={handleSubmit}>
          <h3 style={{ marginBottom: '1.5rem', fontSize: '1.125rem', fontWeight: 600 }}>
            Basic Information
          </h3>

          <Input
            label="Product Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            placeholder="e.g., Herbal Hair Oil"
          />

          <label>
            Short Description
            <textarea
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              placeholder="Brief product description (1-2 sentences)"
              rows={2}
            />
          </label>

          <label>
            Full Description
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              placeholder="Detailed product description"
              rows={4}
            />
          </label>

          <label>
            Category
            <select value={category} onChange={(e) => setCategory(e.target.value)} required>
              <option value="">Select category</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </label>

          <h3 style={{ marginTop: '2rem', marginBottom: '1.5rem', fontSize: '1.125rem', fontWeight: 600 }}>
            Pricing
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <Input
              label="Price (₹)"
              type="number"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              required
              min="0"
              step="0.01"
            />

            <Input
              label="Compare At Price (₹)"
              type="number"
              value={compareAtPrice}
              onChange={(e) => setCompareAtPrice(Number(e.target.value))}
              min="0"
              step="0.01"
              placeholder="Optional - for showing discounts"
            />
          </div>

          <h3 style={{ marginTop: '2rem', marginBottom: '1.5rem', fontSize: '1.125rem', fontWeight: 600 }}>
            Inventory
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <Input
              label="SKU"
              value={sku}
              onChange={(e) => setSku(e.target.value)}
              placeholder="Product SKU code"
            />

            <Input
              label="Stock Quantity"
              type="number"
              value={stock}
              onChange={(e) => setStock(Number(e.target.value))}
              required
              min="0"
            />
          </div>

          <Input
            label="Weight / Volume"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="e.g., 100 ml, 250 g"
          />

          <h3 style={{ marginTop: '2rem', marginBottom: '1.5rem', fontSize: '1.125rem', fontWeight: 600 }}>
            Product Details
          </h3>

          <label>
            Ingredients
            <textarea
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
              placeholder="List product ingredients"
              rows={3}
            />
          </label>

          <label>
            Usage Instructions
            <textarea
              value={usageInstructions}
              onChange={(e) => setUsageInstructions(e.target.value)}
              placeholder="How to use this product"
              rows={3}
            />
          </label>

          <h3 style={{ marginTop: '2rem', marginBottom: '1.5rem', fontSize: '1.125rem', fontWeight: 600 }}>
            Product Images
          </h3>

          <ProductImageUploader images={images} onImagesChange={setImages} />

          <h3 style={{ marginTop: '2rem', marginBottom: '1.5rem', fontSize: '1.125rem', fontWeight: 600 }}>
            Settings
          </h3>

          <label style={{ display: 'flex', alignItems: 'center' }}>
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              style={{ marginRight: '0.5rem' }}
            />
            Featured Product
          </label>

          <label style={{ display: 'flex', alignItems: 'center' }}>
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              style={{ marginRight: '0.5rem' }}
            />
            Active (Visible to customers)
          </label>

          {error && <p className="error-message">{error}</p>}

          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
            <Button type="submit" variant="primary" disabled={loading}>
              {loading ? 'Creating...' : 'Create Product'}
            </Button>
            <Button type="button" variant="secondary" onClick={() => navigate('/admin/products')}>
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default AdminAddProduct;
