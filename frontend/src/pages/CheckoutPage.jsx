import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axiosClient from '../api/axiosClient';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [address, setAddress] = useState({
    addressLine: '',
    city: '',
    state: '',
    postalCode: '',
    phone: user?.phone || ''
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (items.length === 0) return;

    setError('');
    setSubmitting(true);
    try {
      const payload = {
        addressLine: address.addressLine,
        city: address.city,
        state: address.state,
        postalCode: address.postalCode,
        paymentMethod: 'CASH_ON_DELIVERY',
        items: items.map((item) => ({
          foodItemId: item.foodItemId || item.id,
          quantity: item.quantity
        }))
      };
      const res = await axiosClient.post('/orders', payload);
      clearCart();
      navigate('/order-confirmation', { state: { order: res.data } });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Could not place order. Make sure the backend server is running and you are logged in.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <section className="page-section">
        <div className="container">
          <div className="card" style={{ textAlign: 'center', padding: '48px 24px' }}>
            <h2>Your cart is empty</h2>
            <p style={{ color: 'var(--gray)', margin: '8px 0 20px' }}>
              Add items from the menu before checking out.
            </p>
            <Link to="/menu" className="btn btn-primary">
              Go to Menu
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section">
      <div className="container">
        <div className="section-head" style={{ textAlign: 'left', margin: '0 0 28px' }}>
          <span className="section-eyebrow">Checkout</span>
          <h2>Delivery &amp; Payment</h2>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '24px',
            alignItems: 'start'
          }}
        >
          <form className="card" onSubmit={handlePlaceOrder}>
            <h3 style={{ marginBottom: '16px' }}>Delivery Address</h3>

            <div className="form-group">
              <label htmlFor="addressLine">Street / Flat / Landmark</label>
              <input
                id="addressLine"
                name="addressLine"
                required
                placeholder="e.g., 221B MG Road"
                value={address.addressLine}
                onChange={handleChange}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="city">City</label>
                <input
                  id="city"
                  name="city"
                  required
                  placeholder="Coimbatore"
                  value={address.city}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="state">State</label>
                <input
                  id="state"
                  name="state"
                  required
                  placeholder="Tamil Nadu"
                  value={address.state}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="postalCode">Postal Code</label>
                <input
                  id="postalCode"
                  name="postalCode"
                  required
                  placeholder="641001"
                  value={address.postalCode}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Contact Phone</label>
                <input
                  id="phone"
                  name="phone"
                  required
                  placeholder="9876543210"
                  value={address.phone}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Payment Method</label>
              <div
                style={{
                  padding: '12px 14px',
                  border: '1.5px solid var(--green)',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--green-soft)',
                  fontWeight: 600
                }}
              >
                <i className="fa-solid fa-money-bill-wave"></i> Cash on Delivery (COD)
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
              {submitting ? 'Placing Order...' : 'Place Order'}
            </button>
          </form>

          <div className="card">
            <h3 style={{ marginBottom: '16px' }}>Order Summary</h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '18px' }}>
              {items.map((item) => (
                <li
                  key={item.id}
                  style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.92rem' }}
                >
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <strong>₹{item.price * item.quantity}</strong>
                </li>
              ))}
            </ul>
            <hr style={{ border: 'none', borderTop: '1px solid var(--border)', marginBottom: '14px' }} />
            <div className="cart-total-row">
              <span>Estimated Total</span>
              <span>₹{subtotal}</span>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--gray)' }}>
              Final total is verified securely on the server when your order is placed.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
