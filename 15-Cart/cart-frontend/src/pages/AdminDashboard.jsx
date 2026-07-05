import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { LogOut, PlusCircle, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import "./AdminDashboard.css";

const AdminDashboard = () => {
  // Navigation tabs state ('add-product' or 'orders')
  const [activeTab, setActiveTab] = useState('add-product');
  
  // Product Form States
  const [product, setProduct] = useState({ name: '', price: '', description: '', image: null });
  const [message, setMessage] = useState('');
  
  // Orders State
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  // Orders load cheyyunna useEffect (Active tab 'orders' aavumpol mathram fetch cheyyunnu)
  useEffect(() => {
    if (activeTab === 'orders') {
      const token = localStorage.getItem('token');
      axios.get('http://localhost:5001/api/orders/admin/all', {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => setOrders(res.data))
      .catch(err => console.error('Failed to fetch orders:', err));
    }
  }, [activeTab]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    const formData = new FormData();

    formData.append('name', product.name);
    formData.append('price', product.price);
    formData.append('description', product.description);
    formData.append('image', product.image);

    try {
      await axios.post(
        'http://localhost:5001/api/products',
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data'
          }
        }
      );

      setMessage('Product added successfully!');
      setProduct({ name: '', price: '', description: '', image: null });
    } catch (err) {
      setMessage('Failed to add product.');
    }
  };

  return (
    <div className="admin-dashboard">
      {/* Navbar */}
      <nav className="admin-navbar">
        <h1 className="admin-logo">Admin Dashboard</h1>
        
        {/* Navigation Tabs built inline cleanly */}
        <div className="dashboard-tabs">
          <button 
            className={`tab-btn ${activeTab === 'add-product' ? 'active' : ''}`}
            onClick={() => { setActiveTab('add-product'); setMessage(''); }}
          >
            <PlusCircle size={16} /> Add Product
          </button>
          <button 
            className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            <ShoppingBag size={16} /> View Orders
          </button>
        </div>

        <button onClick={handleLogout} className="logout-btn">
          <LogOut size={18} /> Logout
        </button>
      </nav>

      <div className="dashboard-container">
        {/* TAB 1: Add Product Form */}
        {activeTab === 'add-product' && (
          <div className="admin-card">
            <h2 className="card-title">Add New Product</h2>
            <p className="card-subtitle">Publish products to your store</p>

            {message && <p className="message-box">{message}</p>}

            <form onSubmit={handleSubmit} className="product-form">
              <div className="form-group">
                <label>Product Name</label>
                <input
                  type="text"
                  placeholder="Enter product name"
                  value={product.name}
                  onChange={(e) => setProduct({ ...product, name: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Price ($)</label>
                <input
                  type="number"
                  placeholder="Enter price"
                  value={product.price}
                  onChange={(e) => setProduct({ ...product, price: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  rows="4"
                  placeholder="Write product description"
                  value={product.description}
                  onChange={(e) => setProduct({ ...product, description: e.target.value })}
                ></textarea>
              </div>

              <div className="form-group">
                <label>Choose Product Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setProduct({ ...product, image: e.target.files[0] })}
                />
              </div>

              <button type="submit" className="publish-btn">Publish Product</button>
            </form>
          </div>
        )}

        {/* TAB 2: View Orders Table */}
        {activeTab === 'orders' && (
          <div className="admin-orders-section">
            <h2 className="card-title">Customer Orders</h2>
            <p className="card-subtitle">Manage recent purchases and invoice tracking</p>
            
            {orders.length === 0 ? (
              <p className="no-orders-msg">No orders found.</p>
            ) : (
              <div className="table-responsive">
                <table className="orders-table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer Details</th>
                      <th>Purchased Items</th>
                      <th>Total Billing</th>
                      <th>Coupon Applied</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order._id}>
                        <td className="order-id">#{order._id.slice(-6).toUpperCase()}</td>
                        <td>
                          <div className="customer-name">{order.user?.name || 'Unknown User'}</div>
                          <div className="customer-email">{order.user?.email || '-'}</div>
                        </td>
                        <td>
                          <div className="items-list-cell">
                            {order.items?.map((item, idx) => (
                              <div key={idx} className="purchased-item-row">
                                • {item.name} <span className="item-qty-lbl">×{item.qty}</span>
                              </div>
                            ))}
                          </div>
                        </td>
                        <td className="order-amt-cell">
                          <div className="final-total">${order.totalAmount}</div>
                          {order.discountAmount > 0 && (
                            <span className="summary-discount-lbl">Saved ${order.discountAmount}</span>
                          )}
                        </td>
                        <td>
                          {order.couponApplied ? (
                            <span className="admin-coupon-badge">{order.couponApplied}</span>
                          ) : (
                            <span className="no-coupon-lbl">-</span>
                          )}
                        </td>
                        <td>
                          <span className={`status-badge ${order.status?.toLowerCase() || 'pending'}`}>
                            {order.status || 'Pending'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
