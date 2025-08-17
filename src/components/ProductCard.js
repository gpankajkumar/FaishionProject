import React from 'react';
import { FaShoppingCart, FaHeart } from 'react-icons/fa';
import './ProductCard.css';

const ProductCard = ({ product, onAddToCart }) => {
  const handleAddToCart = (e) => {
    e.preventDefault();
    onAddToCart(product);
  };

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        <div className="product-overlay">
          <button className="wishlist-btn">
            <FaHeart />
          </button>
        </div>
      </div>
      
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-category">
          {product.category === 'men' ? "Men's Clothing" : 
           product.category === 'women' ? "Women's Clothing" :
           product.category === 'accessories' ? "Accessories" :
           product.category === 'shoes' ? "Shoes" : "Clothing"}
        </p>
        <div className="product-price">${product.price.toFixed(2)}</div>
        
        <button 
          className="add-to-cart-btn"
          onClick={handleAddToCart}
        >
          <FaShoppingCart />
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard; 