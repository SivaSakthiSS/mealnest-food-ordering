import { useEffect, useState } from 'react';
import axiosClient from '../../api/axiosClient';

const emptyForm = {
  name: '',
  description: '',
  price: '',
  imageUrl: '',
  categoryId: '1',
  available: true
};

export default function AdminFoodsPage() {
  const [foods, setFoods] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  const loadFoods = async () => {
    try {
      const res = await axiosClient.get('/foods');
      setFoods(res.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load food items from backend.');
    }
  };

  useEffect(() => {
    loadFoods();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        categoryId: Number(form.categoryId)
      };
      if (editingId) {
        await axiosClient.put(`/admin/foods/${editingId}`, payload);
      } else {
        await axiosClient.post('/admin/foods', payload);
      }
      setForm(emptyForm);
      setEditingId(null);
      loadFoods();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save food item.');
    }
  };

  const handleEdit = (food) => {
    setEditingId(food.id);
    setForm({
      name: food.name,
      description: food.description || '',
      price: String(food.price),
      imageUrl: food.imageUrl || '',
      categoryId: String(food.categoryId || 1),
      available: food.available
    });
  };

  const handleDelete = async (id) => {
    try {
      await axiosClient.delete(`/admin/foods/${id}`);
      loadFoods();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete food item.');
    }
  };

  return (
    <section className="page-section">
      <div className="container">
        <span className="section-eyebrow">Admin</span>
        <h2 style={{ marginBottom: '20px' }}>Food Management</h2>

        {error && <div className="alert alert-error">{error}</div>}

        <form className="card" style={{ marginBottom: '28px' }} onSubmit={handleSubmit}>
          <h3 style={{ marginBottom: '16px' }}>{editingId ? 'Edit Dish' : 'Add New Dish'}</h3>
          <div className="form-row">
            <div className="form-group">
              <label>Dish Name</label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Price (₹)</label>
              <input
                type="number"
                min="1"
                required
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Category ID</label>
              <select
                value={form.categoryId}
                onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
              >
                <option value="1">Pizza</option>
                <option value="2">Burgers</option>
                <option value="3">Biryani</option>
                <option value="4">Desserts</option>
                <option value="5">Drinks</option>
              </select>
            </div>
            <div className="form-group">
              <label>Image URL</label>
              <input
                placeholder="https://..."
                value={form.imageUrl}
                onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              rows="2"
              required
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}>
              <input
                type="checkbox"
                checked={form.available}
                onChange={(e) => setForm({ ...form, available: e.target.checked })}
              />
              Available for ordering
            </label>
            <button type="submit" className="btn btn-primary btn-sm">
              {editingId ? 'Update Dish' : 'Add Dish'}
            </button>
            {editingId && (
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => {
                  setEditingId(null);
                  setForm(emptyForm);
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {foods.map((food) => (
                <tr key={food.id}>
                  <td>#{food.id}</td>
                  <td>{food.name}</td>
                  <td>{food.categoryName}</td>
                  <td>₹{food.price}</td>
                  <td>{food.available ? 'Available' : 'Unavailable'}</td>
                  <td style={{ display: 'flex', gap: '8px' }}>
                    <button className="btn btn-outline btn-sm" onClick={() => handleEdit(food)}>
                      Edit
                    </button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(food.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {foods.length === 0 && (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', color: 'var(--gray)' }}>
                    No food items loaded yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
