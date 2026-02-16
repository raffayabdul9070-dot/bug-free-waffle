import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import './TrackOrder.css';

const TrackOrder = ({ orders }) => {
  const location = useLocation();
  const [searchId, setSearchId] = useState('');
  const [foundOrder, setFoundOrder] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (location.state?.orderId && location.state?.justPlaced) {
      const order = orders.find(o => o.id === location.state.orderId);
      setFoundOrder(order);
      setSearchId(order?.id.toString() || '');
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 5000);
    }
  }, [location, orders]);

  const handleSearch = (e) => {
    e.preventDefault();
    const order = orders.find(o => o.id.toString() === searchId);
    setFoundOrder(order || null);
  };

  const getStatusInfo = (status) => {
    const statuses = {
      'Pending': {
        icon: '⏳',
        color: '#F39C12',
        message: 'Your order has been received and is being processed'
      },
      'Confirmed': {
        icon: '✅',
        color: '#3498DB',
        message: 'Your order has been confirmed and is being prepared'
      },
      'Preparing': {
        icon: '👨‍🍳',
        color: '#9B59B6',
        message: 'Your order is being carefully prepared'
      },
      'Out for Delivery': {
        icon: '🚚',
        color: '#E67E22',
        message: 'Your order is on its way to you'
      },
      'Delivered': {
        icon: '🎉',
        color: '#2ECC71',
        message: 'Your order has been delivered. Enjoy!'
      },
      'Cancelled': {
        icon: '❌',
        color: '#E74C3C',
        message: 'This order has been cancelled'
      }
    };
    return statuses[status] || statuses['Pending'];
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="track-order-page">
      <div className="container">
        <h1 className="page-title fade-in-up">Track Your Order</h1>
        
        {showSuccess && (
          <div className="success-message fade-in-up">
            <div className="success-icon">🎉</div>
            <div className="success-text">
              <h3>Order Placed Successfully!</h3>
              <p>Your order ID is: <strong>{foundOrder?.id}</strong></p>
            </div>
          </div>
        )}

        <div className="track-search fade-in-up">
          <form onSubmit={handleSearch}>
            <div className="search-input-wrapper">
              <input
                type="text"
                placeholder="Enter your Order ID"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
              />
              <button type="submit" className="btn btn-primary">
                Track Order
              </button>
            </div>
          </form>
        </div>

        {foundOrder ? (
          <div className="order-details fade-in-up">
            <div className="order-header">
              <div className="order-id-section">
                <h2>Order #{foundOrder.id}</h2>
                <p className="order-date">{formatDate(foundOrder.date)}</p>
              </div>
              <div className="order-status-badge" style={{ background: getStatusInfo(foundOrder.status).color }}>
                {getStatusInfo(foundOrder.status).icon} {foundOrder.status}
              </div>
            </div>

            <div className="status-timeline">
              <div className={`status-step ${['Pending', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered'].indexOf(foundOrder.status) >= 0 ? 'completed' : ''}`}>
                <div className="step-icon">⏳</div>
                <div className="step-label">Pending</div>
              </div>
              <div className="timeline-line"></div>
              <div className={`status-step ${['Confirmed', 'Preparing', 'Out for Delivery', 'Delivered'].indexOf(foundOrder.status) >= 0 ? 'completed' : ''}`}>
                <div className="step-icon">✅</div>
                <div className="step-label">Confirmed</div>
              </div>
              <div className="timeline-line"></div>
              <div className={`status-step ${['Preparing', 'Out for Delivery', 'Delivered'].indexOf(foundOrder.status) >= 0 ? 'completed' : ''}`}>
                <div className="step-icon">👨‍🍳</div>
                <div className="step-label">Preparing</div>
              </div>
              <div className="timeline-line"></div>
              <div className={`status-step ${['Out for Delivery', 'Delivered'].indexOf(foundOrder.status) >= 0 ? 'completed' : ''}`}>
                <div className="step-icon">🚚</div>
                <div className="step-label">Out for Delivery</div>
              </div>
              <div className="timeline-line"></div>
              <div className={`status-step ${foundOrder.status === 'Delivered' ? 'completed' : ''}`}>
                <div className="step-icon">🎉</div>
                <div className="step-label">Delivered</div>
              </div>
            </div>

            <div className="status-message">
              <div className="message-icon" style={{ color: getStatusInfo(foundOrder.status).color }}>
                {getStatusInfo(foundOrder.status).icon}
              </div>
              <p>{getStatusInfo(foundOrder.status).message}</p>
            </div>

            <div className="order-info-grid">
              <div className="info-card">
                <h3>Customer Information</h3>
                <div className="info-item">
                  <span className="info-label">Name:</span>
                  <span className="info-value">{foundOrder.name}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Phone:</span>
                  <span className="info-value">{foundOrder.phone}</span>
                </div>
                {foundOrder.email && (
                  <div className="info-item">
                    <span className="info-label">Email:</span>
                    <span className="info-value">{foundOrder.email}</span>
                  </div>
                )}
              </div>

              <div className="info-card">
                <h3>Delivery Address</h3>
                <p className="address-text">{foundOrder.address}</p>
                <p className="city-text">{foundOrder.city}</p>
              </div>
            </div>

            <div className="order-items-section">
              <h3>Order Items</h3>
              <div className="order-items-list">
                {foundOrder.items.map(item => (
                  <div key={item.id} className="order-item">
                    <img src={item.image} alt={item.name} />
                    <div className="item-details">
                      <h4>{item.name}</h4>
                      <p>Quantity: {item.quantity}</p>
                    </div>
                    <div className="item-price">
                      Rs. {item.price * item.quantity}
                    </div>
                  </div>
                ))}
              </div>

              <div className="order-total-section">
                <div className="total-row">
                  <span>Subtotal:</span>
                  <span>Rs. {foundOrder.subtotal}</span>
                </div>
                <div className="total-row">
                  <span>Delivery:</span>
                  <span>{foundOrder.deliveryFee === 0 ? 'FREE' : `Rs. ${foundOrder.deliveryFee}`}</span>
                </div>
                <div className="total-row grand-total">
                  <span>Total:</span>
                  <span>Rs. {foundOrder.total}</span>
                </div>
              </div>
            </div>
          </div>
        ) : searchId && (
          <div className="no-order fade-in-up">
            <div className="no-order-icon">🔍</div>
            <h3>Order Not Found</h3>
            <p>We couldn't find an order with ID: <strong>{searchId}</strong></p>
            <p>Please check your order ID and try again</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrackOrder;
