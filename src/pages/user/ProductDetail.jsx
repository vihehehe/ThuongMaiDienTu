/* ProductDetail.jsx */
import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { useCart } from '../../context/CartContext';
import { ChevronLeft, ShoppingCart, Info, Award, Truck, Check } from 'lucide-react';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products } = useApp();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [addedAlert, setAddedAlert] = useState(false);

  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="glass-panel" style={{ padding: '4rem', textAlign: 'center', borderRadius: 'var(--border-radius-lg)' }}>
        <h2 style={{ marginBottom: '1rem' }}>Không tìm thấy sản phẩm!</h2>
        <Link to="/" className="btn btn-primary">Quay lại trang chủ</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAddedAlert(true);
    setTimeout(() => setAddedAlert(false), 3000);
  };

  const decreaseQty = () => setQuantity(prev => Math.max(1, prev - 1));
  const increaseQty = () => setQuantity(prev => Math.min(product.stock, prev + 1));

  return (
    <div>
      <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: 'var(--text-secondary)', marginBottom: '1.5rem', fontWeight: 500 }}>
        <ChevronLeft size={16} /> Quay lại danh sách sản phẩm
      </Link>

      {addedAlert && (
        <div className="glass-panel flex-center" style={{
          position: 'fixed',
          top: '90px',
          right: '20px',
          padding: '12px 24px',
          borderRadius: 'var(--border-radius-md)',
          background: 'rgba(18, 184, 134, 0.9)',
          color: 'white',
          border: '1px solid rgba(18, 184, 134, 0.4)',
          zIndex: 999,
          gap: '8px',
          boxShadow: '0 8px 24px rgba(0,0,0,0.3)'
        }}>
          <Check size={18} /> Đã thêm {quantity} sản phẩm vào giỏ hàng!
        </div>
      )}

      <div className="details-container">
        {/* Gallery column */}
        <div className="details-gallery glass-panel">
          <div style={{ fontSize: '10rem', userSelect: 'none' }}>
            {product.category === 'laptop' ? '💻' : product.category === 'phone' ? '📱' : '🖥️'}
          </div>
          <img 
            src={product.image} 
            alt={product.name} 
            className="details-image" 
            style={{ position: 'absolute' }}
            onError={(e) => e.target.style.opacity = 0}
          />
        </div>

        {/* Info Column */}
        <div className="details-info">
          <span className="product-brand" style={{ fontSize: '0.9rem', marginBottom: '8px' }}>
            {product.brand}
          </span>
          <h1 className="details-name">{product.name}</h1>
          
          <div className="details-meta">
            <span className="badge badge-primary">Chính hãng</span>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              Đã bán {product.sales}
            </span>
          </div>

          <div className="details-price-box glass-panel">
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px' }}>
              <span className="details-price">{product.price.toLocaleString('vi-VN')} đ</span>
              {product.oldPrice && (
                <span className="product-price-old" style={{ fontSize: '1.2rem' }}>
                  {product.oldPrice.toLocaleString('vi-VN')} đ
                </span>
              )}
            </div>
            <div className="details-stock">
              Tình trạng: {product.stock > 0 ? (
                <span style={{ color: 'var(--accent-success)', fontWeight: 600 }}>Còn {product.stock} sản phẩm trong kho</span>
              ) : (
                <span style={{ color: 'var(--accent-danger)', fontWeight: 600 }}>Hết hàng</span>
              )}
            </div>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Info size={16} /> Mô Tả Sản Phẩm
            </h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: '0.95rem' }}>
              {product.description}
            </p>
          </div>

          {/* Specification Table */}
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '12px' }}>Thông Số Kỹ Thuật</h3>
            <table className="details-specs-table">
              <tbody>
                {Object.entries(product.specs).map(([key, val]) => (
                  <tr key={key}>
                    <td className="label" style={{ textTransform: 'capitalize' }}>
                      {key === 'cpu' ? 'CPU' : key === 'ram' ? 'RAM' : key === 'gpu' ? 'Card Đồ Họa' : key === 'display' ? 'Màn Hình' : key === 'storage' ? 'Ổ Cứng' : key === 'color' ? 'Màu sắc' : key}
                    </td>
                    <td style={{ color: 'var(--text-primary)' }}>{val}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Action Row */}
          {product.stock > 0 ? (
            <div className="details-actions">
              <div className="cart-quantity-controls">
                <button className="qty-btn" onClick={decreaseQty}>-</button>
                <span className="qty-val">{quantity}</span>
                <button className="qty-btn" onClick={increaseQty}>+</button>
              </div>

              <button className="btn btn-primary" style={{ flex: 1 }} onClick={handleAddToCart}>
                <ShoppingCart size={18} /> Thêm Vào Giỏ Hàng
              </button>
            </div>
          ) : (
            <button className="btn btn-secondary btn-block" disabled style={{ cursor: 'not-allowed' }}>
              Sản phẩm tạm hết hàng
            </button>
          )}

          {/* Extra banners */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '2.5rem', borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem' }}>
            <div style={{ display: 'flex', gap: '10px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              <Truck size={18} style={{ color: 'var(--accent-primary)' }} />
              <div>
                <strong style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '2px' }}>Miễn Phí Giao Hàng</strong>
                Cho đơn hàng từ 5 triệu đồng trở lên.
              </div>
            </div>
            <div style={{ display: 'flex', gap: '10px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              <Award size={18} style={{ color: 'var(--accent-success)' }} />
              <div>
                <strong style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '2px' }}>Hỗ Trợ Kỹ Thuật 24/7</strong>
                Bảo hành phần mềm trọn đời máy.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
