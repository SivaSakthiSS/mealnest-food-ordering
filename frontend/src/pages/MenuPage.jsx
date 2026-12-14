import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import axiosClient from '../api/axiosClient';
import FoodCard from '../components/FoodCard';

export default function MenuPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const initialSearch = searchParams.get('search') || '';

  const [categories, setCategories] = useState([]);
  const [foods, setFoods] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [sortBy, setSortBy] = useState('default');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const res = await axiosClient.get('/categories');
        setCategories(res.data || []);
      } catch {
        setCategories([]);
      }
    };
    loadCategories();
  }, []);

  useEffect(() => {
    const loadFoods = async () => {
      setLoading(true);
      setError('');
      try {
        const params = {};
        if (searchTerm.trim()) params.search = searchTerm.trim();
        if (sortBy !== 'default') params.sort = sortBy;

        if (selectedCategory !== 'All') {
          const match = categories.find(
            (c) => c.name.toLowerCase() === selectedCategory.toLowerCase()
          );
          if (match) params.categoryId = match.id;
        }

        const res = await axiosClient.get('/foods', { params });
        setFoods(res.data || []);
      } catch (err) {
        setError('Unable to load menu. Please make sure the MealNest backend is running.');
      } finally {
        setLoading(false);
      }
    };

    loadFoods();
  }, [selectedCategory, searchTerm, sortBy, categories]);

  const handleCategoryChange = (catName) => {
    setSelectedCategory(catName);
    if (catName === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: catName });
    }
  };

  return (
    <section className="page-section">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">Full Menu</span>
          <h2>What Are You Craving Today?</h2>
          <p>Browse by category, search by dish name, or sort by price.</p>
        </div>

        <div className="menu-toolbar">
          <div className="menu-tabs">
            <button
              className={`tab-btn ${selectedCategory === 'All' ? 'active' : ''}`}
              onClick={() => handleCategoryChange('All')}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                className={`tab-btn ${selectedCategory.toLowerCase() === cat.name.toLowerCase() ? 'active' : ''}`}
                onClick={() => handleCategoryChange(cat.name)}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="menu-controls">
            <input
              type="text"
              className="input-control"
              placeholder="Search dishes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <select
              className="input-control"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="default">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {loading && <p style={{ textAlign: 'center' }}>Loading menu...</p>}
        {error && <div className="alert alert-error">{error}</div>}

        {!loading && !error && foods.length === 0 && (
          <div className="card" style={{ textAlign: 'center', padding: '48px 24px' }}>
            <h3>No dishes found</h3>
            <p style={{ color: 'var(--gray)', marginTop: '8px' }}>
              Try clearing your search or switching to another category.
            </p>
          </div>
        )}

        {!loading && !error && foods.length > 0 && (
          <div className="food-grid">
            {foods.map((food) => (
              <FoodCard key={food.id} food={food} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
