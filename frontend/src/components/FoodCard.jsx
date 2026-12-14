import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function FoodCard({ food }) {
  const { addItem } = useCart();

  return (
    <article className="food-card">
      <Link to={`/food/${food.id}`} className="food-card-media">
        {food.imageUrl ? (
          <img src={food.imageUrl} alt={food.name} />
        ) : (
          <span className="food-emoji-fallback">{food.emoji || '🍽️'}</span>
        )}
        {!food.available ? (
          <span className="food-badge unavailable">Out of Stock</span>
        ) : food.featured ? (
          <span className="food-badge">Featured</span>
        ) : null}
      </Link>

      <div className="food-card-body">
        <div className="food-card-top">
          <Link to={`/food/${food.id}`}>
            <h4>{food.name}</h4>
          </Link>
          <span className="food-rating">
            <i className="fa-solid fa-star"></i> {food.rating || 4.5}
          </span>
        </div>

        <p className="food-desc">{food.description}</p>

        <div className="food-card-bottom">
          <span className="food-price">₹{food.price}</span>
          <button
            className="btn btn-primary btn-sm"
            disabled={!food.available}
            onClick={() => addItem(food, 1)}
          >
            <i className="fa-solid fa-plus"></i> Add
          </button>
        </div>
      </div>
    </article>
  );
}
