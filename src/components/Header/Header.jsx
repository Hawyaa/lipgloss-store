import React, { useState, useContext } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingBag, Menu, X, Search, User, LogOut } from 'lucide-react';
import { CartContext } from '../../context/CartContext';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { getCartCount } = useContext(CartContext);
  const location = useLocation();
  const navigate = useNavigate();

  // Simulate user authentication state
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  const handleProfileClick = () => {
    if (isLoggedIn) {
      setIsProfileOpen(!isProfileOpen);
    } else {
      navigate('/login');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setIsProfileOpen(false);
    alert('Logged out successfully!');
  };

  const handleSearchClick = () => {
    setIsSearchOpen(!isSearchOpen);
    if (isSearchOpen && searchQuery.trim()) {
      handleSearchSubmit();
    }
  };

  const handleSearchSubmit = (e) => {
    if (e) e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  const handleSearchInputChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleSearchKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearchSubmit(e);
    }
  };

  return (
    <>
      {/* Announcement Bar */}
      <div className="announcement-bar">
        <div className="announcement-bar__content">
          <p>✨ Free shipping on orders over $50! ✨</p>
        </div>
      </div>

      <header className="header">
        <div className="header__container page-width">
          {/* Mobile Menu Button */}
          <button 
            className="header__menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <div className="header__logo">
            <Link to="/" className="header__logo-link" onClick={closeMenu}>
              <span className="header__logo-text">💄Alora Cosmeticz</span>
            </Link>
          </div>

          {/* Navigation */}
          <nav className={`header__nav ${isMenuOpen ? 'header__nav--open' : ''}`}>
            <ul className="header__nav-list">
              <li>
                <Link 
                  to="/" 
                  className={`header__nav-link ${location.pathname === '/' ? 'header__nav-link--active' : ''}`}
                  onClick={closeMenu}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link 
                  to="/shop" 
                  className={`header__nav-link ${location.pathname === '/shop' ? 'header__nav-link--active' : ''}`}
                  onClick={closeMenu}
                >
                  Shop All
                </Link>
              </li>
              <li>
                <Link 
                  to="/about" 
                  className={`header__nav-link ${location.pathname === '/about' ? 'header__nav-link--active' : ''}`}
                  onClick={closeMenu}
                >
                  About
                </Link>
              </li>
              <li>
                <Link 
                  to="/policies" 
                  className={`header__nav-link ${location.pathname === '/policies' ? 'header__nav-link--active' : ''}`}
                  onClick={closeMenu}
                >
                  Policies
                </Link>
              </li>
            </ul>
          </nav>

          {/* Icons */}
          <div className="header__icons">
            {/* Search Icon with Expandable Input */}
            <div className="header__search">
              {isSearchOpen ? (
                <div className="header__search-input-container">
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={handleSearchInputChange}
                    onKeyPress={handleSearchKeyPress}
                    className="header__search-input"
                    autoFocus
                  />
                  <button 
                    className="header__search-close"
                    onClick={() => {
                      setIsSearchOpen(false);
                      setSearchQuery('');
                    }}
                  >
                    <X size={16} />
                  </button>
                </div>
              ) : (
                <button 
                  className="header__icon-btn"
                  onClick={handleSearchClick}
                >
                  <Search size={20} />
                </button>
              )}
            </div>
            
            {/* Profile Icon with Dropdown */}
            <div className="header__profile">
              <button 
                className="header__icon-btn"
                onClick={handleProfileClick}
              >
                <User size={20} />
              </button>
              
              {isProfileOpen && isLoggedIn && (
                <div className="profile-dropdown">
                  <div className="profile-info">
                    <strong>Welcome back!</strong>
                    <span>user@example.com</span>
                  </div>
                  <div className="dropdown-divider"></div>
                  <Link to="/profile" className="dropdown-item">
                    My Profile
                  </Link>
                  <Link to="/orders" className="dropdown-item">
                    My Orders
                  </Link>
                  <Link to="/wishlist" className="dropdown-item">
                    Wishlist
                  </Link>
                  <div className="dropdown-divider"></div>
                  <button className="dropdown-item logout-btn" onClick={handleLogout}>
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              )}
            </div>

            {/* Cart Icon */}
            <Link to="/cart" className="header__icon-btn header__cart-btn" onClick={closeMenu}>
              <ShoppingBag size={20} />
              {getCartCount() > 0 && (
                <span className="header__cart-count">{getCartCount()}</span>
              )}
            </Link>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;