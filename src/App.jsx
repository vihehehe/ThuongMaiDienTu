/* App.jsx */
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

// CSS Files
import './styles/App.css';

// User Pages & Components
import Navbar from './components/user/Navbar';
import Home from './pages/user/Home';
import ProductDetail from './pages/user/ProductDetail';
import CartPage from './pages/user/CartPage';
import Checkout from './pages/user/Checkout';
import UserDashboard from './pages/user/UserDashboard';

// Admin Pages & Components
import AdminSidebar from './components/admin/AdminSidebar';
import AdminDashboard from './pages/admin/AdminDashboard';
import ProductAdmin from './pages/admin/ProductAdmin';
import UserAdmin from './pages/admin/UserAdmin';
import CouponAdmin from './pages/admin/CouponAdmin';
import { ShieldAlert, ArrowLeft } from 'lucide-react';

// Protected Route for Login Required
function ProtectedRoute({ children }) {
  const { currentUser } = useAuth();
  if (!currentUser) return <Navigate to="/" replace />;
  return children;
}

// Protected Route for Admin Required
function AdminRoute({ children }) {
  const { currentUser } = useAuth();
  
  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div className="flex-center" style={{ minHeight: '100vh', padding: '2rem', flexDirection: 'column', gap: '1.5rem', background: '#0a0a16' }}>
        <div className="glass-panel flex-center" style={{ flexDirection: 'column', padding: '3.5rem 2rem', borderRadius: '24px', maxWidth: '500px', textAlign: 'center', gap: '1.25rem' }}>
          <ShieldAlert size={64} style={{ color: 'var(--accent-danger)' }} />
          <h1 className="gradient-text" style={{ fontSize: '1.75rem', fontWeight: 800 }}>403 - Truy Cập Bị Từ Chối</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5 }}>
            Bạn không có quyền truy cập vào khu vực quản trị này. Vui lòng đăng nhập bằng tài khoản Quản trị viên.
          </p>
          <Link to="/" className="btn btn-primary" style={{ marginTop: '1rem' }}>
            <ArrowLeft size={16} /> Quay lại trang chủ
          </Link>
        </div>
      </div>
    );
  }
  return children;
}

// User layout wrapper
function UserLayout() {
  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><UserDashboard /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="footer">
        <div className="footer-links">
          <Link to="/">Cửa hàng</Link>
          <a href="#rules">Chính sách bảo mật</a>
          <a href="#terms">Điều khoản sử dụng</a>
          <a href="#contact">Liên hệ</a>
        </div>
        <p>© 2026 TechStore Premium. Được phát triển với công nghệ React & Glassmorphism.</p>
      </footer>
    </div>
  );
}

// Admin layout wrapper
function AdminLayout() {
  const { currentUser } = useAuth();
  
  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="admin-main">
        <header className="admin-header glass-panel">
          <div style={{ fontWeight: 600 }}>Khu Vực Quản Trị Hệ Thống</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div className="avatar flex-center" style={{ width: '32px', height: '32px' }}>
              {currentUser?.name?.charAt(0).toUpperCase() || 'A'}
            </div>
            <div style={{ fontSize: '0.9rem' }}>
              <strong>{currentUser?.name}</strong> ({currentUser?.role})
            </div>
          </div>
        </header>
        <main className="admin-content">
          <Routes>
            <Route path="/" element={<AdminDashboard />} />
            <Route path="/products" element={<ProductAdmin />} />
            <Route path="/users" element={<UserAdmin />} />
            <Route path="/coupons" element={<CouponAdmin />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <AppProvider>
          <CartProvider>
            <Routes>
              {/* Admin Routes */}
              <Route path="/admin/*" element={
                <AdminRoute>
                  <AdminLayout />
                </AdminRoute>
              } />
              
              {/* User Routes */}
              <Route path="/*" element={<UserLayout />} />
            </Routes>
          </CartProvider>
        </AppProvider>
      </AuthProvider>
    </Router>
  );
}
