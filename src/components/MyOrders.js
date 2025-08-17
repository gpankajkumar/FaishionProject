import React, { useState } from 'react';
import { FaBox, FaTruck, FaCheckCircle, FaTimesCircle, FaEye, FaDownload, FaStar, FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa';
import './MyOrders.css';

const MyOrders = ({ user, onClose }) => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Mock order data - in real app this would come from API
  const [orders] = useState([
    {
      id: 'ORD-2024-001',
      date: '2024-01-15',
      status: 'delivered',
      total: 299.99,
      items: [
        { id: 1, name: 'Classic White T-Shirt', price: 29.99, quantity: 2, image: 'https://via.placeholder.com/60x60' },
        { id: 3, name: 'Denim Jeans', price: 89.99, quantity: 1, image: 'https://via.placeholder.com/60x60' },
        { id: 5, name: 'Leather Wallet', price: 49.99, quantity: 1, image: 'https://via.placeholder.com/60x60' }
      ],
      shippingAddress: {
        name: 'John Doe',
        street: '123 Main St',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA'
      },
      trackingNumber: 'TRK123456789',
      estimatedDelivery: '2024-01-20',
      deliveredDate: '2024-01-18'
    },
    {
      id: 'ORD-2024-002',
      date: '2024-01-10',
      status: 'shipped',
      total: 159.98,
      items: [
        { id: 2, name: 'Black Hoodie', price: 79.99, quantity: 1, image: 'https://via.placeholder.com/60x60' },
        { id: 4, name: 'Running Shoes', price: 79.99, quantity: 1, image: 'https://via.placeholder.com/60x60' }
      ],
      shippingAddress: {
        name: 'John Doe',
        street: '123 Main St',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA'
      },
      trackingNumber: 'TRK987654321',
      estimatedDelivery: '2024-01-25'
    },
    {
      id: 'ORD-2024-003',
      date: '2024-01-05',
      status: 'processing',
      total: 89.99,
      items: [
        { id: 6, name: 'Sunglasses', price: 89.99, quantity: 1, image: 'https://via.placeholder.com/60x60' }
      ],
      shippingAddress: {
        name: 'John Doe',
        street: '123 Main St',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA'
      }
    },
    {
      id: 'ORD-2023-012',
      date: '2023-12-20',
      status: 'delivered',
      total: 199.97,
      items: [
        { id: 7, name: 'Winter Jacket', price: 149.99, quantity: 1, image: 'https://via.placeholder.com/60x60' },
        { id: 8, name: 'Warm Scarf', price: 24.99, quantity: 2, image: 'https://via.placeholder.com/60x60' }
      ],
      shippingAddress: {
        name: 'John Doe',
        street: '123 Main St',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA'
      },
      trackingNumber: 'TRK456789123',
      estimatedDelivery: '2023-12-28',
      deliveredDate: '2023-12-26'
    }
  ]);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'delivered':
        return <FaCheckCircle className="status-icon delivered" />;
      case 'shipped':
        return <FaTruck className="status-icon shipped" />;
      case 'processing':
        return <FaBox className="status-icon processing" />;
      case 'cancelled':
        return <FaTimesCircle className="status-icon cancelled" />;
      default:
        return <FaBox className="status-icon" />;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'delivered':
        return 'Delivered';
      case 'shipped':
        return 'Shipped';
      case 'processing':
        return 'Processing';
      case 'cancelled':
        return 'Cancelled';
      default:
        return 'Unknown';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered':
        return '#28a745';
      case 'shipped':
        return '#007bff';
      case 'processing':
        return '#ffc107';
      case 'cancelled':
        return '#dc3545';
      default:
        return '#6c757d';
    }
  };

  const filteredOrders = orders.filter(order => {
    if (activeFilter === 'all') return true;
    return order.status === activeFilter;
  });

  const handleViewOrder = (order) => {
    setSelectedOrder(order);
  };

  const handleCloseOrderDetails = () => {
    setSelectedOrder(null);
  };

  const handleDownloadInvoice = (orderId) => {
    setIsLoading(true);
    // Simulate download
    setTimeout(() => {
      setIsLoading(false);
      alert(`Invoice for ${orderId} downloaded successfully!`);
    }, 1000);
  };

  const handleTrackOrder = (trackingNumber) => {
    if (trackingNumber) {
      window.open(`https://tracking.example.com/${trackingNumber}`, '_blank');
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatPrice = (price) => {
    return `$${price.toFixed(2)}`;
  };

  if (selectedOrder) {
    return (
      <div className="orders-page">
        <div className="orders-container">
          <div className="orders-header">
            <button className="back-btn" onClick={handleCloseOrderDetails}>
              ← Back to Orders
            </button>
            <h2>Order Details</h2>
            <button className="close-btn" onClick={onClose}>×</button>
          </div>

          <div className="order-details">
            <div className="order-info">
              <div className="order-header">
                <h3>Order #{selectedOrder.id}</h3>
                <div className="order-status">
                  {getStatusIcon(selectedOrder.status)}
                  <span style={{ color: getStatusColor(selectedOrder.status) }}>
                    {getStatusText(selectedOrder.status)}
                  </span>
                </div>
              </div>

              <div className="order-meta">
                <div className="meta-item">
                  <FaCalendarAlt />
                  <span>Ordered: {formatDate(selectedOrder.date)}</span>
                </div>
                {selectedOrder.estimatedDelivery && (
                  <div className="meta-item">
                    <FaTruck />
                    <span>Estimated Delivery: {formatDate(selectedOrder.estimatedDelivery)}</span>
                  </div>
                )}
                {selectedOrder.deliveredDate && (
                  <div className="meta-item">
                    <FaCheckCircle />
                    <span>Delivered: {formatDate(selectedOrder.deliveredDate)}</span>
                  </div>
                )}
                {selectedOrder.trackingNumber && (
                  <div className="meta-item">
                    <FaTruck />
                    <span>Tracking: {selectedOrder.trackingNumber}</span>
                  </div>
                )}
              </div>

              <div className="shipping-address">
                <h4>Shipping Address</h4>
                <div className="address-details">
                  <FaMapMarkerAlt />
                  <div>
                    <p>{selectedOrder.shippingAddress.name}</p>
                    <p>{selectedOrder.shippingAddress.street}</p>
                    <p>{selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state} {selectedOrder.shippingAddress.zipCode}</p>
                    <p>{selectedOrder.shippingAddress.country}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="order-items">
              <h4>Order Items</h4>
              {selectedOrder.items.map((item, index) => (
                <div key={index} className="order-item">
                  <img src={item.image} alt={item.name} className="item-image" />
                  <div className="item-details">
                    <h5>{item.name}</h5>
                    <p>Quantity: {item.quantity}</p>
                    <p>Price: {formatPrice(item.price)}</p>
                  </div>
                  <div className="item-total">
                    {formatPrice(item.price * item.quantity)}
                  </div>
                </div>
              ))}
            </div>

            <div className="order-summary">
              <div className="summary-row">
                <span>Subtotal:</span>
                <span>{formatPrice(selectedOrder.total)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping:</span>
                <span>Free</span>
              </div>
              <div className="summary-row total">
                <span>Total:</span>
                <span>{formatPrice(selectedOrder.total)}</span>
              </div>
            </div>

            <div className="order-actions">
              {selectedOrder.trackingNumber && (
                <button 
                  className="track-btn"
                  onClick={() => handleTrackOrder(selectedOrder.trackingNumber)}
                >
                  <FaTruck />
                  Track Package
                </button>
              )}
              <button 
                className="download-btn"
                onClick={() => handleDownloadInvoice(selectedOrder.id)}
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <div className="spinner"></div>
                    Downloading...
                  </>
                ) : (
                  <>
                    <FaDownload />
                    Download Invoice
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <div className="orders-container">
        <div className="orders-header">
          <h2>My Orders</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="orders-content">
          <div className="orders-filters">
            <button 
              className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
              onClick={() => setActiveFilter('all')}
            >
              All Orders
            </button>
            <button 
              className={`filter-btn ${activeFilter === 'processing' ? 'active' : ''}`}
              onClick={() => setActiveFilter('processing')}
            >
              Processing
            </button>
            <button 
              className={`filter-btn ${activeFilter === 'shipped' ? 'active' : ''}`}
              onClick={() => setActiveFilter('shipped')}
            >
              Shipped
            </button>
            <button 
              className={`filter-btn ${activeFilter === 'delivered' ? 'active' : ''}`}
              onClick={() => setActiveFilter('delivered')}
            >
              Delivered
            </button>
          </div>

          <div className="orders-list">
            {filteredOrders.length === 0 ? (
              <div className="no-orders">
                <FaBox />
                <h3>No orders found</h3>
                <p>You haven't placed any orders yet.</p>
              </div>
            ) : (
              filteredOrders.map((order) => (
                <div key={order.id} className="order-card">
                  <div className="order-header">
                    <div className="order-info">
                      <h4>Order #{order.id}</h4>
                      <p className="order-date">{formatDate(order.date)}</p>
                    </div>
                    <div className="order-status">
                      {getStatusIcon(order.status)}
                      <span style={{ color: getStatusColor(order.status) }}>
                        {getStatusText(order.status)}
                      </span>
                    </div>
                  </div>

                  <div className="order-items-preview">
                    {order.items.slice(0, 3).map((item, index) => (
                      <div key={index} className="item-preview">
                        <img src={item.image} alt={item.name} />
                        <span>{item.name}</span>
                        <span>x{item.quantity}</span>
                      </div>
                    ))}
                    {order.items.length > 3 && (
                      <div className="more-items">
                        +{order.items.length - 3} more items
                      </div>
                    )}
                  </div>

                  <div className="order-footer">
                    <div className="order-total">
                      <span>Total:</span>
                      <span className="total-amount">{formatPrice(order.total)}</span>
                    </div>
                    <div className="order-actions">
                      <button 
                        className="view-btn"
                        onClick={() => handleViewOrder(order)}
                      >
                        <FaEye />
                        View Details
                      </button>
                      {order.trackingNumber && (
                        <button 
                          className="track-btn"
                          onClick={() => handleTrackOrder(order.trackingNumber)}
                        >
                          <FaTruck />
                          Track
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyOrders; 