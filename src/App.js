import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import ProductGrid from './components/ProductGrid';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import OrderConfirmation from './components/OrderConfirmation';
import Search from './components/Search';
import Login from './components/Login';
import Register from './components/Register';
import UserProfile from './components/UserProfile';
import CardManager from './components/CardManager';
import ErrorBoundary from './components/ErrorBoundary';
import UserProfilePage from './components/UserProfilePage';
import UserSettings from './components/UserSettings';
import MyOrders from './components/MyOrders';
import { products } from './data/products';

function App() {
  const [cart, setCart] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentView, setCurrentView] = useState('shop'); // 'shop', 'checkout', 'confirmation', 'login', 'register', 'cards', 'profile', 'settings', 'orders'
  const [orderDetails, setOrderDetails] = useState(null);
  const [user, setUser] = useState(null);
  const [authView, setAuthView] = useState('login'); // 'login' or 'register'

  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const getTotalPrice = () => {
    if (!cart || !Array.isArray(cart)) return 0;
    return cart.reduce((total, item) => {
      const price = item?.price || 0;
      const quantity = item?.quantity || 0;
      return total + (price * quantity);
    }, 0);
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const handleCheckout = () => {
    setCurrentView('checkout');
  };

  const handleBackToCart = () => {
    setCurrentView('shop');
  };

  const handlePlaceOrder = (formData) => {
    setOrderDetails({
      ...formData,
      totalPrice: getTotalPrice(),
      items: cart
    });
    setCurrentView('confirmation');
    setCart([]); // Clear cart after order
  };

  const handleContinueShopping = () => {
    setCurrentView('shop');
    setOrderDetails(null);
  };

  const handleLogin = (userData) => {
    if (userData && typeof userData === 'object') {
      setUser(userData);
      setCurrentView('shop');
    }
  };

  const handleRegister = (userData) => {
    if (userData && typeof userData === 'object') {
      setUser(userData);
      setCurrentView('shop');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setCart([]);
    setCurrentView('shop');
  };

  const switchToLogin = () => {
    setAuthView('login');
    setCurrentView('login');
  };

  const switchToRegister = () => {
    setAuthView('register');
    setCurrentView('register');
  };

  const handleManageCards = () => {
    setCurrentView('cards');
  };

  const handleCloseCardManager = () => {
    setCurrentView('shop');
  };

  const handleCardSelect = (card) => {
    // Handle card selection - could be used for checkout
    console.log('Selected card:', card);
    setCurrentView('shop');
  };

  const handleOpenProfile = () => {
    setCurrentView('profile');
  };

  const handleCloseProfile = () => {
    setCurrentView('shop');
  };

  const handleUpdateProfile = (updatedUser) => {
    if (updatedUser && typeof updatedUser === 'object') {
      setUser(updatedUser);
      setCurrentView('shop');
    }
  };

  const handleOpenSettings = () => {
    setCurrentView('settings');
  };

  const handleCloseSettings = () => {
    setCurrentView('shop');
  };

  const handleUpdateSettings = (updatedUser) => {
    if (updatedUser && typeof updatedUser === 'object') {
      setUser(updatedUser);
      setCurrentView('shop');
    }
  };

  const handleOpenOrders = () => {
    setCurrentView('orders');
  };

  const handleCloseOrders = () => {
    setCurrentView('shop');
  };

  // Filter products based on category and search term
  const filteredProducts = products.filter(product => {
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    const matchesSearch = searchTerm === '' || 
      product.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const renderContent = () => {
    switch (currentView) {
      case 'login':
        return (
          <Login
            onLogin={handleLogin}
            onSwitchToRegister={switchToRegister}
          />
        );
      case 'register':
        return (
          <Register
            onRegister={handleRegister}
            onSwitchToLogin={switchToLogin}
          />
        );
      case 'checkout':
        return (
          <Checkout
            cart={cart}
            totalPrice={getTotalPrice()}
            onBackToCart={handleBackToCart}
            onPlaceOrder={handlePlaceOrder}
          />
        );
      case 'confirmation':
        return (
          <OrderConfirmation
            orderDetails={orderDetails}
            onContinueShopping={handleContinueShopping}
          />
        );
      case 'cards':
        return (
          <div className="cards-view">
            <CardManager
              onClose={handleCloseCardManager}
              onCardSelect={handleCardSelect}
            />
          </div>
        );
      case 'profile':
        return (
          <UserProfilePage
            user={user}
            onUpdateProfile={handleUpdateProfile}
            onClose={handleCloseProfile}
          />
        );
      case 'settings':
        return (
          <UserSettings
            user={user}
            onUpdateSettings={handleUpdateSettings}
            onClose={handleCloseSettings}
          />
        );
      case 'orders':
        return (
          <MyOrders
            user={user}
            onClose={handleCloseOrders}
          />
        );
      default:
        return (
          <>
            <div className="shop-content">
              <Search onSearch={handleSearch} />
              <ProductGrid 
                products={filteredProducts}
                onAddToCart={addToCart}
              />
            </div>
            <Cart 
              cart={cart}
              onRemoveFromCart={removeFromCart}
              onUpdateQuantity={updateQuantity}
              totalPrice={getTotalPrice()}
              onCheckout={handleCheckout}
            />
          </>
        );
    }
  };

  // If user is not logged in and not on auth pages, redirect to login
  if (!user && currentView !== 'login' && currentView !== 'register') {
    setCurrentView('login');
    return null;
  }

  return (
    <ErrorBoundary>
      <div className="App">
        <Header 
          cartCount={cart && Array.isArray(cart) ? cart.reduce((total, item) => total + (item?.quantity || 0), 0) : 0}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          currentView={currentView}
          user={user}
          onLogout={handleLogout}
          onLoginClick={switchToLogin}
          onManageCards={handleManageCards}
          onOpenProfile={handleOpenProfile}
          onOpenSettings={handleOpenSettings}
          onOpenOrders={handleOpenOrders}
        />
        <main className="main-content">
          {renderContent()}
        </main>
      </div>
    </ErrorBoundary>
  );
}

export default App; 