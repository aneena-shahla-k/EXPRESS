import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ShoppingCart, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import "./ClientHome.css";

const ClientHome = () => {
  const [products, setProducts] = useState([]);
  // Initial state localstorage-il ninnu edukkunnu
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });
  
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:5001/api/products')
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  // Cart update aavumpol localstorage sync cheyyunnu
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    const exist = cart.find(x => x._id === product._id);
    if (exist) {
      setCart(cart.map(x => x._id === product._id ? { ...exist, qty: exist.qty + 1 } : x));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className="client-home">
      {/* Navbar */}
      <nav className="client-navbar">
        <h1 className="logo" onClick={() => navigate('/home')} style={{ cursor: 'pointer' }}>
          Storefront
        </h1>
        <div className="nav-actions">
          {/* Cart Page-ilekk navigate cheyyunnu */}
          <button
            onClick={() => navigate('/cart')}
            className="cart-btn"
          >
            <ShoppingCart size={22} />
            {cart.length > 0 && (
              <span className="cart-badge">
                {cart.reduce((a, c) => a + c.qty, 0)}
              </span>
            )}
          </button>

          <button onClick={handleLogout} className="logout-btn">
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        <h2 className="page-title">Curated Collection</h2>
        <div className="products-grid">
          {products.map((product) => (
            <div key={product._id} className="product-card">
              <div className="product-image-wrapper">
                <img
                  src={product.image || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"}
                  alt={product.name}
                  className="product-image"
                />
              </div>
              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>
              </div>
              <div className="product-footer">
                <span className="product-price">${product.price}</span>
                <button onClick={() => addToCart(product)} className="add-cart-btn">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default ClientHome;
