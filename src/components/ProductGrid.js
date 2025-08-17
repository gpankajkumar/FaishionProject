import React from 'react';
import ProductCard from './ProductCard';
import './ProductGrid.css';

const ProductGrid = ({ products, onAddToCart }) => {
  return (
    <div className="product-grid-container">
      <div className="product-grid">
        {products.map(product => (
          <ProductCard 
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
      {products.length === 0 && (
        <div className="no-products">
          <h3>No products found</h3>
          <p>Try selecting a different category</p>
        </div>
      )}
    </div>
  );
};

export default ProductGrid; 