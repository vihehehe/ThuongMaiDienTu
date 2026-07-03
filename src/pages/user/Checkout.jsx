/* Checkout.jsx */
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useApp } from '../../context/AppContext';
import { CreditCard, Truck, CheckCircle2, ChevronLeft, ShoppingCart } from 'lucide-react';

export default function Checkout() {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { cartItems, getSubtotal, getDiscount, getTotal, clearCart, appliedCoupon } = useCart();
  const { createOrder } = useApp();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderId, setOrderId] = useState('');

  // Load user default details if available
  useEffect(() => {
    if (currentUser) {
      setName(currentUser.name || '');
      setPhone(currentUser.phone || '');
      setAddress(currentUser.address || '');
    } else {
      navigate('/cart');
    }
  }, [currentUser]);

  if (cartItems.length === 0 && !isSuccess) {
    return (
      <div className="glass-panel" style={{ padding: '4rem', textAlign: 'center', borderRadius: 'var(--border-radius-lg)', maxWidth: '600px', margin: '0 auto' }}>
        <h2 style={{ marginBottom: '1rem' }}>Giỏ hàng trống!</h2>
        <Link to="/" className="btn btn-primary">Quay lại trang chủ</Link>
      </div>
    );
  }

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!name || !phone || !address) {
      alert('Vui lòng nhập đầy đủ thông tin giao hàng!');
      return;
    }

    const shippingCharge = getSubtotal() >= 5000000 ? 0 : 30000;
    const finalAmount = getTotal() + shippingCharge;

    const orderData = {
      userId: currentUser.id,
      userName: currentUser.name,
      items: cartItems.map(item => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image
      })),
      subtotal: getSubtotal(),
      discount: getDiscount(),
      total: finalAmount,
      couponUsed: appliedCoupon ? appliedCoupon.code : null,
      paymentMethod,
      shippingInfo: { name, phone, address }
    };

    const res = createOrder(orderData);
    if (res.success) {
      setOrderId(res.order.id);
      setIsSuccess(true);
      clearCart();
    }
  };

  if (isSuccess) {
    return (
      <div className="glass-panel flex-center" style={{
        flexDirection: 'column',
        padding: '5rem 2rem',
        borderRadius: 'var(--border-radius-lg)',
        textAlign: 'center',
        maxWidth: '650px',
        margin: '0 auto',
        gap: '1.25rem'
      }}>
        <CheckCircle2 size={80} style={{ color: 'var(--accent-success)' }} />
        <h1 className="gradient-text" style={{ fontSize: '2.25rem', fontWeight: 800 }}>Đặt Hàng Thành Công!</h1>
        <p style={{ fontSize: '1.1rem', fontWeight: 600 }}>Mã đơn hàng: <span style={{ color: 'var(--accent-primary)' }}>#{orderId}</span></p>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', maxWidth: '450px', lineHeight: 1.5 }}>
          Cảm ơn bạn đã mua sắm tại TechStore. Đơn hàng của bạn đang được chuẩn bị và sẽ sớm giao tới địa chỉ được cung cấp.
        </p>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
          <Link to="/dashboard?tab=orders" className="btn btn-primary">Theo Dõi Đơn Hàng</Link>
          <Link to="/" className="btn btn-secondary">Tiếp Tục Mua Sắm</Link>
        </div>
      </div>
    );
  }

  const shippingCharge = getSubtotal() >= 5000000 ? 0 : 30000;

  return (
    <div>
      <Link to="/cart" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: 'var(--text-secondary)', marginBottom: '1.5rem', fontWeight: 500 }}>
        <ChevronLeft size={16} /> Quay lại giỏ hàng
      </Link>

      <h1 className="gradient-text" style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '2rem' }}>Thanh Toán Đơn Hàng</h1>

      <div className="cart-split">
        {/* Left Side: Delivery form */}
        <form onSubmit={handlePlaceOrder} className="glass-panel" style={{ padding: '2rem', borderRadius: 'var(--border-radius-md)' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Truck size={18} className="gradient-text" /> Thông Tin Giao Hàng
          </h2>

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
            <label className="form-label">Số điện thoại liên hệ *</label>
            <input
              type="tel"
              className="form-input"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Địa chỉ nhận hàng chi tiết *</label>
            <input
              type="text"
              className="form-input"
              value={address}
              onChange={e => setAddress(e.target.value)}
              required
            />
          </div>

          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginTop: '2rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CreditCard size={18} className="gradient-text-purple" /> Phương Thức Thanh Toán
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <label className="checkbox-label" style={{
              padding: '14px',
              borderRadius: 'var(--border-radius-sm)',
              background: paymentMethod === 'cod' ? 'rgba(0,113,227,0.06)' : 'rgba(255,255,255,0.02)',
              border: paymentMethod === 'cod' ? '1px solid var(--accent-primary)' : '1px solid var(--glass-border)'
            }}>
              <input
                type="radio"
                name="payment"
                value="cod"
                checked={paymentMethod === 'cod'}
                onChange={() => setPaymentMethod('cod')}
                style={{ cursor: 'pointer' }}
              />
              <div style={{ marginLeft: '10px' }}>
                <strong style={{ display: 'block', color: 'var(--text-primary)' }}>Thanh toán khi nhận hàng (COD)</strong>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Nhận hàng rồi mới thanh toán tiền mặt cho shipper.</span>
              </div>
            </label>

            <label className="checkbox-label" style={{
              padding: '14px',
              borderRadius: 'var(--border-radius-sm)',
              background: paymentMethod === 'bank' ? 'rgba(0,113,227,0.06)' : 'rgba(255,255,255,0.02)',
              border: paymentMethod === 'bank' ? '1px solid var(--accent-primary)' : '1px solid var(--glass-border)'
            }}>
              <input
                type="radio"
                name="payment"
                value="bank"
                checked={paymentMethod === 'bank'}
                onChange={() => setPaymentMethod('bank')}
                style={{ cursor: 'pointer' }}
              />
              <div style={{ marginLeft: '10px' }}>
                <strong style={{ display: 'block', color: 'var(--text-primary)' }}>Chuyển khoản ngân hàng</strong>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Chuyển khoản qua mã QR ngân hàng cực kỳ tiện lợi và nhanh chóng.</span>
              </div>
            </label>
          </div>

          <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: '2rem' }}>
            Xác Nhận Đặt Hàng ({(getTotal() + shippingCharge).toLocaleString('vi-VN')} đ)
          </button>
        </form>

        {/* Right Side: Order summary review */}
        <div className="order-summary-box glass-panel" style={{ alignSelf: 'start' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '8px' }}>
            Xem Lại Đơn Hàng
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem', maxHeight: '200px', overflowY: 'auto', paddingRight: '4px' }}>
            {cartItems.map(item => (
              <div key={item.id} style={{ display: 'flex', justifyItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '40px', height: '40px',
                  borderRadius: '4px',
                  background: 'rgba(255,255,255,0.03)',
                  fontSize: '1.25rem',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  {item.id.includes('p3') || item.id.includes('p4') || item.id.includes('p8') ? '📱' : item.id.includes('p6') || item.id.includes('p7') ? '🖥️' : '💻'}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.quantity} x {item.price.toLocaleString('vi-VN')} đ</div>
                </div>
                <div style={{ fontSize: '0.85rem', fontWeight: 700 }}>{(item.price * item.quantity).toLocaleString('vi-VN')} đ</div>
              </div>
            ))}
          </div>

          <div className="summary-row">
            <span>Tạm tính</span>
            <span>{getSubtotal().toLocaleString('vi-VN')} đ</span>
          </div>

          {getDiscount() > 0 && (
            <div className="summary-row" style={{ color: 'var(--accent-success)' }}>
              <span>Mã giảm giá ({appliedCoupon?.code})</span>
              <span>-{getDiscount().toLocaleString('vi-VN')} đ</span>
            </div>
          )}

          <div className="summary-row">
            <span>Phí giao hàng</span>
            <span>{shippingCharge > 0 ? `${shippingCharge.toLocaleString('vi-VN')} đ` : 'Miễn phí'}</span>
          </div>

          <div className="summary-row total">
            <span>Tổng số tiền</span>
            <span>{(getTotal() + shippingCharge).toLocaleString('vi-VN')} đ</span>
          </div>
        </div>
      </div>
    </div>
  );
}
