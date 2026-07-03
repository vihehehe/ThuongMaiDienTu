/* AdminSidebar.jsx */
import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LayoutDashboard, ShoppingBag, Users, Ticket, ArrowLeft, LogOut } from 'lucide-react';

export default function AdminSidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <aside className="admin-sidebar glass-panel">
      <div style={{ marginBottom: '2rem', paddingBottom: '1rem', borderBottom: '1px solid var(--glass-border)' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '1.25rem', fontWeight: 800 }} className="gradient-text">TechStore Admin</span>
        </Link>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
        <NavLink
          to="/admin"
          end
          className={({ isActive }) => `dashboard-menu-item btn-block ${isActive ? 'active' : ''}`}
          style={{ textAlign: 'left', textDecoration: 'none' }}
        >
          <LayoutDashboard size={16} /> Bảng Điều Khiển
        </NavLink>

        <NavLink
          to="/admin/products"
          className={({ isActive }) => `dashboard-menu-item btn-block ${isActive ? 'active' : ''}`}
          style={{ textAlign: 'left', textDecoration: 'none' }}
        >
          <ShoppingBag size={16} /> Quản Lý Sản Phẩm
        </NavLink>

        <NavLink
          to="/admin/users"
          className={({ isActive }) => `dashboard-menu-item btn-block ${isActive ? 'active' : ''}`}
          style={{ textAlign: 'left', textDecoration: 'none' }}
        >
          <Users size={16} /> Quản Lý Người Dùng
        </NavLink>

        <NavLink
          to="/admin/coupons"
          className={({ isActive }) => `dashboard-menu-item btn-block ${isActive ? 'active' : ''}`}
          style={{ textAlign: 'left', textDecoration: 'none' }}
        >
          <Ticket size={16} /> Quản Lý Coupon
        </NavLink>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', borderTop: '1px solid var(--glass-border)', paddingTop: '1rem' }}>
        <Link to="/" className="dashboard-menu-item btn-block" style={{ textAlign: 'left', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <ArrowLeft size={16} /> Về Trang Bán Hàng
        </Link>
        <button onClick={handleLogout} className="dashboard-menu-item btn-block danger" style={{ textAlign: 'left', display: 'flex', alignItems: 'center', gap: '12px', background: 'none', border: 'none', cursor: 'pointer' }}>
          <LogOut size={16} /> Đăng Xuất
        </button>
      </div>
    </aside>
  );
}
