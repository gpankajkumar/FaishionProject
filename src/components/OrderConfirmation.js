import React from 'react';
import { FaCheckCircle, FaHome, FaShoppingBag } from 'react-icons/fa';
import './OrderConfirmation.css';

const OrderConfirmation = ({ orderDetails, onContinueShopping }) => {
  const orderNumber = Math.floor(Math.random() * 1000000) + 100000;

  return (
    <div className="confirmation-container">
      <div className="confirmation-card">
        <div className="confirmation-header">
          <div className="success-icon">
            <FaCheckCircle />
          </div>
          <h2>Order Confirmed!</h2>
          <p>Thank you for your purchase. Your order has been successfully placed.</p>
        </div>

        <div className="order-details">
          <div className="detail-row">
            <span className="detail-label">Order Number:</span>
            <span className="detail-value">#{orderNumber}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Order Date:</span>
            <span className="detail-value">{new Date().toLocaleDateString()}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Total Amount:</span>
            <span className="detail-value total">${orderDetails.totalPrice.toFixed(2)}</span>
          </div>
        </div>

        <div className="shipping-info">
          <h3>Shipping Information</h3>
          <div className="address-details">
            <p>{orderDetails.firstName} {orderDetails.lastName}</p>
            <p>{orderDetails.address}</p>
            <p>{orderDetails.city}, {orderDetails.state} {orderDetails.zipCode}</p>
            <p>Email: {orderDetails.email}</p>
            <p>Phone: {orderDetails.phone}</p>
          </div>
        </div>

        <div className="confirmation-actions">
          <button className="continue-shopping-btn" onClick={onContinueShopping}>
            <FaShoppingBag />
            Continue Shopping
          </button>
          <button className="home-btn" onClick={onContinueShopping}>
            <FaHome />
            Back to Home
          </button>
        </div>

        <div className="confirmation-footer">
          <p>You will receive an email confirmation shortly with tracking information.</p>
          <p>Estimated delivery: 3-5 business days</p>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation; 