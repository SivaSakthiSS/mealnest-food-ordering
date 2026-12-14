import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axiosClient from '../api/axiosClient';
import { useCart } from '../context/CartContext';

export default function FoodDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [food, setFood] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [qty, setQty] = useState(1);
  const { addItem } = useCart();

  useEffect(() => {
    const loadFood = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await axiosClient.get(`/foods/${id}`);
        setFood(res.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Food item not found.');
      } finally {
        setLoading(false);
      }
    };
    loadFood();
  }, [id]);

  if (loading) {
    return (
      <section className="page-section">
        <div className="container">
          <p>Loading dish details...</p>
        </div>
      </section>
    );
  }

  if (error || !food) {
    return (
      <section className="page-section">
        <div className="container">
          <div className="card" style={{ textAlign: 'center', padding: '48px 24px' }}>
            <h2>Dish Not Found</h2>
            <p style={{ color: 'var(--gray)', margin: '10px 0 20px' }}>{error}</p>
            <Link to="/menu" className="btn btn-primary">
              Back to Menu
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section">
      <div className="container">
        <Link to="/menu" style={{ color: 'var(--green)', fontWeight: 600 }}>
          ← Back to Menu
        </Link>

        <div
          className="card"
          style={{
            marginTop: '20px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '32px',
            alignItems: 'center'
          }}
        >
          <div
            style={{
              borderRadius: '16px',
              overflow: 'hidden',
              background: 'var(--green-soft)',
              minHeight: '280px',
              display: 'grid',
              placeItems: 'center'
            }}
          >
            {food.imageUrl ? (
              <img
                src={food.imageUrl}
                alt={food.name}
                style={{ width: '100%', height: '320px', objectFit: 'cover' }}
              />
            ) : (
              <span style={{ fontSize: '6rem' }}>🍽️</span>
            )}
          </div>

          <div>
            <span className="section-eyebrow">{food.categoryName}</span>
            <h1 style={{ fontSize: '2.1rem', marginBottom: '10px' }}>{food.name}</h1>
            <p style={{ color: 'var(--gray)', marginBottom: '16px' }}>{food.description}</p>
            <p style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--green-dark)', marginBottom: '16px' }}>
              ₹{food.price}
            </p>
            <p style={{ marginBottom: '20px', fontSize: '0.92rem' }}>
              Status:{' '}
              <strong style={{ color: food.available ? 'var(--green)' : 'var(--danger)' }}>
                {food.available ? 'Available' : 'Out of Stock'}
              </strong>
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
              <div className="cart-item-qty">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))}>-</button>
                <span style={{ minWidth: '24px', textAlign: 'center' }}>{qty}</span>
                <button onClick={() => setQty((q) => q + 1)}>+</button>
              </div>
              <button
                className="btn btn-outline"
                disabled={!food.available}
                onClick={() => addItem(food, qty)}
              >
                <i className="fa-solid fa-bag-shopping"></i> Add to Cart — ₹{food.price * qty}
              </button>
              <button
                className="btn btn-primary"
                disabled={!food.available}
                onClick={async () => {
                  await addItem(food, qty);
                  navigate('/checkout');
                }}
              >
                Order Now <i className="fa-solid fa-arrow-right"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
