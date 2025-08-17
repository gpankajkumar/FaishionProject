import React from 'react';
import { FaTrash, FaMinus, FaPlus } from 'react-icons/fa';
import './Cart.css';

const Cart = ({ cart, onRemoveFromCart, onUpdateQuantity, totalPrice, onCheckout }) => {
  if (cart.length === 0) {
    return (
      <div className="cart-sidebar">
        <div className="cart-header">
          <h3>Shopping Cart</h3>
        </div>
        <div className="empty-cart">
          <p>Your cart is empty</p>
          <p>Add some products to get started!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-sidebar">
      <div className="cart-header">
        <h3>Shopping Cart</h3>
        <span className="cart-item-count">{cart.length} items</span>
      </div>
      
      <div className="cart-items">
        {cart.map(item => (
          <div key={item.id} className="cart-item">
            <div className="cart-item-image">
              <img src={item.image} alt={item.name} />
            </div>
            
            <div className="cart-item-details">
              <h4>{item.name}</h4>
              <p className="cart-item-category">
                {item.category === 'men' ? "Men's Clothing" : 
                 item.category === 'women' ? "Women's Clothing" :
                 item.category === 'accessories' ? "Accessories" :
                 item.category === 'shoes' ? "Shoes" : "Clothing"}
              </p>
              <div className="cart-item-price">${item.price.toFixed(2)}</div>
            </div>
            
            <div className="cart-item-actions">
              <div className="quantity-controls">
                <button 
                  className="quantity-btn"
                  onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                >
                  <FaMinus />
                </button>
                <span className="quantity">{item.quantity}</span>
                <button 
                  className="quantity-btn"
                  onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                >
                  <FaPlus />
                </button>
              </div>
              
              <button 
                className="remove-btn"
                onClick={() => onRemoveFromCart(item.id)}
              >
                <FaTrash />
              </button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="cart-footer">
        <div className="cart-total">
          <span>Total:</span>
          <span className="total-price">${totalPrice.toFixed(2)}</span>
        </div>
        
        <button className="checkout-btn" onClick={onCheckout}>
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart; 