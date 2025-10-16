import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Phone, MapPin, Save, ArrowLeft } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import './Profile.css';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
    city: user?.city || '',
    state: user?.state || '',
    zipCode: user?.zipCode || ''
  });

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await updateProfile(formData);
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (!user) {
    return (
      <div className="profile">
        <div className="page-width">
          <div style={{ padding: '4rem 0', textAlign: 'center' }}>
            <h2>Please log in to view your profile</h2>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="profile">
      <div className="profile__container page-width">
        <button 
          className="profile__back-btn"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={20} />
          Back
        </button>

        <div className="profile__header">
          <div className="profile__avatar">
            <User size={40} />
          </div>
          <div className="profile__info">
            <h1 className="profile__name">{user.name}</h1>
            <p className="profile__email">{user.email}</p>
            <p className="profile__member-since">
              Member since {new Date(user.createdAt).toLocaleDateString()}
            </p>
          </div>
          <button
            className="profile__edit-btn"
            onClick={() => setIsEditing(!isEditing)}
          >
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </button>
        </div>

        <form onSubmit={handleSave} className="profile__form">
          <div className="form__grid">
            <div className="form__group">
              <label htmlFor="name">
                <User size={16} />
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                disabled={!isEditing || loading}
                required
              />
            </div>

            <div className="form__group">
              <label htmlFor="email">
                <Mail size={16} />
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                disabled={!isEditing || loading}
                required
              />
            </div>

            <div className="form__group">
              <label htmlFor="phone">
                <Phone size={16} />
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                disabled={!isEditing || loading}
                placeholder="Enter your phone number"
              />
            </div>

            <div className="form__group full-width">
              <label htmlFor="address">
                <MapPin size={16} />
                Address
              </label>
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                disabled={!isEditing || loading}
                placeholder="Enter your street address"
              />
            </div>

            <div className="form__group">
              <label htmlFor="city">City</label>
              <input
                type="text"
                id="city"
                name="city"
                value={formData.city}
                onChange={handleChange}
                disabled={!isEditing || loading}
                placeholder="City"
              />
            </div>

            <div className="form__group">
              <label htmlFor="state">State</label>
              <input
                type="text"
                id="state"
                name="state"
                value={formData.state}
                onChange={handleChange}
                disabled={!isEditing || loading}
                placeholder="State"
              />
            </div>

            <div className="form__group">
              <label htmlFor="zipCode">ZIP Code</label>
              <input
                type="text"
                id="zipCode"
                name="zipCode"
                value={formData.zipCode}
                onChange={handleChange}
                disabled={!isEditing || loading}
                placeholder="ZIP Code"
              />
            </div>
          </div>

          {isEditing && (
            <button 
              type="submit" 
              className="profile__save-btn"
              disabled={loading}
            >
              <Save size={18} />
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          )}
        </form>

        <div className="profile__stats">
          <div className="stat-card">
            <h3>Orders</h3>
            <div className="stat-number">0</div>
            <p>Total orders placed</p>
          </div>
          <div className="stat-card">
            <h3>Wishlist</h3>
            <div className="stat-number">0</div>
            <p>Items in wishlist</p>
          </div>
          <div className="stat-card">
            <h3>Member Since</h3>
            <div className="stat-date">
              {new Date(user.createdAt).toLocaleDateString()}
            </div>
            <p>Loyal customer</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;