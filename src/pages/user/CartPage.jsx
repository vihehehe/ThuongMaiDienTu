/* CartPage.jsx */
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { Trash2, ArrowRight, ShoppingBag, Percent, Tag, X } from 'lucide-react';
import LoginModal from '../../components/common/LoginModal';

export default function CartPage() {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    getSubtotal,
    getDiscount,
    getTotal,
    appliedCoupon,
    couponError,
    couponCodeInput,
    setCouponCodeInput,
    applyCoupon,
    removeCoupon
  } = useCart();

  const [isLoginOpen, setIsLoginOpen] = useState(false);

  const handleCheckoutClick = () => {
    if (!currentUser) {
      setIsLoginOpen(true);
    } else {
      navigate('/checkout');
    }
  };

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    applyCoupon(couponCodeInput);
  };

  if (cartItems.length === 0) {
    return (
      <div className="glass-panel" style={{
        padding: '5rem 2rem',
        borderRadius: 'var(--border-radius-lg)',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1.5rem',
        maxWidth: '700px',
        margin: '0 auto'
      }}>
        <div style={{ fontSize: '4rem' }}>🛒</div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Giỏ hàng của bạn đang trống</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', maxWidth: '400px' }}>
          Hãy quay lại cửa hàng để lựa chọn cho mình những sản phẩm công nghệ hiện đại và ưng ý nhất nhé!
        </p>
        <Link to="/" className="btn btn-primary">
          <ShoppingBag size={18} /> Khám Phá Sản Phẩm Ngay
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="gradient-text" style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '2rem' }}>
        Giỏ Hàng Của Bạn
      </h1>

      <div className="cart-split">
        {/* Left Side: Items list */}
        <div className="cart-items-list">
          {cartItems.map(item => (
            <div key={item.id} className="cart-item glass-panel">
              <div className="flex-center" style={{ fontSize: '2.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', padding: '10px' }}>
                {item.id.includes('p3') || item.id.includes('p4') || item.id.includes('p8') ? '📱' : item.id.includes('p6') || item.id.includes('p7') ? '🖥️' : '💻'}
              </div>
              
              <div className="cart-item-info">
                <Link to={`/product/${item.id}`} className="cart-item-name">{item.name}</Link>
                <span className="cart-item-price">{item.price.toLocaleString('vi-VN')} đ</span>
              </div>

              <div className="cart-quantity-controls">
                <button className="qty-btn" onClick={() => updateQuantity(item.id, -1)}>-</button>
                <span className="qty-val">{item.quantity}</span>
                <button className="qty-btn" onClick={() => updateQuantity(item.id, 1)}>+</button>
              </div>

              <div className="cart-item-subtotal">
                {(item.price * item.quantity).toLocaleString('vi-VN')} đ
              </div>

              <button className="remove-item-btn" onClick={() => removeFromCart(item.id)} title="Xóa khỏi giỏ hàng">
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>

        {/* Right Side: Totals summary */}
        <div className="order-summary-box glass-panel">
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '8px' }}>
            Hóa Đơn Chi Tiết
          </h2>

          <div className="summary-row">
            <span>Tạm tính ({cartItems.reduce((acc, i) => acc + i.quantity, 0)} sp)</span>
            <span style={{ fontWeight: 600 }}>{getSubtotal().toLocaleString('vi-VN')} đ</span>
          </div>

          <div className="summary-row">
            <span>Giảm giá</span>
            <span style={{ color: getDiscount() > 0 ? 'var(--accent-success)' : 'inherit', fontWeight: 600 }}>
              {getDiscount() > 0 ? `-${getDiscount().toLocaleString('vi-VN')} đ` : '0 đ'}
            </span>
          </div>

          <div className="summary-row">
            <span>Phí vận chuyển</span>
            <span style={{ color: 'var(--accent-success)', fontWeight: 600 }}>
              {getSubtotal() >= 5000000 ? 'Miễn phí' : '30.000 đ'}
            </span>
          </div>

          {/* Coupon Input */}
          <form onSubmit={handleApplyCoupon} className="coupon-section">
            <input
              type="text"
              className="coupon-input"
              placeholder="MÃ GIẢM GIÁ (ví dụ: TECHNEW)"
              value={couponCodeInput}
              onChange={e => setCouponCodeInput(e.target.value)}
              disabled={!!appliedCoupon}
            />
            {appliedCoupon ? (
              <button type="button" className="btn btn-secondary btn-sm" onClick={removeCoupon} style={{ padding: '10px 14px' }}>
                <X size={16} /> Gỡ
              </button>
            ) : (
              <button type="submit" className="btn btn-secondary btn-sm" style={{ padding: '10px 14px' }}>
                Áp Dụng
              </button>
            )}
          </form>

          {couponError && (
            <div style={{ color: 'var(--accent-danger)', fontSize: '0.8rem', marginTop: '-12px', marginBottom: '12px' }}>
              {couponError}
            </div>
          )}

          {appliedCoupon && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              color: 'var(--accent-success)',
              fontSize: '0.85rem',
              marginTop: '-12px',
              marginBottom: '12px',
              background: 'rgba(18, 184, 134, 0.1)',
              padding: '8px 12px',
              borderRadius: 'var(--border-radius-sm)',
              border: '1px solid rgba(18, 184, 134, 0.2)'
            }}>
              <Tag size={12} /> Áp dụng thành công mã <strong>{appliedCoupon.code}</strong> (giảm {appliedCoupon.type === 'percent' ? `${appliedCoupon.value}%` : `${appliedCoupon.value.toLocaleString('vi-VN')}đ`})
            </div>
          )}

          <div className="summary-row total">
            <span>Tổng thanh toán</span>
            <span>
              {(getTotal() + (getSubtotal() >= 5000000 ? 0 : 30000)).toLocaleString('vi-VN')} đ
            </span>
          </div>

          <button className="btn btn-primary btn-block" style={{ marginTop: '1.5rem' }} onClick={handleCheckoutClick}>
            Tiến Hành Thanh Toán <ArrowRight size={16} />
          </button>
        </div>
      </div>

      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </div>
  );
}
