import { Link, useLocation } from 'react-router-dom';

export default function OrderConfirmationPage() {
  const { state } = useLocation();
  const order = state?.order;

  return (
    <section className="page-section">
      <div className="container">
        <div className="card" style={{ maxWidth: '580px', margin: '0 auto', textAlign: 'center', padding: '42px 28px' }}>
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: 'var(--green-soft)',
              color: 'var(--green)',
              display: 'grid',
              placeItems: 'center',
              fontSize: '1.8rem',
              margin: '0 auto 16px'
            }}
          >
            <i className="fa-solid fa-circle-check"></i>
          </div>

          <h2>Order Confirmed!</h2>
          <p style={{ color: 'var(--gray)', margin: '8px 0 20px' }}>
            Thank you for ordering with MealNest. Your fresh meal is being prepared.
          </p>

          {order && (
            <div
              style={{
                background: 'var(--cream)',
                padding: '16px',
                borderRadius: 'var(--radius-md)',
                marginBottom: '22px',
                textAlign: 'left'
              }}
            >
              <p><strong>Order ID:</strong> #{order.id}</p>
              <p><strong>Status:</strong> {order.orderStatus}</p>
              <p><strong>Total Amount:</strong> ₹{order.totalAmount}</p>
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <Link to="/my-orders" className="btn btn-primary">
              View My Orders
            </Link>
            <Link to="/menu" className="btn btn-outline">
              Order More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
