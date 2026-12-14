import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axiosClient from '../api/axiosClient';

export default function MyOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axiosClient.get('/orders/my-orders');
        setOrders(res.data || []);
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load your orders right now.');
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  return (
    <section className="page-section">
      <div className="container">
        <div className="section-head" style={{ textAlign: 'left', margin: '0 0 28px' }}>
          <span className="section-eyebrow">Order History</span>
          <h2>My Orders</h2>
        </div>

        {loading && <p>Loading your orders...</p>}
        {error && <div className="alert alert-error">{error}</div>}

        {!loading && !error && orders.length === 0 && (
          <div className="card" style={{ textAlign: 'center', padding: '42px 24px' }}>
            <h3>No orders yet</h3>
            <p style={{ color: 'var(--gray)', margin: '8px 0 20px' }}>
              Place your first order from the MealNest menu.
            </p>
            <Link to="/menu" className="btn btn-primary">
              Browse Menu
            </Link>
          </div>
        )}

        {!loading && orders.length > 0 && (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Order #</th>
                  <th>Date</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td><strong>#{order.id}</strong></td>
                    <td>{order.orderDate ? new Date(order.orderDate).toLocaleString() : '-'}</td>
                    <td>{order.items?.length || 0} item(s)</td>
                    <td><strong>₹{order.totalAmount}</strong></td>
                    <td>
                      <span className={`status-pill ${order.orderStatus}`}>
                        {order.orderStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
