/* UserDashboard.jsx */
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { User, ShoppingBag, MapPin, Phone, Mail, Check, AlertCircle, FileText } from 'lucide-react';

export default function UserDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const { currentUser, updateProfile } = useAuth();
  const { orders, updateOrderStatus } = useApp();

  // Get active tab from URL query params
  const queryParams = new URLSearchParams(location.search);
  const initialTab = queryParams.get('tab') || 'profile';
  const [activeTab, setActiveTab] = useState(initialTab);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Sync tab state when URL changes
  useEffect(() => {
    const tab = queryParams.get('tab');
    if (tab) setActiveTab(tab);
  }, [location.search]);

  // Load user data
  useEffect(() => {
    if (!currentUser) {
      navigate('/');
    } else {
      setName(currentUser.name || '');
      setPhone(currentUser.phone || '');
      setAddress(currentUser.address || '');
    }
  }, [currentUser]);

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    const res = updateProfile({ name, phone, address });
    if (res.success) {
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }
  };

  const handleCancelOrder = (orderId) => {
    if (window.confirm(`Bạn có chắc chắn muốn hủy đơn hàng #${orderId} không?`)) {
      updateOrderStatus(orderId, 'cancelled');
    }
  };

  if (!currentUser) return null;

  // Filter orders for the logged-in user
  const userOrders = orders.filter(o => o.userId === currentUser.id);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'pending':
        return <span className="badge badge-warning">Đang chờ duyệt</span>;
      case 'processing':
        return <span className="badge badge-primary">Đang xử lý</span>;
      case 'delivered':
        return <span className="badge badge-success">Đã giao hàng</span>;
      case 'cancelled':
        return <span className="badge badge-danger">Đã hủy</span>;
      default:
        return <span className="badge">{status}</span>;
    }
  };

  return (
    <div className="dashboard-grid">
      {/* Sidebar Navigation */}
      <div className="dashboard-nav-card glass-panel">
        <div className="dashboard-user-info">
          <div className="dashboard-avatar flex-center">
            {currentUser.name.charAt(0).toUpperCase()}
          </div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '4px' }}>{currentUser.name}</h2>
          <span className="badge badge-primary" style={{ textTransform: 'capitalize' }}>
            {currentUser.role === 'admin' ? 'Quản trị viên' : 'Thành viên'}
          </span>
        </div>

        <div className="dashboard-menu">
          <button
            className={`dashboard-menu-item btn-block ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('profile');
              navigate('/dashboard?tab=profile');
            }}
            style={{ textAlign: 'left' }}
          >
            <User size={16} /> Hồ sơ cá nhân
          </button>
          <button
            className={`dashboard-menu-item btn-block ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('orders');
              navigate('/dashboard?tab=orders');
            }}
            style={{ textAlign: 'left' }}
          >
            <ShoppingBag size={16} /> Đơn hàng của tôi
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="dashboard-main-card glass-panel">
        {saveSuccess && (
          <div className="glass-panel flex-center" style={{
            padding: '12px 18px',
            borderRadius: 'var(--border-radius-sm)',
            background: 'rgba(18, 184, 134, 0.1)',
            color: 'var(--accent-success)',
            border: '1px solid rgba(18, 184, 134, 0.2)',
            marginBottom: '1.5rem',
            gap: '8px',
            justifyContent: 'flex-start'
          }}>
            <Check size={18} /> Cập nhật hồ sơ cá nhân thành công!
          </div>
        )}

        {activeTab === 'profile' && (
          <div>
            <h2 className="gradient-text" style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1.5rem' }}>
              Thông Tin Tài Khoản
            </h2>

            <form onSubmit={handleUpdateProfile}>
              <div className="form-group">
                <label className="form-label">Email tài khoản</label>
                <input
                  type="email"
                  className="form-input"
                  value={currentUser.email}
                  disabled
                  style={{ opacity: 0.6, cursor: 'not-allowed' }}
                />
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Email dùng để đăng nhập và không thể thay đổi.</span>
              </div>

              <div className="form-group">
                <label className="form-label">Họ và tên người nhận *</label>
                <input
                  type="text"
                  className="form-input"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Số điện thoại liên hệ</label>
                <input
                  type="tel"
                  className="form-input"
                  placeholder="09xx xxx xxx"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Địa chỉ giao hàng mặc định</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Nhập địa chỉ của bạn"
                  value={address}
                  onChange={e => setAddress(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>
                Lưu Thay Đổi
              </button>
            </form>
          </div>
        )}

        {activeTab === 'orders' && (
          <div>
            <h2 className="gradient-text" style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1.5rem' }}>
              Lịch Sử Đơn Hàng ({userOrders.length})
            </h2>

            {userOrders.length > 0 ? (
              <div className="admin-table-container">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Mã đơn</th>
                      <th>Ngày đặt</th>
                      <th>Sản phẩm</th>
                      <th>Tổng tiền</th>
                      <th>Trạng thái</th>
                      <th>Thao tác</th>
                    </tr>
                  </thead>
                  <tbody>
                    {userOrders.map(order => (
                      <tr key={order.id}>
                        <td style={{ fontWeight: 600, color: 'var(--accent-primary)' }}>#{order.id}</td>
                        <td style={{ fontSize: '0.85rem' }}>{new Date(order.date).toLocaleDateString('vi-VN')}</td>
                        <td>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            {order.items.map((item, index) => (
                              <span key={index} style={{ fontSize: '0.85rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '220px' }}>
                                • {item.name} (x{item.quantity})
                              </span>
                            ))}
                          </div>
                        </td>
                        <td style={{ fontWeight: 700 }}>{order.total.toLocaleString('vi-VN')} đ</td>
                        <td>{getStatusBadge(order.status)}</td>
                        <td>
                          {order.status === 'pending' && (
                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() => handleCancelOrder(order.id)}
                            >
                              Hủy đơn
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                <AlertCircle size={36} style={{ marginBottom: '8px' }} />
                <p>Bạn chưa đặt đơn hàng nào.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
