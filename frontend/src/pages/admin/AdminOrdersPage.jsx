import { useEffect, useState } from 'react';
import axiosClient from '../../api/axiosClient';

const STATUSES = [
  'PLACED',
  'CONFIRMED',
  'PREPARING',
  'OUT_FOR_DELIVERY',
  'DELIVERED',
  'CANCELLED'
];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');

  const loadOrders = async () => {
    try {
      const res = await axiosClient.get('/admin/orders');
      setOrders(res.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load orders from backend.');
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const updateStatus = async (orderId, orderStatus) => {
    try {
      await axiosClient.put(`/admin/orders/${orderId}/status`, { orderStatus });
      loadOrders();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update order status.');
    }
  };

  return (
    <section className="page-section">
      <div className="container">
        <span className="section-eyebrow">Admin</span>
        <h2 style={{ marginBottom: '20px' }}>Order Management</h2>

        {error && <div className="alert alert-error">{error}</div>}

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Order #</th>
                <th>Customer</th>
                <th>Total</th>
                <th>Status</th>
                <th>Update Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td><strong>#{order.id}</strong></td>
                  <td>{order.customerName}</td>
                  <td>₹{order.totalAmount}</td>
                  <td>
                    <span className={`status-pill ${order.orderStatus}`}>{order.orderStatus}</span>
                  </td>
                  <td>
                    <select
                      className="input-control"
                      value={order.orderStatus}
                      onChange={(e) => updateStatus(order.id, e.target.value)}
                    >
                      {STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', color: 'var(--gray)' }}>
                    No orders loaded yet.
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
