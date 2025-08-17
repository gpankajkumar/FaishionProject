import React, { useState } from 'react';
import { FaCreditCard, FaPlus, FaTrash, FaEdit, FaEye, FaEyeSlash } from 'react-icons/fa';
import './CardManager.css';

const CardManager = ({ onClose, onCardSelect }) => {
  const [cards, setCards] = useState([
    {
      id: 1,
      cardNumber: '**** **** **** 1234',
      cardType: 'Visa',
      cardholderName: 'John Doe',
      expiryDate: '12/25',
      isDefault: true
    },
    {
      id: 2,
      cardNumber: '**** **** **** 5678',
      cardType: 'Mastercard',
      cardholderName: 'John Doe',
      expiryDate: '08/26',
      isDefault: false
    }
  ]);

  const [showAddCard, setShowAddCard] = useState(false);
  const [showCardNumber, setShowCardNumber] = useState({});
  const [newCard, setNewCard] = useState({
    cardNumber: '',
    cardholderName: '',
    expiryDate: '',
    cvv: ''
  });

  const handleAddCard = () => {
    if (newCard.cardNumber && newCard.cardholderName && newCard.expiryDate && newCard.cvv) {
      const cardType = getCardType(newCard.cardNumber);
      const card = {
        id: Date.now(),
        cardNumber: maskCardNumber(newCard.cardNumber),
        cardType,
        cardholderName: newCard.cardholderName,
        expiryDate: newCard.expiryDate,
        isDefault: !cards || cards.length === 0
      };
      setCards(prevCards => [...(prevCards || []), card]);
      setNewCard({ cardNumber: '', cardholderName: '', expiryDate: '', cvv: '' });
      setShowAddCard(false);
    }
  };

  const handleCardSelect = (card) => {
    onCardSelect(card);
    onClose();
  };

  const handleDeleteCard = (cardId) => {
    if (cards && Array.isArray(cards)) {
      setCards(cards.filter(card => card.id !== cardId));
    }
  };

  const handleSetDefault = (cardId) => {
    if (cards && Array.isArray(cards)) {
      setCards(cards.map(card => ({
        ...card,
        isDefault: card.id === cardId
      })));
    }
  };

  const toggleCardVisibility = (cardId) => {
    setShowCardNumber(prev => ({
      ...prev,
      [cardId]: !prev[cardId]
    }));
  };

  const getCardType = (cardNumber) => {
    if (!cardNumber) return 'Credit Card';
    const cleanNumber = cardNumber.replace(/\s/g, '');
    if (cleanNumber.startsWith('4')) return 'Visa';
    if (cleanNumber.startsWith('5')) return 'Mastercard';
    if (cleanNumber.startsWith('3')) return 'American Express';
    return 'Credit Card';
  };

  const maskCardNumber = (cardNumber) => {
    if (!cardNumber || cardNumber.length < 4) return '**** **** **** ****';
    return `**** **** **** ${cardNumber.slice(-4)}`;
  };

  const formatCardNumber = (value) => {
    if (!value) return '';
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const handleCardNumberChange = (e) => {
    const formatted = formatCardNumber(e.target.value);
    setNewCard(prev => ({
      ...prev,
      cardNumber: formatted
    }));
  };

  return (
    <div className="card-manager">
      <div className="card-manager-header">
        <h2>Payment Methods</h2>
        <button className="close-btn" onClick={onClose}>×</button>
      </div>

      <div className="cards-list">
        {cards.map(card => (
          <div key={card.id} className={`card-item ${card.isDefault ? 'default' : ''}`}>
            <div className="card-info">
              <div className="card-icon">
                <FaCreditCard />
              </div>
              <div className="card-details">
                <div className="card-number">
                  {showCardNumber[card.id] ? card.cardNumber : '**** **** **** ****'}
                  <button 
                    className="toggle-visibility"
                    onClick={() => toggleCardVisibility(card.id)}
                  >
                    {showCardNumber[card.id] ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
                <div className="card-meta">
                  <span className="card-type">{card.cardType}</span>
                  <span className="card-holder">{card.cardholderName}</span>
                  <span className="card-expiry">Expires {card.expiryDate}</span>
                </div>
                {card.isDefault && <span className="default-badge">Default</span>}
              </div>
            </div>
            <div className="card-actions">
              {!card.isDefault && (
                <button 
                  className="action-btn set-default"
                  onClick={() => handleSetDefault(card.id)}
                >
                  Set Default
                </button>
              )}
              <button 
                className="action-btn edit"
                onClick={() => handleCardSelect(card)}
              >
                <FaEdit />
              </button>
              <button 
                className="action-btn delete"
                onClick={() => handleDeleteCard(card.id)}
              >
                <FaTrash />
              </button>
            </div>
          </div>
        ))}
      </div>

      {showAddCard ? (
        <div className="add-card-form">
          <h3>Add New Card</h3>
          <div className="form-group">
            <label>Card Number</label>
            <input
              type="text"
              value={newCard.cardNumber}
              onChange={handleCardNumberChange}
              placeholder="1234 5678 9012 3456"
              maxLength="19"
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Cardholder Name</label>
              <input
                type="text"
                value={newCard.cardholderName}
                onChange={(e) => setNewCard(prev => ({ ...prev, cardholderName: e.target.value }))}
                placeholder="John Doe"
              />
            </div>
            <div className="form-group">
              <label>Expiry Date</label>
              <input
                type="text"
                value={newCard.expiryDate}
                onChange={(e) => setNewCard(prev => ({ ...prev, expiryDate: e.target.value }))}
                placeholder="MM/YY"
                maxLength="5"
              />
            </div>
            <div className="form-group">
              <label>CVV</label>
              <input
                type="text"
                value={newCard.cvv}
                onChange={(e) => setNewCard(prev => ({ ...prev, cvv: e.target.value }))}
                placeholder="123"
                maxLength="4"
              />
            </div>
          </div>
          <div className="form-actions">
            <button className="btn-secondary" onClick={() => setShowAddCard(false)}>
              Cancel
            </button>
            <button className="btn-primary" onClick={handleAddCard}>
              Add Card
            </button>
          </div>
        </div>
      ) : (
        <button className="add-card-btn" onClick={() => setShowAddCard(true)}>
          <FaPlus />
          Add New Card
        </button>
      )}
    </div>
  );
};

export default CardManager; 