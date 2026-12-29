
import React, { useState } from 'react';

const foods = [
  { id: 1, name: 'Chicken Biryani', price: 180, category: 'Biryani', emoji: '🍗' },
  { id: 2, name: 'Veg Biryani', price: 140, category: 'Biryani', emoji: '🍚' },
  { id: 3, name: 'Pizza', price: 220, category: 'Fast Food', emoji: '🍕' },
  { id: 4, name: 'Burger', price: 120, category: 'Fast Food', emoji: '🍔' },
  { id: 5, name: 'Masala Dosa', price: 80, category: 'South Indian', emoji: '🥞' },
  { id: 6, name: 'Paneer Curry', price: 160, category: 'Indian', emoji: '🍛' },
  { id: 7, name: 'French Fries', price: 90, category: 'Snacks', emoji: '🍟' },
  { id: 8, name: 'Ice Cream', price: 70, category: 'Dessert', emoji: '🍨' }
];

function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState('');

  const addToCart = (food) => {
    setCart([...cart, food]);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const filteredFoods = foods.filter(food =>
    food.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <header>
        <h1>🍴 FoodExpress</h1>
        <p>Delicious food delivered to your door!</p>
        <h3>🛒 My Cart: {cart.length} items</h3>
      </header>

      <main>
        <section className="welcome">
          <h2>Welcome to FoodExpress</h2>
          <p>Discover your favourite food and order online.</p>
          <input
            type="text"
            placeholder="Search your favourite food..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </section>

        <h2 className="section-title">Our Food Menu</h2>

        <section className="food-list">
          {filteredFoods.map(food => (
            <div className="food-card" key={food.id}>
              <div className="food-image">{food.emoji}</div>
              <h3>{food.name}</h3>
              <p>{food.category}</p>
              <h4>₹{food.price}</h4>
              <button onClick={() => addToCart(food)}>
                Add to Cart
              </button>
            </div>
          ))}
        </section>

        <section className="cart-section">
          <h2>🛒 Your Shopping Cart</h2>

          {cart.length === 0 ? (
            <p>Your cart is empty. Add some delicious food!</p>
          ) : (
            cart.map((item, index) => (
              <div className="cart-item" key={index}>
                <span>{item.name} - ₹{item.price}</span>
                <button onClick={() => removeFromCart(index)}>
                  Remove
                </button>
              </div>
            ))
          )}

          <h3>Total Amount: ₹{total}</h3>

          <button
            className="order-button"
            disabled={cart.length === 0}
            onClick={() => alert('Your order has been placed!')}
          >
            Place Order
          </button>
        </section>
      </main>

      <footer>
        <p>© 2026 FoodExpress. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
