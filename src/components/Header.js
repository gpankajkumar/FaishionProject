import React from 'react';
import { FaShoppingCart, FaUser } from 'react-icons/fa';
import UserProfile from './UserProfile';
import Logo from './Logo';
import './Header.css';

const Header = ({ cartCount, activeCategory, setActiveCategory, currentView, user, onLogout, onLoginClick, onManageCards, onOpenProfile, onOpenSettings, onOpenOrders }) => {
  return (
    <header className="header">
      <div className="header-content">
        <Logo />
        
        {currentView === 'shop' && (
          <nav className="nav-categories">
            <button 
              className={`nav-btn ${activeCategory === 'all' ? 'active' : ''}`}
              onClick={() => setActiveCategory('all')}
            >
              All Products
            </button>
            <button 
              className={`nav-btn ${activeCategory === 'men' ? 'active' : ''}`}
              onClick={() => setActiveCategory('men')}
            >
              Men's Clothing
            </button>
            <button 
              className={`nav-btn ${activeCategory === 'women' ? 'active' : ''}`}
              onClick={() => setActiveCategory('women')}
            >
              Women's Clothing
            </button>
            <button 
              className={`nav-btn ${activeCategory === 'accessories' ? 'active' : ''}`}
              onClick={() => setActiveCategory('accessories')}
            >
              Accessories
            </button>
            <button 
              className={`nav-btn ${activeCategory === 'shoes' ? 'active' : ''}`}
              onClick={() => setActiveCategory('shoes')}
            >
              Shoes
            </button>
          </nav>
        )}

        <div className="header-actions">
          <div className="cart-icon">
            <FaShoppingCart />
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </div>
          {user ? (
            <UserProfile user={user} onLogout={onLogout} onManageCards={onManageCards} onOpenProfile={onOpenProfile} onOpenSettings={onOpenSettings} onOpenOrders={onOpenOrders} />
          ) : (
            <div className="user-icon" onClick={onLoginClick}>
              <FaUser />
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header; 