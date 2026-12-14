import { Link } from 'react-router-dom';

export default function AboutPage() {
  return (
    <section className="page-section">
      <div className="container">
        <div
          className="card"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '36px',
            alignItems: 'center'
          }}
        >
          <div
            style={{
              background: 'var(--green-soft)',
              borderRadius: '20px',
              padding: '48px',
              textAlign: 'center'
            }}
          >
            <div style={{ fontSize: '6rem' }}>👨‍🍳</div>
            <h3 style={{ marginTop: '12px', color: 'var(--green-dark)' }}>8+ Years of Flavor</h3>
          </div>

          <div>
            <span className="section-eyebrow">Our Story</span>
            <h1 style={{ fontSize: '2.1rem', marginBottom: '14px' }}>
              Cooked Fresh, Delivered with Care
            </h1>
            <p style={{ color: 'var(--gray)', marginBottom: '18px' }}>
              MealNest was built with a simple mission: bring wholesome, restaurant-quality meals to
              your doorstep without compromising on freshness, hygiene, or speed.
            </p>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
              <li>
                <i className="fa-solid fa-circle-check" style={{ color: 'var(--green)' }}></i>{' '}
                Freshly sourced ingredients every morning
              </li>
              <li>
                <i className="fa-solid fa-circle-check" style={{ color: 'var(--green)' }}></i>{' '}
                Real-time order status updates
              </li>
              <li>
                <i className="fa-solid fa-circle-check" style={{ color: 'var(--green)' }}></i>{' '}
                Eco-friendly, spill-proof packaging
              </li>
              <li>
                <i className="fa-solid fa-circle-check" style={{ color: 'var(--green)' }}></i>{' '}
                Dedicated customer support
              </li>
            </ul>
            <Link to="/menu" className="btn btn-primary">
              Order Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
