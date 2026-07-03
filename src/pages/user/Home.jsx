/* Home.jsx */
import React from 'react';
import { useApp } from '../../context/AppContext';
import FilterSidebar from '../../components/user/FilterSidebar';
import ProductCard from '../../components/user/ProductCard';
import { Sparkles, Cpu, Award } from 'lucide-react';

export default function Home() {
  const { filteredProducts, searchQuery } = useApp();

  return (
    <div className="user-layout">
      <FilterSidebar />

      <main style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {/* Banner Section */}
        {!searchQuery && (
          <section className="hero-section glass-panel">
            {/* Backdrop Glow Effects */}
            <div style={{
              position: 'absolute',
              top: '-30%', right: '-10%',
              width: '300px', height: '300px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, var(--accent-primary-glow) 0%, transparent 70%)',
              filter: 'blur(40px)',
              pointerEvents: 'none'
            }}></div>
            <div style={{
              position: 'absolute',
              bottom: '-30%', left: '-10%',
              width: '300px', height: '300px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, var(--accent-secondary-glow) 0%, transparent 70%)',
              filter: 'blur(45px)',
              pointerEvents: 'none'
            }}></div>

            <div className="hero-content">
              <div className="badge badge-primary" style={{ marginBottom: '1rem' }}>
                <Sparkles size={12} /> GIẢM GIÁ 10% VỚI MÃ: TECHNEW
              </div>
              <h1 className="hero-title">
                Khám Phá <span className="gradient-text">Siêu Phẩm</span> Công Nghệ Mới
              </h1>
              <p className="hero-subtitle">
                Trải nghiệm những dòng laptop cao cấp, điện thoại thông minh vỏ titan và máy tính gaming hiệu năng vượt trội với giá tốt nhất thị trường.
              </p>
              
              <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  <Cpu size={16} className="gradient-text" /> 100% Chính Hãng
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  <Award size={16} className="gradient-text-purple" /> Bảo Hành 12 Tháng
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Products Section Header */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '1rem' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>
              {searchQuery ? `Kết quả tìm kiếm cho: "${searchQuery}"` : 'Sản Phẩm Nổi Bật'}
            </h2>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              Hiển thị {filteredProducts.length} sản phẩm
            </span>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="products-grid">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="glass-panel" style={{
              padding: '4rem 2rem',
              borderRadius: 'var(--border-radius-md)',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1rem'
            }}>
              <div style={{ fontSize: '3rem' }}>🔍</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Không tìm thấy sản phẩm nào!</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', maxWidth: '400px' }}>
                Vui lòng điều chỉnh lại bộ lọc hoặc thay đổi từ khóa tìm kiếm của bạn để tìm thấy sản phẩm phù hợp.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
