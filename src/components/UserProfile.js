import React, { useState } from 'react';
import { FaUser, FaSignOutAlt, FaCog, FaHeart, FaShoppingBag, FaCreditCard } from 'react-icons/fa';
import './UserProfile.css';

const UserProfile = ({ user, onLogout, onManageCards, onOpenProfile, onOpenSettings, onOpenOrders }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleLogout = () => {
    setIsDropdownOpen(false);
    onLogout();
  };

  const handleManageCards = () => {
    setIsDropdownOpen(false);
    onManageCards();
  };

  const handleOpenProfile = () => {
    setIsDropdownOpen(false);
    onOpenProfile();
  };

  const handleOpenSettings = () => {
    setIsDropdownOpen(false);
    onOpenSettings();
  };

  const handleOpenOrders = () => {
    setIsDropdownOpen(false);
    onOpenOrders();
  };

  const renderAvatar = () => {
    if (user?.avatar) {
      return (
        <img 
          src={user.avatar} 
          alt={user.name || 'User'} 
          onError={(e) => {
            e.target.style.display = 'none';
            const fallback = e.target.parentNode.querySelector('.fallback-avatar');
            if (fallback) fallback.style.display = 'flex';
          }} 
        />
      );
    }
    return null;
  };

  const renderFallbackAvatar = () => {
    return (
      <div className="fallback-avatar" style={{ display: user?.avatar ? 'none' : 'flex' }}>
        <FaUser />
      </div>
    );
  };

  return (
    <div className="user-profile">
      <div className="user-avatar" onClick={toggleDropdown}>
        {renderAvatar()}
        {renderFallbackAvatar()}
        <span className="user-name">{user?.name?.split(' ')[0] || 'User'}</span>
      </div>

      {isDropdownOpen && (
        <div className="user-dropdown">
          <div className="dropdown-header">
            {user?.avatar ? (
              <img 
                src={user.avatar} 
                alt={user.name || 'User'} 
                className="dropdown-avatar"
                onError={(e) => {
                  e.target.style.display = 'none';
                  const fallback = e.target.parentNode.querySelector('.dropdown-avatar-fallback');
                  if (fallback) fallback.style.display = 'flex';
                }}
              />
            ) : null}
            <div className="dropdown-avatar-fallback" style={{ display: user?.avatar ? 'none' : 'flex' }}>
              <FaUser />
            </div>
            <div className="user-info">
              <h4>{user?.name || 'User'}</h4>
              <p>{user?.email || 'user@example.com'}</p>
            </div>
          </div>

          <div className="dropdown-menu">
            <button className="dropdown-item" onClick={handleOpenProfile}>
              <FaUser />
              <span>My Profile</span>
            </button>
            <button className="dropdown-item" onClick={handleOpenOrders}>
              <FaShoppingBag />
              <span>My Orders</span>
            </button>
            <button className="dropdown-item">
              <FaHeart />
              <span>Wishlist</span>
            </button>
            <button className="dropdown-item" onClick={handleOpenSettings}>
              <FaCog />
              <span>Settings</span>
            </button>
            <button className="dropdown-item" onClick={handleManageCards}>
              <FaCreditCard />
              <span>Payment Methods</span>
            </button>
            <div className="dropdown-divider"></div>
            <button className="dropdown-item logout" onClick={handleLogout}>
              <FaSignOutAlt />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      )}

      {isDropdownOpen && (
        <div className="dropdown-overlay" onClick={toggleDropdown}></div>
      )}
    </div>
  );
};

export default UserProfile; 