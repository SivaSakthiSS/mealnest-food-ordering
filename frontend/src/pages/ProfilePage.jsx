import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProfilePage() {
  const { user, logout } = useAuth();

  return (
    <section className="page-section">
      <div className="container">
        <div className="card" style={{ maxWidth: '540px', margin: '0 auto' }}>
          <span className="section-eyebrow">Account</span>
          <h2 style={{ marginBottom: '18px' }}>User Profile</h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
            <p><strong>Name:</strong> {user?.name}</p>
            <p><strong>Email:</strong> {user?.email}</p>
            <p><strong>Phone:</strong> {user?.phone || 'Not provided'}</p>
            <p><strong>Role:</strong> {user?.role}</p>
          </div>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link to="/my-orders" className="btn btn-primary">
              My Orders
            </Link>
            <button className="btn btn-outline" onClick={logout}>
              Logout
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
