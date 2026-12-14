import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axiosClient from '../../api/axiosClient';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const res = await axiosClient.get('/admin/dashboard');
        setStats(res.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Connect the Spring Boot backend to load live admin stats.');
      }
    };
    loadDashboard();
  }, []);

  return (
    <section className="page-section">
      <div className="container">
        <div className="menu-toolbar" style={{ marginBottom: '24px' }}>
          <div>
            <span className="section-eyebrow">Admin Panel</span>
            <h2>MealNest Dashboard</h2>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <Link to="/admin/foods" className="btn btn-primary btn-sm">
              Manage Foods
            </Link>
            <Link to="/admin/orders" className="btn btn-outline btn-sm">
              Manage Orders
            </Link>
          </div>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <div className="stats-grid">
          <div className="stat-card">
            <span>Total Customers</span>
            <strong>{stats?.totalCustomers ?? '--'}</strong>
          </div>
          <div className="stat-card">
            <span>Total Food Items</span>
            <strong>{stats?.totalFoods ?? '--'}</strong>
          </div>
          <div className="stat-card">
            <span>Total Orders</span>
            <strong>{stats?.totalOrders ?? '--'}</strong>
          </div>
          <div className="stat-card">
            <span>Total Sales</span>
            <strong>{stats ? `₹${stats.totalSales}` : '--'}</strong>
          </div>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '14px' }}>Recent Orders</h3>
          {!stats?.recentOrders?.length ? (
            <p style={{ color: 'var(--gray)' }}>No recent orders to display.</p>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Order #</th>
                    <th>Customer</th>
                    <th>Total</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentOrders.map((order) => (
                    <tr key={order.id}>
                      <td>#{order.id}</td>
                      <td>{order.customerName}</td>
                      <td>₹{order.totalAmount}</td>
                      <td>
                        <span className={`status-pill ${order.orderStatus}`}>{order.orderStatus}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
