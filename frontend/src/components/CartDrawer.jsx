import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function CartDrawer() {
  const { items, subtotal, drawerOpen, setDrawerOpen, updateQuantity, removeItem } = useCart();
  const navigate = useNavigate();

  if (!drawerOpen) return null;

  const goTo = (path) => {
    setDrawerOpen(false);
    navigate(path);
  };

  return (
    <>
      <div className="cart-overlay" onClick={() => setDrawerOpen(false)} />
      <aside className="cart-drawer">
        <div className="cart-header">
          <h3>
            <i className="fa-solid fa-bag-shopping"></i> Your Cart
          </h3>
          <button onClick={() => setDrawerOpen(false)} aria-label="Close Cart">
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div className="cart-items">
          {items.length === 0 ? (
            <p style={{ color: 'var(--gray)', textAlign: 'center', marginTop: '40px' }}>
              Your cart is empty. Add some fresh dishes!
            </p>
          ) : (
            items.map((item) => (
              <div className="cart-item" key={item.id}>
                <div style={{ flex: 1 }}>
                  <strong style={{ display: 'block', fontSize: '0.94rem' }}>{item.name}</strong>
                  <span style={{ fontSize: '0.84rem', color: 'var(--gray)' }}>
                    ₹{item.price} × {item.quantity}
                  </span>
                </div>
                <div className="cart-item-qty">
                  <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                </div>
                <button
                  onClick={() => removeItem(item.id)}
                  style={{ color: 'var(--danger)' }}
                  aria-label="Remove item"
                >
                  <i className="fa-solid fa-trash"></i>
                </button>
              </div>
            ))
          )}
        </div>

        <div className="cart-footer">
          <div className="cart-total-row">
            <span>Subtotal</span>
            <span>₹{subtotal}</span>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button className="btn btn-outline btn-block" onClick={() => goTo('/cart')}>
              View Cart
            </button>
            <button
              className="btn btn-primary btn-block"
              disabled={items.length === 0}
              onClick={() => goTo('/checkout')}
            >
              Checkout
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
