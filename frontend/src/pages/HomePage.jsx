import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axiosClient from '../api/axiosClient';
import FoodCard from '../components/FoodCard';
import { useCart } from '../context/CartContext';

const QUICK_CATEGORIES = [
  { name: 'Pizza', icon: 'fa-pizza-slice' },
  { name: 'Burgers', icon: 'fa-burger' },
  { name: 'Biryani', icon: 'fa-bowl-rice' },
  { name: 'Desserts', icon: 'fa-cake-candles' },
  { name: 'Drinks', icon: 'fa-mug-hot' }
];

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedCode, setCopiedCode] = useState('');
  const [featuredFoods, setFeaturedFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { showToast } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const loadFeatured = async () => {
      try {
        const res = await axiosClient.get('/foods');
        const list = res.data || [];
        const featured = list.filter((item) => item.featured);
        setFeaturedFoods((featured.length ? featured : list).slice(0, 4));
      } catch {
        setError('Unable to load featured dishes. Make sure the backend server is running.');
      } finally {
        setLoading(false);
      }
    };
    loadFeatured();
  }, []);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    navigate(q ? `/menu?search=${encodeURIComponent(q)}` : '/menu');
  };

  const copyCoupon = (code) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopiedCode(code);
    showToast(`Coupon "${code}" copied!`);
    setTimeout(() => setCopiedCode(''), 1500);
  };

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">
              <i className="fa-solid fa-sparkles"></i> Fresh Choices. Easy Ordering.
            </span>
            <h1>
              Chef-crafted meals, <span className="highlight">delivered</span> warm to your table.
            </h1>
            <p className="hero-sub">
              From stone-baked pizzas to fragrant slow-cooked biryani — discover fresh, honest
              food made to order and delivered in under 30 minutes.
            </p>

            <form className="hero-search" onSubmit={handleHeroSearch}>
              <i className="fa-solid fa-magnifying-glass"></i>
              <input
                type="text"
                placeholder="Search pizza, biryani, burgers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="btn btn-primary">
                Find Food <i className="fa-solid fa-arrow-right"></i>
              </button>
            </form>

            <div className="hero-stats">
              <div className="stat">
                <strong>25 min</strong>
                <span>Avg. delivery</span>
              </div>
              <div className="stat">
                <strong>100% Fresh</strong>
                <span>Made to order</span>
              </div>
              <div className="stat">
                <strong>4.8 ★</strong>
                <span>Customer rating</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-photo-card">
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80"
                alt="Freshly prepared gourmet meal spread"
              />
            </div>
            <div className="chip chip-1">
              <i className="fa-solid fa-truck-fast"></i> 25 min express delivery
            </div>
            <div className="chip chip-2">
              <i className="fa-solid fa-star"></i> 4.8 / 5 Rated Kitchens
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        <section className="why-strip">
          <div className="why-item">
            <i className="fa-solid fa-bolt"></i>
            <div>
              <strong>Lightning Fast</strong>
              <span>Hot food in 25–30 mins</span>
            </div>
          </div>
          <div className="why-item">
            <i className="fa-solid fa-leaf"></i>
            <div>
              <strong>Fresh Ingredients</strong>
              <span>Sourced daily, cooked fresh</span>
            </div>
          </div>
          <div className="why-item">
            <i className="fa-solid fa-shield-heart"></i>
            <div>
              <strong>Safe &amp; Hygienic</strong>
              <span>Tamper-proof packaging</span>
            </div>
          </div>
          <div className="why-item">
            <i className="fa-solid fa-tags"></i>
            <div>
              <strong>Honest Pricing</strong>
              <span>Zero hidden markups</span>
            </div>
          </div>
        </section>
      </div>

      <section className="page-section">
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">Fan Favorites</span>
            <h2>Featured This Week</h2>
            <p>Click any dish photo to customize quantity and order in seconds.</p>
          </div>

          <div className="category-strip">
            {QUICK_CATEGORIES.map((cat) => (
              <Link key={cat.name} to={`/menu?category=${cat.name}`} className="category-pill">
                <i className={`fa-solid ${cat.icon}`}></i> {cat.name}
              </Link>
            ))}
          </div>

          {loading && <p style={{ textAlign: 'center' }}>Loading featured dishes...</p>}
          {error && <div className="alert alert-error">{error}</div>}

          {!loading && !error && (
            <div className="food-grid">
              {featuredFoods.map((food) => (
                <FoodCard key={food.id} food={food} />
              ))}
            </div>
          )}

          <div style={{ textAlign: 'center', marginTop: '36px' }}>
            <Link to="/menu" className="btn btn-outline">
              Explore Full Menu <i className="fa-solid fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </section>

      <section className="page-section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="offers-box">
            <div className="section-head">
              <span className="section-eyebrow">Deals of the Day</span>
              <h2>Curated Offers For You</h2>
            </div>

            <div className="coupon-grid">
              <div className="coupon-card">
                <div>
                  <span className="coupon-tag">NEW USER</span>
                  <h3>50% OFF</h3>
                  <p style={{ fontSize: '0.84rem', color: 'var(--gray)' }}>
                    On your first order, up to ₹150
                  </p>
                </div>
                <div className="coupon-right">
                  <span className="code">MEAL50</span>
                  <button className="btn btn-outline btn-sm" onClick={() => copyCoupon('MEAL50')}>
                    {copiedCode === 'MEAL50' ? 'Copied!' : 'Copy'}
                  </button>
                </div>
              </div>

              <div className="coupon-card">
                <div>
                  <span className="coupon-tag">COMBO DEAL</span>
                  <h3>Buy 1 Get 1</h3>
                  <p style={{ fontSize: '0.84rem', color: 'var(--gray)' }}>
                    On all desserts every Friday
                  </p>
                </div>
                <div className="coupon-right">
                  <span className="code">SWEET1</span>
                  <button className="btn btn-outline btn-sm" onClick={() => copyCoupon('SWEET1')}>
                    {copiedCode === 'SWEET1' ? 'Copied!' : 'Copy'}
                  </button>
                </div>
              </div>

              <div className="coupon-card">
                <div>
                  <span className="coupon-tag">FREE DELIVERY</span>
                  <h3>₹0 Delivery</h3>
                  <p style={{ fontSize: '0.84rem', color: 'var(--gray)' }}>
                    On orders above ₹399
                  </p>
                </div>
                <div className="coupon-right">
                  <span className="code">FREESHIP</span>
                  <button className="btn btn-outline btn-sm" onClick={() => copyCoupon('FREESHIP')}>
                    {copiedCode === 'FREESHIP' ? 'Copied!' : 'Copy'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
