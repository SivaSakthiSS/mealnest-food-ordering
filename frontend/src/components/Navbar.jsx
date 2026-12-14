import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout, isAdmin } = useAuth();
  const { itemCount, setDrawerOpen } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/');
  };

  return (
    <>
      <div className="announce-bar">
        Fresh Choices. Easy Ordering. • Free delivery on orders above ₹399 • Open 10 AM – 1 AM
      </div>
      <header className="navbar">
        <nav className="nav-container">
          <Link to="/" className="logo" onClick={() => setMenuOpen(false)}>
            <span className="logo-icon">
              <i className="fa-solid fa-leaf"></i>
            </span>
            <span>
              Meal<span className="logo-accent">Nest</span>
            </span>
          </Link>

          <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <li>
              <NavLink to="/" className="nav-link" onClick={() => setMenuOpen(false)}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/menu" className="nav-link" onClick={() => setMenuOpen(false)}>
                Menu
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className="nav-link" onClick={() => setMenuOpen(false)}>
                About
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className="nav-link" onClick={() => setMenuOpen(false)}>
                Contact
              </NavLink>
            </li>
            {user && (
              <li>
                <NavLink to="/my-orders" className="nav-link" onClick={() => setMenuOpen(false)}>
                  My Orders
                </NavLink>
              </li>
            )}
            {isAdmin && (
              <li>
                <NavLink to="/admin" className="nav-link" onClick={() => setMenuOpen(false)}>
                  Admin
                </NavLink>
              </li>
            )}
          </ul>

          <div className="nav-actions">
            <button
              className="icon-btn"
              aria-label="Open Cart"
              onClick={() => setDrawerOpen(true)}
            >
              <i className="fa-solid fa-bag-shopping"></i>
              <span className="cart-count">{itemCount}</span>
            </button>

            {user ? (
              <>
                <Link to="/profile" className="btn btn-outline btn-sm">
                  {user.name?.split(' ')[0] || 'Profile'}
                </Link>
                <button className="btn btn-primary btn-sm" onClick={handleLogout}>
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login" className="btn btn-primary btn-sm">
                Login
              </Link>
            )}

            <button
              className="hamburger"
              aria-label="Toggle Menu"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </nav>
      </header>
    </>
  );
}
