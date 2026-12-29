import React, { useState } from 'react';

function App() {
  const foods = [
    { id: 1, name: 'Chicken Biryani', price: 180 },
    { id: 2, name: 'Veg Biryani', price: 120 },
    { id: 3, name: 'Pizza', price: 200 },
    { id: 4, name: 'Burger', price: 100 },
    { id: 5, name: 'Masala Dosa', price: 70 },
    { id: 6, name: 'Paneer Curry', price: 150 },
    { id: 7, name: 'French Fries', price: 90 },
    { id: 8, name: 'Ice Cream', price: 60 }
  ];

  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState('');

  const addToCart = (food) => {
    setCart([...cart, food]);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const placeOrder = () => {
    if (cart.length === 0) {
      alert('Please add food to your cart!');
      return;
    }

    alert('Your order has been placed successfully!');
    setCart([]);
  };

  const filteredFoods = foods.filter(food =>
    food.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <h1>Food Delivery Website</h1>

      <input
        className="search-box"
        type="text"
        placeholder="Search food..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="food-container">
        {filteredFoods.map(food => (
          <div className="food-card" key={food.id}>
            <h3>{food.name}</h3>
            <p>Price: ₹{food.price}</p>
            <button onClick={() => addToCart(food)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <div className="cart">
        <h2>Your Cart ({cart.length})</h2>

        {cart.map((item, index) => (
          <p key={index}>
            {item.name} - ₹{item.price}
            <button onClick={() => removeFromCart(index)}>
              Remove
            </button>
          </p>
        ))}

        <h3>Total: ₹{total}</h3>
        <button onClick={placeOrder}>Place Order</button>
      </div>
    </div>
  );
}

export default App;