import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle, ShoppingBag, ArrowLeft } from 'lucide-react';
import './Invoice.css';

const Invoice = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Cart-ൽ നിന്ന് പാസ്സ് ചെയ്ത ഓർഡർ ഡീറ്റെയിൽസ് എടുക്കുന്നു
  const order = location.state?.order;

  if (!order) {
    return (
      <div className="invoice-page" style={{ textAlign: 'center', padding: '5rem 1rem' }}>
        <p>No active invoice found.</p>
        <button onClick={() => navigate('/')} className="invoice-confirm-btn" style={{ width: 'auto' }}>Go to Shop</button>
      </div>
    );
  }

  return (
    <div className="invoice-page">
      <div className="invoice-wrapper">
        
        {/* Success Alert Icon */}
        <div className="success-banner">
          <CheckCircle size={48} color="#10b981" />
          <h2>Order Placed Successfully!</h2>
          <p>Thank you for shopping with us.</p>
        </div>

        {/* Premium Invoice Card */}
        <div className="bill-card unique-invoice-card">
          <div className="invoice-header">
            <div>
              <h2 className="invoice-brand">Storefront</h2>
              <p className="invoice-id-header">Order ID: #{order._id.slice(-6).toUpperCase()}</p>
              <p className="invoice-date-header">Date: {new Date(order.createdAt).toLocaleDateString()}</p>
            </div>
            <ShoppingBag size={28} className="invoice-logo-icon" />
          </div>

          <hr className="invoice-hr" />
          
          <h3 className="invoice-section-title">Purchased Items</h3>
          <div className="bill-items">
            {order.items?.map((item, idx) => (
              <div key={idx} className="bill-item-row">
                <span className="invoice-item-name">{item.name} <span className="invoice-item-qty">x{item.qty}</span></span>
                <span className="invoice-item-price">${(item.price * item.qty).toFixed(2)}</span>
              </div>
            ))}
          </div>
          
          <hr className="invoice-hr" />

          <div className="invoice-summary-details">
            <div className="bill-row">
              <span>Subtotal</span> 
              <span>${order.subTotal?.toFixed(2)}</span>
            </div>
            
            {order.discountAmount > 0 && (
              <div className="bill-row discount">
                <span>Discount ({order.couponApplied})</span> 
                <span>-${order.discountAmount?.toFixed(2)}</span>
              </div>
            )}
            
            <div className="bill-row total">
              <span>Total Paid</span> 
              <span>${order.totalAmount?.toFixed(2)}</span>
            </div>
          </div>

          <button onClick={() => navigate('/')} className="invoice-confirm-btn">
            <ArrowLeft size={16} style={{ marginRight: '8px' }} /> Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default Invoice;
