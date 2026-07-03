/* ProductCard.jsx */
import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { ShoppingCart, Eye } from 'lucide-react';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  
  // Calculate discount percentage if old price exists
  const discountPercent = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  // CSS-based mock device rendering in case unsplash fails or for premium look
  const getCategoryEmoji = () => {
    if (product.category === 'laptop') return '💻';
    if (product.category === 'phone') return '📱';
    return '🖥️';
  };

  return (
    <div className="product-card glass-card">
      <div className="product-image-container">
        {discountPercent > 0 && (
          <span className="product-card-badge badge badge-danger">
            -{discountPercent}%
          </span>
        )}
        
        {/* Device preview with nice ambient glow */}
        <div style={{
          position: 'absolute',
          top: 0, right: 0, bottom: 0, left: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '4.5rem',
          filter: 'drop-shadow(0 0 10px rgba(255,255,255,0.15))'
        }}>
          {getCategoryEmoji()}
        </div>

        {/* Real image overlay */}
        <img 
          src={product.image} 
          alt={product.name} 
          className="product-image"
          onError={(e) => { e.target.style.opacity = 0; }} // hide if image fails, fall back to emoji
        />
      </div>

      <div className="product-info">
        <span className="product-brand">{product.brand}</span>
        <h3 className="product-name">
          <Link to={`/product/${product.id}`}>{product.name}</Link>
        </h3>
        
        <div className="product-specs-summary">
          {product.specs.ram && <span className="spec-chip">{product.specs.ram} RAM</span>}
          {product.specs.cpu && <span className="spec-chip" style={{ maxWidth: '140px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{product.specs.cpu}</span>}
          {product.specs.storage && <span className="spec-chip">{product.specs.storage}</span>}
        </div>

        <div className="product-price-row">
          <div>
            <span className="product-price">
              {product.price.toLocaleString('vi-VN')}đ
            </span>
            {product.oldPrice && (
              <span className="product-price-old">
                {product.oldPrice.toLocaleString('vi-VN')}đ
              </span>
            )}
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <Link to={`/product/${product.id}`} className="action-icon-btn edit" title="Xem chi tiết" style={{ width: '40px', height: '40px', borderRadius: '8px' }}>
              <Eye size={18} />
            </Link>
            {product.stock > 0 ? (
              <button 
                className="add-cart-btn" 
                onClick={() => addToCart(product, 1)}
                title="Thêm vào giỏ hàng"
              >
                <ShoppingCart size={18} />
              </button>
            ) : (
              <span style={{ fontSize: '0.75rem', color: 'var(--accent-danger)', fontWeight: 600, display: 'flex', alignItems: 'center' }}>
                Hết hàng
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
