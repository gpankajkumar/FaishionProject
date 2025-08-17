import React, { useState } from 'react';
import { FaUser, FaBell, FaShieldAlt, FaPalette, FaGlobe, FaEye, FaEyeSlash, FaSave, FaTimes } from 'react-icons/fa';
import './UserSettings.css';

const UserSettings = ({ user, onUpdateSettings, onClose }) => {
  const [activeTab, setActiveTab] = useState('profile');
  const [settings, setSettings] = useState({
    profile: {
      firstName: user?.name?.split(' ')[0] || '',
      lastName: user?.name?.split(' ').slice(1).join(' ') || '',
      email: user?.email || '',
      phone: user?.profile?.phone || '',
      bio: user?.profile?.bio || ''
    },
    notifications: {
      emailNotifications: true,
      pushNotifications: true,
      orderUpdates: true,
      promotions: false,
      newsletter: true,
      securityAlerts: true
    },
    privacy: {
      profileVisibility: 'public',
      showEmail: false,
      showPhone: false,
      allowMessages: true,
      dataSharing: false
    },
    preferences: {
      theme: 'light',
      language: 'en',
      currency: 'USD',
      timezone: 'UTC',
      dateFormat: 'MM/DD/YYYY'
    },
    security: {
      twoFactorAuth: false,
      loginAlerts: true,
      sessionTimeout: 30,
      passwordChangeRequired: false
    }
  });

  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const handleInputChange = (section, field, value) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handlePasswordChange = (field, value) => {
    setPasswordData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSaveSettings = async () => {
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const updatedUser = {
        ...user,
        name: `${settings.profile.firstName} ${settings.profile.lastName}`,
        email: settings.profile.email,
        profile: {
          ...user?.profile,
          phone: settings.profile.phone,
          bio: settings.profile.bio,
          settings: settings
        }
      };
      
      onUpdateSettings(updatedUser);
      setIsEditing(false);
      setIsLoading(false);
    }, 1000);
  };

  const handleChangePassword = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert('New passwords do not match');
      return;
    }
    
    if (passwordData.newPassword.length < 6) {
      alert('Password must be at least 6 characters long');
      return;
    }

    setIsLoading(true);
    
    // Simulate password change
    setTimeout(() => {
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      setIsLoading(false);
      alert('Password updated successfully');
    }, 1000);
  };

  const renderProfileTab = () => (
    <div className="settings-section">
      <h3>Profile Information</h3>
      <div className="form-row">
        <div className="form-group">
          <label>First Name</label>
          <input
            type="text"
            value={settings.profile.firstName}
            onChange={(e) => handleInputChange('profile', 'firstName', e.target.value)}
            disabled={!isEditing}
          />
        </div>
        <div className="form-group">
          <label>Last Name</label>
          <input
            type="text"
            value={settings.profile.lastName}
            onChange={(e) => handleInputChange('profile', 'lastName', e.target.value)}
            disabled={!isEditing}
          />
        </div>
      </div>
      
      <div className="form-group">
        <label>Email Address</label>
        <input
          type="email"
          value={settings.profile.email}
          onChange={(e) => handleInputChange('profile', 'email', e.target.value)}
          disabled={!isEditing}
        />
      </div>
      
      <div className="form-group">
        <label>Phone Number</label>
        <input
          type="tel"
          value={settings.profile.phone}
          onChange={(e) => handleInputChange('profile', 'phone', e.target.value)}
          disabled={!isEditing}
        />
      </div>
      
      <div className="form-group">
        <label>Bio</label>
        <textarea
          value={settings.profile.bio}
          onChange={(e) => handleInputChange('profile', 'bio', e.target.value)}
          disabled={!isEditing}
          rows="3"
          placeholder="Tell us about yourself..."
        />
      </div>
    </div>
  );

  const renderNotificationsTab = () => (
    <div className="settings-section">
      <h3>Notification Preferences</h3>
      <div className="notification-options">
        <label className="checkbox-wrapper">
          <input
            type="checkbox"
            checked={settings.notifications.emailNotifications}
            onChange={(e) => handleInputChange('notifications', 'emailNotifications', e.target.checked)}
            disabled={!isEditing}
          />
          <span className="checkmark"></span>
          Email Notifications
        </label>
        
        <label className="checkbox-wrapper">
          <input
            type="checkbox"
            checked={settings.notifications.pushNotifications}
            onChange={(e) => handleInputChange('notifications', 'pushNotifications', e.target.checked)}
            disabled={!isEditing}
          />
          <span className="checkmark"></span>
          Push Notifications
        </label>
        
        <label className="checkbox-wrapper">
          <input
            type="checkbox"
            checked={settings.notifications.orderUpdates}
            onChange={(e) => handleInputChange('notifications', 'orderUpdates', e.target.checked)}
            disabled={!isEditing}
          />
          <span className="checkmark"></span>
          Order Updates
        </label>
        
        <label className="checkbox-wrapper">
          <input
            type="checkbox"
            checked={settings.notifications.promotions}
            onChange={(e) => handleInputChange('notifications', 'promotions', e.target.checked)}
            disabled={!isEditing}
          />
          <span className="checkmark"></span>
          Promotional Offers
        </label>
        
        <label className="checkbox-wrapper">
          <input
            type="checkbox"
            checked={settings.notifications.newsletter}
            onChange={(e) => handleInputChange('notifications', 'newsletter', e.target.checked)}
            disabled={!isEditing}
          />
          <span className="checkmark"></span>
          Newsletter
        </label>
        
        <label className="checkbox-wrapper">
          <input
            type="checkbox"
            checked={settings.notifications.securityAlerts}
            onChange={(e) => handleInputChange('notifications', 'securityAlerts', e.target.checked)}
            disabled={!isEditing}
          />
          <span className="checkmark"></span>
          Security Alerts
        </label>
      </div>
    </div>
  );

  const renderPrivacyTab = () => (
    <div className="settings-section">
      <h3>Privacy Settings</h3>
      <div className="form-group">
        <label>Profile Visibility</label>
        <select
          value={settings.privacy.profileVisibility}
          onChange={(e) => handleInputChange('privacy', 'profileVisibility', e.target.value)}
          disabled={!isEditing}
        >
          <option value="public">Public</option>
          <option value="friends">Friends Only</option>
          <option value="private">Private</option>
        </select>
      </div>
      
      <div className="privacy-options">
        <label className="checkbox-wrapper">
          <input
            type="checkbox"
            checked={settings.privacy.showEmail}
            onChange={(e) => handleInputChange('privacy', 'showEmail', e.target.checked)}
            disabled={!isEditing}
          />
          <span className="checkmark"></span>
          Show Email to Others
        </label>
        
        <label className="checkbox-wrapper">
          <input
            type="checkbox"
            checked={settings.privacy.showPhone}
            onChange={(e) => handleInputChange('privacy', 'showPhone', e.target.checked)}
            disabled={!isEditing}
          />
          <span className="checkmark"></span>
          Show Phone Number
        </label>
        
        <label className="checkbox-wrapper">
          <input
            type="checkbox"
            checked={settings.privacy.allowMessages}
            onChange={(e) => handleInputChange('privacy', 'allowMessages', e.target.checked)}
            disabled={!isEditing}
          />
          <span className="checkmark"></span>
          Allow Messages from Others
        </label>
        
        <label className="checkbox-wrapper">
          <input
            type="checkbox"
            checked={settings.privacy.dataSharing}
            onChange={(e) => handleInputChange('privacy', 'dataSharing', e.target.checked)}
            disabled={!isEditing}
          />
          <span className="checkmark"></span>
          Allow Data Sharing for Analytics
        </label>
      </div>
    </div>
  );

  const renderPreferencesTab = () => (
    <div className="settings-section">
      <h3>Preferences</h3>
      <div className="form-row">
        <div className="form-group">
          <label>Theme</label>
          <select
            value={settings.preferences.theme}
            onChange={(e) => handleInputChange('preferences', 'theme', e.target.value)}
            disabled={!isEditing}
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
            <option value="auto">Auto</option>
          </select>
        </div>
        
        <div className="form-group">
          <label>Language</label>
          <select
            value={settings.preferences.language}
            onChange={(e) => handleInputChange('preferences', 'language', e.target.value)}
            disabled={!isEditing}
          >
            <option value="en">English</option>
            <option value="es">Spanish</option>
            <option value="fr">French</option>
            <option value="de">German</option>
          </select>
        </div>
      </div>
      
      <div className="form-row">
        <div className="form-group">
          <label>Currency</label>
          <select
            value={settings.preferences.currency}
            onChange={(e) => handleInputChange('preferences', 'currency', e.target.value)}
            disabled={!isEditing}
          >
            <option value="USD">USD ($)</option>
            <option value="EUR">EUR (€)</option>
            <option value="GBP">GBP (£)</option>
            <option value="JPY">JPY (¥)</option>
          </select>
        </div>
        
        <div className="form-group">
          <label>Date Format</label>
          <select
            value={settings.preferences.dateFormat}
            onChange={(e) => handleInputChange('preferences', 'dateFormat', e.target.value)}
            disabled={!isEditing}
          >
            <option value="MM/DD/YYYY">MM/DD/YYYY</option>
            <option value="DD/MM/YYYY">DD/MM/YYYY</option>
            <option value="YYYY-MM-DD">YYYY-MM-DD</option>
          </select>
        </div>
      </div>
    </div>
  );

  const renderSecurityTab = () => (
    <div className="settings-section">
      <h3>Security Settings</h3>
      
      <div className="security-options">
        <label className="checkbox-wrapper">
          <input
            type="checkbox"
            checked={settings.security.twoFactorAuth}
            onChange={(e) => handleInputChange('security', 'twoFactorAuth', e.target.checked)}
            disabled={!isEditing}
          />
          <span className="checkmark"></span>
          Two-Factor Authentication
        </label>
        
        <label className="checkbox-wrapper">
          <input
            type="checkbox"
            checked={settings.security.loginAlerts}
            onChange={(e) => handleInputChange('security', 'loginAlerts', e.target.checked)}
            disabled={!isEditing}
          />
          <span className="checkmark"></span>
          Login Alerts
        </label>
        
        <label className="checkbox-wrapper">
          <input
            type="checkbox"
            checked={settings.security.passwordChangeRequired}
            onChange={(e) => handleInputChange('security', 'passwordChangeRequired', e.target.checked)}
            disabled={!isEditing}
          />
          <span className="checkmark"></span>
          Require Password Change
        </label>
      </div>
      
      <div className="form-group">
        <label>Session Timeout (minutes)</label>
        <select
          value={settings.security.sessionTimeout}
          onChange={(e) => handleInputChange('security', 'sessionTimeout', parseInt(e.target.value))}
          disabled={!isEditing}
        >
          <option value={15}>15 minutes</option>
          <option value={30}>30 minutes</option>
          <option value={60}>1 hour</option>
          <option value={120}>2 hours</option>
        </select>
      </div>
      
      <div className="password-change-section">
        <h4>Change Password</h4>
        <div className="form-group">
          <label>Current Password</label>
          <div className="password-input">
            <input
              type={showPassword ? 'text' : 'password'}
              value={passwordData.currentPassword}
              onChange={(e) => handlePasswordChange('currentPassword', e.target.value)}
              placeholder="Enter current password"
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
        </div>
        
        <div className="form-group">
          <label>New Password</label>
          <div className="password-input">
            <input
              type={showPassword ? 'text' : 'password'}
              value={passwordData.newPassword}
              onChange={(e) => handlePasswordChange('newPassword', e.target.value)}
              placeholder="Enter new password"
            />
          </div>
        </div>
        
        <div className="form-group">
          <label>Confirm New Password</label>
          <div className="password-input">
            <input
              type={showPassword ? 'text' : 'password'}
              value={passwordData.confirmPassword}
              onChange={(e) => handlePasswordChange('confirmPassword', e.target.value)}
              placeholder="Confirm new password"
            />
          </div>
        </div>
        
        <button
          className="change-password-btn"
          onClick={handleChangePassword}
          disabled={isLoading}
        >
          {isLoading ? 'Changing Password...' : 'Change Password'}
        </button>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return renderProfileTab();
      case 'notifications':
        return renderNotificationsTab();
      case 'privacy':
        return renderPrivacyTab();
      case 'preferences':
        return renderPreferencesTab();
      case 'security':
        return renderSecurityTab();
      default:
        return renderProfileTab();
    }
  };

  return (
    <div className="settings-page">
      <div className="settings-container">
        <div className="settings-header">
          <h2>Settings</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="settings-content">
          <div className="settings-sidebar">
            <button
              className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveTab('profile')}
            >
              <FaUser />
              Profile
            </button>
            <button
              className={`tab-btn ${activeTab === 'notifications' ? 'active' : ''}`}
              onClick={() => setActiveTab('notifications')}
            >
              <FaBell />
              Notifications
            </button>
            <button
              className={`tab-btn ${activeTab === 'privacy' ? 'active' : ''}`}
              onClick={() => setActiveTab('privacy')}
            >
              <FaShieldAlt />
              Privacy
            </button>
            <button
              className={`tab-btn ${activeTab === 'preferences' ? 'active' : ''}`}
              onClick={() => setActiveTab('preferences')}
            >
              <FaPalette />
              Preferences
            </button>
            <button
              className={`tab-btn ${activeTab === 'security' ? 'active' : ''}`}
              onClick={() => setActiveTab('security')}
            >
              <FaGlobe />
              Security
            </button>
          </div>

          <div className="settings-main">
            {renderTabContent()}
            
            <div className="settings-actions">
              {!isEditing ? (
                <button className="edit-btn" onClick={() => setIsEditing(true)}>
                  <FaUser />
                  Edit Settings
                </button>
              ) : (
                <div className="edit-actions">
                  <button className="save-btn" onClick={handleSaveSettings} disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <div className="spinner"></div>
                        Saving...
                      </>
                    ) : (
                      <>
                        <FaSave />
                        Save Changes
                      </>
                    )}
                  </button>
                  <button className="cancel-btn" onClick={() => setIsEditing(false)}>
                    <FaTimes />
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserSettings; 