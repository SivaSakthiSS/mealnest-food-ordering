import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axiosClient from '../api/axiosClient';
import FoodCard from '../components/FoodCard';
import { useCart } from '../context/CartContext';

export default function HomePage() {
  const [address, setAddress] = useState('');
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
      } catch (err) {
        setError('Unable to load featured dishes. Make sure the backend server is running.');
      } finally {
        setLoading(false);
      }
    };
    loadFeatured();
  }, []);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    navigate('/menu');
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
              <i className="fa-solid fa-leaf"></i> Fresh Choices. Easy Ordering.
            </span>
            <h1>
              Wholesome cravings, <span className="highlight">delivered</span> fresh &amp; fast.
            </h1>
            <p className="hero-sub">
              From stone-baked pizzas to fragrant biryani — order freshly prepared meals and get
              them delivered hot to your door in under 30 minutes.
            </p>

            <form className="hero-search" onSubmit={handleHeroSearch}>
              <i className="fa-solid fa-location-dot"></i>
              <input
                type="text"
                placeholder="Enter your delivery area..."
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
              <button type="submit" className="btn btn-primary">
                Explore Menu <i className="fa-solid fa-arrow-right"></i>
              </button>
            </form>

            <div className="hero-stats">
              <div className="stat">
                <strong>25 min</strong>
                <span>Avg. delivery</span>
              </div>
              <div className="stat">
                <strong>50+</strong>
                <span>Fresh dishes</span>
              </div>
              <div className="stat">
                <strong>4.8 ★</strong>
                <span>Customer rating</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="plate-glow">
              <div className="floating-bowl">🥗</div>
            </div>
            <div className="chip chip-1">
              <i className="fa-solid fa-truck-fast"></i> Delivered in 25 min
            </div>
            <div className="chip chip-2">
              <i className="fa-solid fa-star"></i> Rated 4.8 / 5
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
              <span>Daily deals &amp; combo offers</span>
            </div>
          </div>
        </section>
      </div>

      <section className="page-section">
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">Fan Favorites</span>
            <h2>Featured This Week</h2>
            <p>Handpicked bestsellers our customers order again and again.</p>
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

          <div style={{ textAlign: 'center', marginTop: '32px' }}>
            <Link to="/menu" className="btn btn-outline">
              View Full Menu <i className="fa-solid fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </section>

      <section className="page-section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="offers-box">
            <div className="section-head">
              <span className="section-eyebrow">Deals of the Day</span>
              <h2>Grab These Offers Before They Vanish</h2>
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
