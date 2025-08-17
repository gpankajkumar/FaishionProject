import React from 'react';
import { FaShoppingBag } from 'react-icons/fa';
import './Logo.css';

const Logo = () => {
  return (
    <div className="logo">
      <div className="logo-icon">
        <FaShoppingBag />
      </div>
      <div className="logo-text">
        <h1>PankaJ Fashion </h1>
        <span className="logo-tagline">Style & Elegance</span>
      </div>
    </div>
  );
};

export default Logo; 