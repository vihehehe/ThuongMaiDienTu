/* CouponAdmin.jsx */
import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Tag, Trash2, Plus, AlertCircle, Check } from 'lucide-react';

export default function CouponAdmin() {
  const { coupons, addCoupon, deleteCoupon } = useApp();

  // Form Fields
  const [code, setCode] = useState('');
  const [type, setType] = useState('percent'); // percent, fixed
  const [value, setValue] = useState('');
  const [minOrder, setMinOrder] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (!code || !value || !minOrder) {
      setError('Vui lòng điền đầy đủ các thông tin!');
      return;
    }

    const res = addCoupon({
      code: code.toUpperCase().trim(),
      type,
      value: Number(value),
      minOrder: Number(minOrder)
    });

    if (res.success) {
      setSuccess(true);
      setCode('');
      setValue('');
      setMinOrder('');
      setTimeout(() => setSuccess(false), 3000);
    } else {
      setError(res.message);
    }
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '2rem' }}>
      {/* Left side: List of coupons */}
      <div>
        <div style={{ marginBottom: '2rem' }}>
          <h1 className="gradient-text" style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '4px' }}>Quản Lý Phiếu Giảm Giá</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Quản lý các chương trình ưu đãi và mã giảm giá trên toàn hệ thống.</p>
        </div>

        <div className="glass-panel" style={{ padding: '1rem', borderRadius: 'var(--border-radius-md)' }}>
          <div className="admin-table-container">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Mã Coupon</th>
                  <th>Loại giảm</th>
                  <th>Mức giảm</th>
                  <th>Đơn tối thiểu</th>
                  <th>Trạng thái</th>
                  <th>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {coupons.map(c => (
                  <tr key={c.code}>
                    <td style={{ fontWeight: 700, color: 'var(--accent-primary)' }}>{c.code}</td>
                    <td>
                      <span className="badge badge-primary">
                        {c.type === 'percent' ? 'Theo Phần Trăm (%)' : 'Giảm trực tiếp (đ)'}
                      </span>
                    </td>
                    <td style={{ fontWeight: 600 }}>
                      {c.type === 'percent' ? `${c.value} %` : `${c.value.toLocaleString('vi-VN')} đ`}
                    </td>
                    <td>{c.minOrder.toLocaleString('vi-VN')} đ</td>
                    <td>
                      <span className="badge badge-success">Đang kích hoạt</span>
                    </td>
                    <td>
                      <button
                        className="action-icon-btn delete"
                        onClick={() => {
                          if (window.confirm(`Xóa coupon ${c.code}?`)) deleteCoupon(c.code);
                        }}
                        title="Xóa coupon"
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Right side: Add coupon form */}
      <div style={{ alignSelf: 'start', marginTop: '4rem' }}>
        <div className="glass-panel" style={{ padding: '2rem', borderRadius: 'var(--border-radius-md)' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Tag size={18} className="gradient-text" /> Tạo Mã Giảm Giá Mới
          </h2>

          {error && (
            <div style={{
              background: 'rgba(250, 82, 82, 0.1)',
              color: 'var(--accent-danger)',
              padding: '10px 14px',
              borderRadius: 'var(--border-radius-sm)',
              fontSize: '0.85rem',
              marginBottom: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              border: '1px solid rgba(250, 82, 82, 0.2)'
            }}>
              <AlertCircle size={14} /> {error}
            </div>
          )}

          {success && (
            <div style={{
              background: 'rgba(18, 184, 134, 0.1)',
              color: 'var(--accent-success)',
              padding: '10px 14px',
              borderRadius: 'var(--border-radius-sm)',
              fontSize: '0.85rem',
              marginBottom: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              border: '1px solid rgba(18, 184, 134, 0.2)'
            }}>
              <Check size={14} /> Tạo mã giảm giá thành công!
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Mã Giảm Giá *</label>
              <input
                type="text"
                className="form-input"
                placeholder="Ví dụ: TECHSTORE20"
                value={code}
                onChange={e => setCode(e.target.value.toUpperCase())}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Loại ưu đãi *</label>
              <select className="form-select" value={type} onChange={e => setType(e.target.value)}>
                <option value="percent">Giảm theo phần trăm (%)</option>
                <option value="fixed">Giảm số tiền cố định (đ)</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Mức giảm *</label>
              <input
                type="number"
                className="form-input"
                placeholder={type === 'percent' ? 'Ví dụ: 10 (%)' : 'Ví dụ: 500000 (đ)'}
                value={value}
                onChange={e => setValue(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Đơn hàng tối thiểu (đ) *</label>
              <input
                type="number"
                className="form-input"
                placeholder="Ví dụ: 5000000"
                value={minOrder}
                onChange={e => setMinOrder(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: '1rem' }}>
              <Plus size={18} /> Tạo Coupon
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
