/* LoginModal.jsx */
import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { X, LogIn, UserPlus } from 'lucide-react';

export default function LoginModal({ isOpen, onClose }) {
  const { login, register } = useAuth();
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (isRegister) {
      if (!name || !email || !password) {
        setError('Vui lòng điền đầy đủ các thông tin bắt buộc!');
        return;
      }
      const res = register(name, email, password, phone, address);
      if (res.success) {
        onClose();
      } else {
        setError(res.message);
      }
    } else {
      if (!email || !password) {
        setError('Vui lòng điền email và mật khẩu!');
        return;
      }
      const res = login(email, password);
      if (res.success) {
        onClose();
      } else {
        setError(res.message);
      }
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass-panel" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <X size={20} />
        </button>

        <div className="flex-center" style={{ flexDirection: 'column', marginBottom: '1.5rem' }}>
          <div className="gradient-text" style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.25rem' }}>
            {isRegister ? 'Tạo Tài Khoản' : 'Đăng Nhập'}
          </div>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            {isRegister ? 'Đăng ký để mua hàng và theo dõi đơn hàng' : 'Chào mừng bạn quay trở lại với TechStore'}
          </div>
        </div>

        {error && (
          <div style={{
            background: 'rgba(250, 82, 82, 0.1)',
            color: 'var(--accent-danger)',
            padding: '10px 14px',
            borderRadius: 'var(--border-radius-sm)',
            fontSize: '0.85rem',
            marginBottom: '1rem',
            border: '1px solid rgba(250, 82, 82, 0.2)'
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {isRegister && (
            <div className="form-group">
              <label className="form-label">Họ và tên *</label>
              <input
                type="text"
                className="form-input"
                placeholder="Nguyễn Văn A"
                value={name}
                onChange={e => setName(e.target.value)}
                required
              />
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Email *</label>
            <input
              type="email"
              className="form-input"
              placeholder="example@gmail.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Mật khẩu *</label>
            <input
              type="password"
              className="form-input"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>

          {isRegister && (
            <>
              <div className="form-group">
                <label className="form-label">Số điện thoại</label>
                <input
                  type="tel"
                  className="form-input"
                  placeholder="0987654321"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Địa chỉ nhận hàng</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Số nhà, Tên đường, Quận, TP"
                  value={address}
                  onChange={e => setAddress(e.target.value)}
                />
              </div>
            </>
          )}

          <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: '1rem' }}>
            {isRegister ? <UserPlus size={18} /> : <LogIn size={18} />}
            {isRegister ? 'Đăng Ký' : 'Đăng Nhập'}
          </button>
        </form>

        <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          {isRegister ? 'Đã có tài khoản? ' : 'Chưa có tài khoản? '}
          <button
            onClick={() => {
              setIsRegister(!isRegister);
              setError('');
            }}
            style={{ color: 'var(--accent-primary)', fontWeight: 600, textDecoration: 'underline' }}
          >
            {isRegister ? 'Đăng nhập ngay' : 'Đăng ký ngay'}
          </button>
        </div>

        <div style={{ marginTop: '1rem', borderTop: '1px solid var(--glass-border)', paddingTop: '1rem', fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center' }}>
          Tài khoản demo:<br />
          Khách: <strong>khachhang@gmail.com</strong> / mật khẩu: <strong>user123</strong><br />
          Admin: <strong>admin@techstore.com</strong> / mật khẩu: <strong>admin123</strong>
        </div>
      </div>
    </div>
  );
}
