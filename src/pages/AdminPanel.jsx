import React, { useState } from 'react';
import './AdminPanel.css';

const AdminPanel = ({ orders, products, updateOrderStatus, updateProduct, addProduct, deleteProduct, featuredProductIds, setFeaturedProductIds, news, setNews, offers, setOffers }) => {
  const [filter, setFilter] = useState('All');
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showAddForm, setShowAddForm] = useState(false);
  const [showNewsForm, setShowNewsForm] = useState(false);
  const [showOfferForm, setShowOfferForm] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: 'Premium Cuts',
    price: '',
    unit: 'per kg',
    image: '',
    description: ''
  });
  const [newNews, setNewNews] = useState({
    title: '',
    description: '',
    date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
    image: ''
  });
  const [newOffer, setNewOffer] = useState({
    title: '',
    description: '',
    icon: '🎉',
    color: '#FF6B6B'
  });

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'admin123') {
      setIsAuthenticated(true);
    } else {
      alert('Invalid password');
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getFilteredOrders = () => {
    if (filter === 'All') return orders;
    return orders.filter(order => order.status === filter);
  };

  const calculateStats = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todayOrders = orders.filter(order => {
      const orderDate = new Date(order.date);
      orderDate.setHours(0, 0, 0, 0);
      return orderDate.getTime() === today.getTime();
    });

    const todayEarnings = todayOrders.reduce((sum, order) => sum + order.total, 0);
    const totalEarnings = orders.reduce((sum, order) => sum + order.total, 0);
    const totalSales = orders.length;
    const todaySales = todayOrders.length;
    const pendingOrders = orders.filter(o => o.status === 'Pending').length;
    const deliveredOrders = orders.filter(o => o.status === 'Delivered').length;

    return {
      todayEarnings,
      totalEarnings,
      totalSales,
      todaySales,
      pendingOrders,
      deliveredOrders
    };
  };

  const stats = calculateStats();

  const statuses = ['Pending', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'];
  const statusColors = {
    'Pending': '#F39C12',
    'Confirmed': '#3498DB',
    'Preparing': '#9B59B6',
    'Out for Delivery': '#E67E22',
    'Delivered': '#2ECC71',
    'Cancelled': '#E74C3C'
  };

  const handleProductUpdate = (productId, field, value) => {
    updateProduct(productId, { [field]: value });
  };

  const handleImageUpload = (productId, event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        handleProductUpdate(productId, 'image', reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageChange = (productId, currentImage) => {
    const newImage = prompt('Enter new image URL:', currentImage);
    if (newImage) {
      handleProductUpdate(productId, 'image', newImage);
    }
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.price || !newProduct.image) {
      alert('Please fill in all required fields');
      return;
    }
    addProduct({
      ...newProduct,
      price: parseInt(newProduct.price)
    });
    setNewProduct({
      name: '',
      category: 'Premium Cuts',
      price: '',
      unit: 'per kg',
      image: '',
      description: ''
    });
    setShowAddForm(false);
  };

  const handleNewProductImage = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewProduct({ ...newProduct, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddNews = (e) => {
    e.preventDefault();
    if (!newNews.title || !newNews.image) {
      alert('Please fill in title and image');
      return;
    }
    setNews([...news, { ...newNews, id: Date.now() }]);
    setNewNews({
      title: '',
      description: '',
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
      image: ''
    });
    setShowNewsForm(false);
  };

  const handleNewsImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewNews({ ...newNews, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const deleteNews = (newsId) => {
    if (window.confirm('Delete this news item?')) {
      setNews(news.filter(item => item.id !== newsId));
    }
  };

  const handleAddOffer = (e) => {
    e.preventDefault();
    if (!newOffer.title || !newOffer.description) {
      alert('Please fill in all fields');
      return;
    }
    setOffers([...offers, { ...newOffer, id: Date.now() }]);
    setNewOffer({
      title: '',
      description: '',
      icon: '🎉',
      color: '#FF6B6B'
    });
    setShowOfferForm(false);
  };

  const deleteOffer = (offerId) => {
    if (window.confirm('Delete this offer?')) {
      setOffers(offers.filter(offer => offer.id !== offerId));
    }
  };

  const toggleFeatured = (productId) => {
    if (featuredProductIds.includes(productId)) {
      setFeaturedProductIds(featuredProductIds.filter(id => id !== productId));
    } else {
      if (featuredProductIds.length >= 4) {
        alert('Maximum 4 featured products allowed');
        return;
      }
      setFeaturedProductIds([...featuredProductIds, productId]);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="admin-login">
        <div className="login-box">
          <div className="login-icon">👨‍💼</div>
          <h1>Admin Login</h1>
          <p className="login-subtitle">Capital Cuts Management Panel</p>
          <form onSubmit={handleLogin}>
            <div className="input-group">
              <label htmlFor="admin-password">Password</label>
              <input
                id="admin-password"
                type="password"
                placeholder="Enter admin password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
            </div>
            <button type="submit" className="btn btn-primary">Login to Dashboard</button>
          </form>
          <div className="login-help">
            <p className="help-text">👉 Default Password: <code>admin123</code></p>
            <p className="help-note">For security, change this password in the code before deployment</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <div className="container">
          <h1>Admin Panel - Capital Cuts</h1>
          <button className="btn btn-outline" onClick={() => setIsAuthenticated(false)}>
            Logout
          </button>
        </div>
      </div>

      <div className="container">
        <div className="admin-tabs">
          <button
            className={`tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            📊 Dashboard
          </button>
          <button
            className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            📦 Orders ({orders.length})
          </button>
          <button
            className={`tab-btn ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            🛍️ Products ({products.length})
          </button>
          <button
            className={`tab-btn ${activeTab === 'content' ? 'active' : ''}`}
            onClick={() => setActiveTab('content')}
          >
            ✨ Content
          </button>
        </div>

        {activeTab === 'dashboard' && (
          <div className="dashboard-content">
            <h2 className="section-heading">Sales & Earnings Overview</h2>
            
            <div className="admin-stats">
              <div className="stat-card earnings">
                <div className="stat-icon">💰</div>
                <div className="stat-info">
                  <div className="stat-value">Rs. {stats.todayEarnings.toLocaleString()}</div>
                  <div className="stat-label">Today's Earnings</div>
                </div>
              </div>
              <div className="stat-card total-earnings">
                <div className="stat-icon">💵</div>
                <div className="stat-info">
                  <div className="stat-value">Rs. {stats.totalEarnings.toLocaleString()}</div>
                  <div className="stat-label">Total Earnings</div>
                </div>
              </div>
              <div className="stat-card sales">
                <div className="stat-icon">📈</div>
                <div className="stat-info">
                  <div className="stat-value">{stats.todaySales}</div>
                  <div className="stat-label">Today's Sales</div>
                </div>
              </div>
              <div className="stat-card total-sales">
                <div className="stat-icon">🎯</div>
                <div className="stat-info">
                  <div className="stat-value">{stats.totalSales}</div>
                  <div className="stat-label">Total Sales</div>
                </div>
              </div>
              <div className="stat-card pending">
                <div className="stat-icon">⏳</div>
                <div className="stat-info">
                  <div className="stat-value">{stats.pendingOrders}</div>
                  <div className="stat-label">Pending Orders</div>
                </div>
              </div>
              <div className="stat-card delivered">
                <div className="stat-icon">✅</div>
                <div className="stat-info">
                  <div className="stat-value">{stats.deliveredOrders}</div>
                  <div className="stat-label">Delivered</div>
                </div>
              </div>
            </div>

            <div className="recent-orders-preview">
              <h3>Recent Orders (Last 5)</h3>
              <div className="orders-table">
                {orders.slice(-5).reverse().map(order => (
                  <div key={order.id} className="order-row-mini">
                    <div className="order-info-mini">
                      <span className="order-id">#{order.id}</span>
                      <span className="order-customer">{order.name}</span>
                    </div>
                    <div className="order-details-mini">
                      <span className="order-total">Rs. {order.total}</span>
                      <span className="order-status-mini" style={{ background: statusColors[order.status] }}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="orders-content">
            <h2 className="section-heading">Order Management</h2>
            
            <div className="filter-tabs">
              {['All', ...statuses].map(status => (
                <button
                  key={status}
                  className={`filter-tab ${filter === status ? 'active' : ''}`}
                  onClick={() => setFilter(status)}
                >
                  {status}
                  {status !== 'All' && <span className="count">
                    {orders.filter(o => o.status === status).length}
                  </span>}
                </button>
              ))}
            </div>

            <div className="orders-table">
              {getFilteredOrders().length === 0 ? (
                <div className="no-orders">No orders found</div>
              ) : (
                getFilteredOrders().reverse().map(order => (
                  <div key={order.id} className="order-row">
                    <div className="order-info">
                      <h3>Order #{order.id}</h3>
                      <p className="order-date">{formatDate(order.date)}</p>
                      <div className="customer-info">
                        <p><strong>{order.name}</strong></p>
                        <p>{order.phone}</p>
                        <p className="address">{order.address}, {order.city}</p>
                      </div>
                    </div>
                    <div className="order-items">
                      <strong>Items:</strong>
                      {order.items.map(item => (
                        <div key={item.id}>{item.name} x{item.quantity}</div>
                      ))}
                    </div>
                    <div className="order-total">
                      <strong>Rs. {order.total}</strong>
                    </div>
                    <div className="order-status-control">
                      <select
                        value={order.status}
                        onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                        style={{ borderColor: statusColors[order.status] }}
                      >
                        {statuses.map(status => (
                          <option key={status} value={status}>{status}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div className="products-content">
            <div className="products-header">
              <h2 className="section-heading">Product Management</h2>
              <button 
                className="btn btn-primary add-product-btn"
                onClick={() => setShowAddForm(!showAddForm)}
              >
                {showAddForm ? '✖ Cancel' : '➕ Add New Product'}
              </button>
            </div>

            {showAddForm && (
              <div className="add-product-form">
                <h3>Add New Product</h3>
                <form onSubmit={handleAddProduct}>
                  <div className="form-row-admin">
                    <div className="form-group">
                      <label>Product Name *</label>
                      <input
                        type="text"
                        value={newProduct.name}
                        onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                        placeholder="e.g., Chicken Breast"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Category *</label>
                      <select
                        value={newProduct.category}
                        onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                      >
                        <option value="Premium Cuts">Premium Cuts</option>
                        <option value="Popular">Popular</option>
                        <option value="Economy">Economy</option>
                        <option value="Ground">Ground</option>
                        <option value="Special Packs">Special Packs</option>
                        <option value="Marinated">Marinated</option>
                        <option value="Special Cuts">Special Cuts</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-row-admin">
                    <div className="form-group">
                      <label>Price (Rs.) *</label>
                      <input
                        type="number"
                        value={newProduct.price}
                        onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                        placeholder="e.g., 850"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Unit *</label>
                      <select
                        value={newProduct.unit}
                        onChange={(e) => setNewProduct({ ...newProduct, unit: e.target.value })}
                      >
                        <option value="per kg">per kg</option>
                        <option value="per piece">per piece</option>
                        <option value="per pack">per pack</option>
                        <option value="500g pack">500g pack</option>
                        <option value="1 kg pack">1 kg pack</option>
                        <option value="2 kg pack">2 kg pack</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Description *</label>
                    <textarea
                      value={newProduct.description}
                      onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                      placeholder="Product description"
                      rows="3"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Product Image *</label>
                    <div className="image-upload-section">
                      <input
                        type="file"
                        accept="image/*"
                        id="new-product-image"
                        style={{ display: 'none' }}
                        onChange={handleNewProductImage}
                      />
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => document.getElementById('new-product-image').click()}
                      >
                        📁 Upload Image
                      </button>
                      <span className="or-text">OR</span>
                      <input
                        type="text"
                        value={newProduct.image}
                        onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                        placeholder="Enter image URL"
                        className="image-url-input"
                      />
                    </div>
                    {newProduct.image && (
                      <div className="image-preview">
                        <img src={newProduct.image} alt="Preview" />
                      </div>
                    )}
                  </div>

                  <button type="submit" className="btn btn-primary submit-product-btn">
                    ✔ Add Product
                  </button>
                </form>
              </div>
            )}
            
            <div className="products-grid-admin">
              {products.map(product => (
                <div key={product.id} className="product-card-admin">
                  <button
                    className="delete-product-btn"
                    onClick={() => deleteProduct(product.id)}
                    title="Delete Product"
                  >
                    🗑️
                  </button>
                  {featuredProductIds.includes(product.id) && (
                    <div className="featured-star">⭐</div>
                  )}
                  <div className="product-image-admin">
                    <img src={product.image} alt={product.name} />
                    <div className="image-buttons">
                      <input
                        type="file"
                        accept="image/*"
                        id={`upload-${product.id}`}
                        style={{ display: 'none' }}
                        onChange={(e) => handleImageUpload(product.id, e)}
                      />
                      <button 
                        className="change-image-btn upload-btn"
                        onClick={() => document.getElementById(`upload-${product.id}`).click()}
                        title="Upload Image"
                      >
                        📁 Upload
                      </button>
                      <button 
                        className="change-image-btn url-btn"
                        onClick={() => handleImageChange(product.id, product.image)}
                        title="Enter URL"
                      >
                        🔗 URL
                      </button>
                    </div>
                  </div>
                  <div className="product-details-admin">
                    <h3>{product.name}</h3>
                    <p className="product-category">{product.category}</p>
                    
                    <div className="product-edit-field">
                      <label>Price (Rs.):</label>
                      <input
                        type="number"
                        value={product.price}
                        onChange={(e) => handleProductUpdate(product.id, 'price', parseInt(e.target.value))}
                        className="price-input"
                      />
                    </div>

                    <div className="product-edit-field">
                      <label>Stock Status:</label>
                      <select
                        value={product.inStock ? 'in-stock' : 'out-of-stock'}
                        onChange={(e) => handleProductUpdate(product.id, 'inStock', e.target.value === 'in-stock')}
                        className="stock-select"
                      >
                        <option value="in-stock">In Stock</option>
                        <option value="out-of-stock">Out of Stock</option>
                      </select>
                    </div>

                    <div className="stock-indicator">
                      {product.inStock ? (
                        <span className="in-stock">✅ In Stock</span>
                      ) : (
                        <span className="out-of-stock">❌ Out of Stock</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Content Tab */}
        {activeTab === 'content' && (
          <div className="content-management">
            <h2 className="section-heading">Content Management</h2>

            {/* Featured Products Section */}
            <div className="content-section">
              <h3>Featured Products (Max 4)</h3>
              <p className="section-desc">Click products to toggle featured status</p>
              <div className="featured-products-grid">
                {products.map(product => (
                  <div
                    key={product.id}
                    className={`featured-product-card ${featuredProductIds.includes(product.id) ? 'is-featured' : ''}`}
                    onClick={() => toggleFeatured(product.id)}
                  >
                    {featuredProductIds.includes(product.id) && (
                      <div className="featured-badge">⭐ Featured</div>
                    )}
                    <img src={product.image} alt={product.name} />
                    <p>{product.name}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* News Section */}
            <div className="content-section">
              <div className="section-header">
                <h3>News & Updates</h3>
                <button className="btn btn-secondary" onClick={() => setShowNewsForm(!showNewsForm)}>
                  {showNewsForm ? '✖ Cancel' : '➕ Add News'}
                </button>
              </div>

              {showNewsForm && (
                <form className="content-form" onSubmit={handleAddNews}>
                  <input
                    type="text"
                    placeholder="News Title"
                    value={newNews.title}
                    onChange={(e) => setNewNews({...newNews, title: e.target.value})}
                    required
                  />
                  <textarea
                    placeholder="Description"
                    value={newNews.description}
                    onChange={(e) => setNewNews({...newNews, description: e.target.value})}
                  />
                  <div className="image-upload-section">
                    <input
                      type="file"
                      accept="image/*"
                      id="news-image"
                      style={{display: 'none'}}
                      onChange={handleNewsImageUpload}
                    />
                    <button type="button" className="btn btn-secondary" onClick={() => document.getElementById('news-image').click()}>
                      📁 Upload Image
                    </button>
                    <span className="or-text">OR</span>
                    <input
                      type="text"
                      placeholder="Image URL"
                      value={newNews.image}
                      onChange={(e) => setNewNews({...newNews, image: e.target.value})}
                    />
                  </div>
                  {newNews.image && <img src={newNews.image} alt="Preview" className="image-preview-small" />}
                  <button type="submit" className="btn btn-primary">Add News</button>
                </form>
              )}

              <div className="news-list">
                {news.map(item => (
                  <div key={item.id} className="news-item-admin">
                    <img src={item.image} alt={item.title} />
                    <div className="news-content">
                      <h4>{item.title}</h4>
                      <p>{item.description}</p>
                      <span className="date">{item.date}</span>
                    </div>
                    <button className="delete-btn-small" onClick={() => deleteNews(item.id)}>🗑️</button>
                  </div>
                ))}
              </div>
            </div>

            {/* Offers Section */}
            <div className="content-section">
              <div className="section-header">
                <h3>Special Offers</h3>
                <button className="btn btn-secondary" onClick={() => setShowOfferForm(!showOfferForm)}>
                  {showOfferForm ? '✖ Cancel' : '➕ Add Offer'}
                </button>
              </div>

              {showOfferForm && (
                <form className="content-form" onSubmit={handleAddOffer}>
                  <input
                    type="text"
                    placeholder="Offer Title"
                    value={newOffer.title}
                    onChange={(e) => setNewOffer({...newOffer, title: e.target.value})}
                    required
                  />
                  <textarea
                    placeholder="Description"
                    value={newOffer.description}
                    onChange={(e) => setNewOffer({...newOffer, description: e.target.value})}
                  />
                  <input
                    type="text"
                    placeholder="Icon (emoji)"
                    value={newOffer.icon}
                    onChange={(e) => setNewOffer({...newOffer, icon: e.target.value})}
                  />
                  <input
                    type="color"
                    value={newOffer.color}
                    onChange={(e) => setNewOffer({...newOffer, color: e.target.value})}
                  />
                  <button type="submit" className="btn btn-primary">Add Offer</button>
                </form>
              )}

              <div className="offers-list">
                {offers.map(offer => (
                  <div key={offer.id} className="offer-item-admin" style={{borderLeft: `4px solid ${offer.color}`}}>
                    <span className="offer-icon-large">{offer.icon}</span>
                    <div className="offer-content">
                      <h4>{offer.title}</h4>
                      <p>{offer.description}</p>
                    </div>
                    <button className="delete-btn-small" onClick={() => deleteOffer(offer.id)}>🗑️</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
