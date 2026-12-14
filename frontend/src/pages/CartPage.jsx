import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeItem } = useCart();

  return (
    <section className="page-section">
      <div className="container">
        <div className="section-head" style={{ textAlign: 'left', margin: '0 0 28px' }}>
          <span className="section-eyebrow">Shopping Cart</span>
          <h2>Your MealNest Bag</h2>
        </div>

        {items.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '48px 24px' }}>
            <h3>Your cart is empty</h3>
            <p style={{ color: 'var(--gray)', margin: '8px 0 20px' }}>
              Explore our menu to add fresh dishes to your bag.
            </p>
            <Link to="/menu" className="btn btn-primary">
              Browse Menu
            </Link>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '24px',
              alignItems: 'start'
            }}
          >
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Dish</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Subtotal</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item.id}>
                      <td><strong>{item.name}</strong></td>
                      <td>₹{item.price}</td>
                      <td>
                        <div className="cart-item-qty">
                          <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                          <span>{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                        </div>
                      </td>
                      <td>₹{item.price * item.quantity}</td>
                      <td>
                        <button
                          onClick={() => removeItem(item.id)}
                          style={{ color: 'var(--danger)' }}
                          aria-label="Remove item"
                        >
                          <i className="fa-solid fa-trash"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="card">
              <h3 style={{ marginBottom: '16px' }}>Order Summary</h3>
              <div className="cart-total-row">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="cart-total-row" style={{ fontWeight: 400, color: 'var(--gray)' }}>
                <span>Delivery</span>
                <span>{subtotal >= 399 ? 'Free' : 'Calculated at checkout'}</span>
              </div>
              <Link to="/checkout" className="btn btn-primary btn-block">
                Proceed to Checkout
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
