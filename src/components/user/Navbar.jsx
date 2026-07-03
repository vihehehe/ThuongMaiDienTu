/* Navbar.jsx */
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useApp } from '../../context/AppContext';
import { ShoppingCart, Search, User, LogOut, Settings, LayoutDashboard, ShoppingBag, Menu } from 'lucide-react';
import LoginModal from '../common/LoginModal';

export default function Navbar() {
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();
  const { cartItems } = useCart();
  const { searchQuery, setSearchQuery } = useApp();
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleLogout = () => {
    logout();
    setIsDropdownOpen(false);
    navigate('/');
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    navigate('/'); // Go back to catalog page to show search results
  };

  return (
    <>
      <nav className="navbar glass-panel">
        <Link to="/" className="nav-logo">
          <span>TechStore</span>
        </Link>

        <form onSubmit={handleSearchSubmit} className="search-bar-container">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Tìm kiếm máy tính, laptop, điện thoại..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>

        <div className="nav-actions">
          <Link to="/cart" className="icon-btn" title="Giỏ hàng">
            <ShoppingCart size={20} />
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </Link>

          {currentUser ? (
            <div className="user-menu-container">
              <button
                className="avatar-btn"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              >
                <div className="avatar flex-center">
                  {currentUser.name.charAt(0).toUpperCase()}
                </div>
                <span style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--text-primary)' }}>
                  {currentUser.name}
                </span>
              </button>

              {isDropdownOpen && (
                <div className="dropdown-menu glass-panel" onMouseLeave={() => setIsDropdownOpen(false)}>
                  <div style={{ padding: '8px 12px', borderBottom: '1px solid var(--glass-border)', marginBottom: '4px' }}>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{currentUser.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{currentUser.email}</div>
                  </div>

                  {currentUser.role === 'admin' && (
                    <Link to="/admin" className="dropdown-item" onClick={() => setIsDropdownOpen(false)}>
                      <Settings size={16} />
                      Trang Quản Trị
                    </Link>
                  )}

                  <Link to="/dashboard" className="dropdown-item" onClick={() => setIsDropdownOpen(false)}>
                    <User size={16} />
                    Hồ Sơ Cá Nhân
                  </Link>

                  <Link to="/dashboard?tab=orders" className="dropdown-item" onClick={() => setIsDropdownOpen(false)}>
                    <ShoppingBag size={16} />
                    Đơn Hàng Của Tôi
                  </Link>

                  <button className="dropdown-item danger" onClick={handleLogout}>
                    <LogOut size={16} />
                    Đăng Xuất
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button className="btn btn-primary btn-sm" onClick={() => setIsLoginOpen(true)}>
              <User size={16} />
              Đăng Nhập
            </button>
          )}
        </div>
      </nav>

      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </>
  );
}
