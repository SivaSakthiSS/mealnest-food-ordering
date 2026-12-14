import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="logo" style={{ color: '#fff', marginBottom: '12px' }}>
              <span className="logo-icon">
                <i className="fa-solid fa-leaf"></i>
              </span>
              <span>MealNest</span>
            </Link>
            <p style={{ color: '#c5d6cc', fontSize: '0.9rem', maxWidth: '280px' }}>
              Fresh Choices. Easy Ordering. Wholesome meals delivered hot and fast to your doorstep.
            </p>
          </div>

          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/menu">Menu</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/cart">Cart</Link></li>
            </ul>
          </div>

          <div>
            <h4>Categories</h4>
            <ul>
              <li><Link to="/menu?category=Pizza">Pizza</Link></li>
              <li><Link to="/menu?category=Burgers">Burgers</Link></li>
              <li><Link to="/menu?category=Biryani">Biryani</Link></li>
              <li><Link to="/menu?category=Desserts">Desserts</Link></li>
              <li><Link to="/menu?category=Drinks">Drinks</Link></li>
            </ul>
          </div>

          <div>
            <h4>Business Hours</h4>
            <ul>
              <li>Mon – Fri: 10:00 AM – 1:00 AM</li>
              <li>Saturday: 10:00 AM – 2:00 AM</li>
              <li>Sunday: 11:00 AM – 12:00 AM</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} MealNest. All rights reserved.</p>
          <p>Fresh Choices. Easy Ordering.</p>
        </div>
      </div>
    </footer>
  );
}
