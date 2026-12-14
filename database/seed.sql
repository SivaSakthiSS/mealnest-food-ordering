USE mealnest_db;

INSERT INTO categories (name, description) VALUES
('Pizza', 'Hand-tossed stone-baked pizzas'),
('Burgers', 'Juicy grilled and crispy burgers'),
('Biryani', 'Fragrant slow-cooked basmati rice'),
('Desserts', 'Warm bakes and classic sweets'),
('Drinks', 'Chilled shakes, coffee and coolers');

INSERT INTO food_items (name, description, price, image_url, category_id, available, featured, rating) VALUES
('Margherita Pizza', 'Classic cheese & basil on a hand-tossed base.', 249.00, 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80', 1, TRUE, TRUE, 4.6),
('Farmhouse Pizza', 'Loaded with capsicum, onion, tomato & mushroom.', 329.00, 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80', 1, TRUE, FALSE, 4.5),
('Pepperoni Feast', 'Double pepperoni with mozzarella drizzle.', 379.00, 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=600&q=80', 1, TRUE, FALSE, 4.7),
('Classic Cheese Burger', 'Juicy patty, cheddar cheese & house sauce.', 149.00, 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80', 2, TRUE, FALSE, 4.4),
('Double Smash Burger', 'Two smashed patties, caramelized onions.', 219.00, 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80', 2, TRUE, TRUE, 4.8),
('Crispy Veg Burger', 'Crunchy veg patty with tangy mayo.', 129.00, 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=600&q=80', 2, TRUE, FALSE, 4.3),
('Hyderabadi Biryani', 'Fragrant basmati rice with tender chicken.', 259.00, 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80', 3, TRUE, TRUE, 4.9),
('Veg Dum Biryani', 'Slow-cooked rice with mixed vegetables.', 199.00, 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=600&q=80', 3, TRUE, FALSE, 4.4),
('Chocolate Lava Cake', 'Warm cake with a gooey molten center.', 129.00, 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=600&q=80', 4, TRUE, TRUE, 4.8),
('New York Cheesecake', 'Creamy baked cheesecake with berry compote.', 179.00, 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80', 4, TRUE, FALSE, 4.6),
('Cold Coffee', 'Chilled coffee blended with rich cream.', 99.00, 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80', 5, TRUE, FALSE, 4.3),
('Fresh Mango Shake', 'Seasonal mangoes blended with cold milk.', 119.00, 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=600&q=80', 5, TRUE, FALSE, 4.6);
