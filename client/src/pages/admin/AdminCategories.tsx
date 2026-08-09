import { FormEvent, useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { createCategory, deleteCategory, fetchCategories } from '../../store/slices/categorySlice';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';

const AdminCategories = () => {
  const dispatch = useAppDispatch();
  const { categories, loading, error } = useAppSelector((state) => state.categories);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    if (!name) return;
    await dispatch(createCategory({ name, description }));
    setName('');
    setDescription('');
  };

  const handleDelete = async (id: string) => {
    await dispatch(deleteCategory(id));
  };

  return (
    <div>
      <h2>Manage Categories</h2>
      <section className="admin-section admin-form-section">
        <h3>Add New Category</h3>
        <form className="admin-form" onSubmit={handleCreate}>
          <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <Input label="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
          <Button type="submit" variant="primary" disabled={loading}>
            {loading ? 'Saving...' : 'Add Category'}
          </Button>
          {error && <p className="error-message">{error}</p>}
        </form>
      </section>

      <section className="admin-section">
        <h3>Existing Categories</h3>
        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Description</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((category) => (
                <tr key={category._id}>
                  <td>{category.name}</td>
                  <td>{category.description || '-'}</td>
                  <td>
                    <Button type="button" variant="danger" onClick={() => handleDelete(category._id)}>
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

export default AdminCategories;
