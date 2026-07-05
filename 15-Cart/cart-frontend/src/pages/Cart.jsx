import React, { useState, useEffect } from 'react';
import { ArrowLeft, Trash2, Plus, Minus, Tag, X, ChevronDown, ChevronUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import "./Cart.css";
import axios from 'axios';

// Available Coupons List
const COUPONS = {
  'WELCOME10': { percent: 10, desc: 'Get 10% off on your first purchase' },
  'SAVE20': { percent: 20, desc: 'Super saver offer! 20% off' },
  'FREESHIP': { percent: 5, desc: '5% off on shipping & handling' }
};

const Cart = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Coupon States
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [discountPercent, setDiscountPercent] = useState(0);
  const [couponError, setCouponError] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [loading, setLoading] = useState(false); // Loading state for checkout button

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const updateQty = (item, action) => {
    if (action === 'increase') {
      setCart(cart.map(x => x._id === item._id ? { ...x, qty: x.qty + 1 } : x));
    } else if (action === 'decrease') {
      if (item.qty === 1) {
        removeFromCart(item._id);
      } else {
        setCart(cart.map(x => x._id === item._id ? { ...x, qty: x.qty - 1 } : x));
      }
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(x => x._id !== id));
  };

  // Select Coupon from Dropdown (Input box-il show cheyyikkan)
  const handleSelectCoupon = (code) => {
    setCouponInput(code); 
    setCouponError('');
    setIsDropdownOpen(false); 
  };

  // Submit / Apply Coupon Logic
  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();

    if (COUPONS[code]) {
      setAppliedCoupon(code);
      setDiscountPercent(COUPONS[code].percent);
      setCouponError('');
    } else {
      setCouponError('Invalid coupon code!');
      setDiscountPercent(0);
      setAppliedCoupon(null);
    }
  };

  // Remove Coupon Logic
  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setDiscountPercent(0);
    setCouponError('');
    setCouponInput(''); 
  };

  // Calculations
  const subTotal = cart.reduce((a, c) => a + c.price * c.qty, 0);
  const discountAmount = (subTotal * discountPercent) / 100;
  const totalDue = subTotal - discountAmount;

  // NEW: Direct Backend Order Save & Invoice Redirect
    const handleCheckoutSubmit = async () => {
    const token = localStorage.getItem('token');
    
    if (!token) {
      alert("Please login to place an order!");
      navigate('/login');
      return;
    }

    setLoading(true);

    const orderData = {
      items: cart.map(item => ({
        product: item._id,
        name: item.name,
        price: item.price,
        qty: item.qty
      })),
      subTotal: subTotal,
      couponApplied: appliedCoupon,
      discountAmount: Number(discountAmount.toFixed(2)),
      totalAmount: Number(totalDue.toFixed(2))
    };

    try {
      const response = await axios.post('http://localhost:5001/api/orders', orderData, {
        headers: { 
          Authorization: `Bearer ${token}` // ടോക്കൺ ഫോർമാറ്റ് കറക്റ്റ് ആണെന്ന് ഉറപ്പാക്കുക
        }
      });
      
      localStorage.removeItem('cart');
      setCart([]);
      
      navigate('/invoice', { state: { order: response.data } });
    } catch (err) {
      console.error("Frontend Axios Error:", err.response?.data || err.message);
      // ബാക്കെൻഡിൽ നിന്ന് വരുന്ന യഥാർത്ഥ എറർ മെസ്സേജ് അലർട്ടിൽ കാണിക്കും
      alert(`Order failed: ${err.response?.data?.message || err.response?.data?.error || "Check backend console"}`);
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="cart-page">
      <nav className="cart-navbar">
        <button onClick={() => navigate(-1)} className="back-btn">
          <ArrowLeft size={20} /> Back to Shop
        </button>
        <h1 className="cart-page-title">Shopping Cart</h1>
        <div style={{ width: 100 }}></div>
      </nav>

      <main className="cart-content">
        {cart.length === 0 ? (
          <div className="empty-cart-container">
            <p className="empty-cart-msg">Your cart is empty.</p>
            <button onClick={() => navigate('/')} className="shop-now-btn">
              Shop Our Collection
            </button>
          </div>
        ) : (
          <div className="cart-layout">
            {/* Cart Items List */}
            <div className="cart-items-list">
              {cart.map((item) => (
                <div key={item._id} className="cart-page-item">
                  <img 
                    src={item.image || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"} 
                    alt={item.name} 
                    className="cart-item-img"
                  />
                  <div className="item-details">
                    <h3 className="item-title">{item.name}</h3>
                    <p className="item-price">${item.price}</p>
                  </div>
                  
                  <div className="qty-controls">
                    <button onClick={() => updateQty(item, 'decrease')} className="qty-btn">
                      <Minus size={16} />
                    </button>
                    <span className="qty-val">{item.qty}</span>
                    <button onClick={() => updateQty(item, 'increase')} className="qty-btn">
                      <Plus size={16} />
                    </button>
                  </div>

                  <div className="item-total-section">
                    <span className="item-total-price">${item.price * item.qty}</span>
                    <button onClick={() => removeFromCart(item._id)} className="delete-btn">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary Sidebar */}
            <div className="order-summary">
              <h3>Order Summary</h3>
              <hr />
              
              <div className="summary-row">
                <span>Subtotal:</span>
                <span>${subTotal}</span>
              </div>

              {/* Coupon Input Form */}
              <form onSubmit={handleApplyCoupon} className="coupon-form">
                <div className="coupon-input-wrapper">
                  <Tag size={16} className="coupon-icon" />
                  <input 
                    type="text" 
                    placeholder="Enter coupon code" 
                    value={couponInput}
                    onChange={(e) => {
                      setCouponInput(e.target.value);
                      if(couponError) setCouponError('');
                    }}
                    disabled={!!appliedCoupon}
                  />
                  
                  {/* Coupon input-il content undenkil clear button show cheyyam */}
                  {couponInput && !appliedCoupon && (
                    <button 
                      type="button" 
                      className="clear-input-btn"
                      onClick={() => setCouponInput('')}
                      style={{ background: 'none', color: '#9ca3af', padding: '0 5px', marginRight: '5px', border: 'none', cursor: 'pointer' }}
                    >
                      <X size={14} />
                    </button>
                  )}

                  <button type="submit" disabled={!couponInput.trim() || !!appliedCoupon}>
                    Apply
                  </button>
                </div>
              </form>

              {/* Coupons Dropdown Accordion */}
              <div className="coupon-dropdown-container">
                <button 
                  type="button" 
                  className="dropdown-toggle-btn"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  disabled={!!appliedCoupon}
                  style={{ opacity: appliedCoupon ? 0.5 : 1, cursor: appliedCoupon ? 'not-allowed' : 'pointer' }}
                >
                  <span>% View Available Offers</span>
                  {isDropdownOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                
                {isDropdownOpen && (
                  <div className="coupon-dropdown-list">
                    {Object.keys(COUPONS).map((code) => (
                      <div key={code} className="coupon-dropdown-item">
                        <div className="coupon-item-info">
                          <span className="coupon-badge-code">{code}</span>
                          <p className="coupon-desc">{COUPONS[code].desc}</p>
                        </div>
                        <button 
                          type="button" 
                          className="coupon-apply-link"
                          onClick={() => handleSelectCoupon(code)}
                        >
                          Select
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Success / Error Messages */}
              {couponError && <p className="coupon-error">{couponError}</p>}
              
              {appliedCoupon && (
                <div className="applied-coupon-tag">
                  <span>Code <b>{appliedCoupon}</b> applied ({discountPercent}% off)</span>
                  <button type="button" onClick={handleRemoveCoupon} className="remove-coupon-btn">
                    <X size={14} />
                  </button>
                </div>
              )}

              {discountAmount > 0 && (
                <div className="summary-row discount-row">
                  <span>Discount:</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}

              <div className="summary-row total-row">
                <span>Total Amount:</span>
                <span>${totalDue.toFixed(2)}</span>
              </div>
              
              {/* Click cheyyumpol handleCheckoutSubmit run cheyyunnu */}
              <button 
                onClick={handleCheckoutSubmit} 
                className="checkout-page-btn"
                disabled={loading || cart.length === 0}
              >
                {loading ? 'Processing...' : 'Proceed to Checkout'}
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Cart;
