/* FilterSidebar.jsx */
import React from 'react';
import { useApp } from '../../context/AppContext';
import { RefreshCw, Filter, ShieldCheck } from 'lucide-react';

export default function FilterSidebar() {
  const {
    products,
    selectedCategory,
    setSelectedCategory,
    selectedBrands,
    setSelectedBrands,
    priceRange,
    setPriceRange,
    selectedSpecs,
    setSelectedSpecs,
    resetFilters
  } = useApp();

  // Extract all unique brands from products
  const brands = [...new Set(products.map(p => p.brand))];

  const handleBrandChange = (brand) => {
    if (selectedBrands.includes(brand)) {
      setSelectedBrands(prev => prev.filter(b => b !== brand));
    } else {
      setSelectedBrands(prev => [...prev, brand]);
    }
  };

  const handleRamChange = (ramVal) => {
    const activeRams = selectedSpecs.ram;
    if (activeRams.includes(ramVal)) {
      setSelectedSpecs(prev => ({
        ...prev,
        ram: prev.ram.filter(r => r !== ramVal)
      }));
    } else {
      setSelectedSpecs(prev => ({
        ...prev,
        ram: [...prev.ram, ramVal]
      }));
    }
  };

  const handleCpuChange = (cpuVal) => {
    const activeCpus = selectedSpecs.cpuType;
    if (activeCpus.includes(cpuVal)) {
      setSelectedSpecs(prev => ({
        ...prev,
        cpuType: prev.cpuType.filter(c => c !== cpuVal)
      }));
    } else {
      setSelectedSpecs(prev => ({
        ...prev,
        cpuType: [...prev.cpuType, cpuVal]
      }));
    }
  };

  return (
    <aside className="filter-sidebar glass-panel">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>
        <h2 style={{ fontSize: '1.2rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Filter size={18} className="gradient-text" /> Bộ Lọc Sản Phẩm
        </h2>
        <button 
          onClick={resetFilters}
          className="icon-btn" 
          title="Xóa tất cả bộ lọc"
          style={{ width: '32px', height: '32px' }}
        >
          <RefreshCw size={14} />
        </button>
      </div>

      {/* Category Filter */}
      <div className="filter-section">
        <h3 className="filter-title">Danh Mục</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {[
            { id: 'all', label: 'Tất Cả Sản Phẩm' },
            { id: 'laptop', label: 'Laptop Cao Cấp' },
            { id: 'phone', label: 'Điện Thoại Thông Minh' },
            { id: 'computer', label: 'Máy Tính & PC Gaming' }
          ].map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              style={{
                textAlign: 'left',
                padding: '10px 14px',
                borderRadius: 'var(--border-radius-sm)',
                fontSize: '0.9rem',
                fontWeight: selectedCategory === cat.id ? 600 : 400,
                color: selectedCategory === cat.id ? 'var(--text-primary)' : 'var(--text-secondary)',
                background: selectedCategory === cat.id ? 'var(--accent-primary)' : 'rgba(255, 255, 255, 0.02)',
                border: '1px solid',
                borderColor: selectedCategory === cat.id ? 'var(--accent-primary)' : 'var(--glass-border)',
                transition: 'all var(--transition-fast)'
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Brand Filter */}
      <div className="filter-section">
        <h3 className="filter-title">Thương Hiệu</h3>
        <div className="filter-options">
          {brands.map(brand => (
            <label key={brand} className="checkbox-label">
              <input
                type="checkbox"
                className="checkbox-input"
                checked={selectedBrands.includes(brand)}
                onChange={() => handleBrandChange(brand)}
              />
              <span className="checkbox-custom">
                {selectedBrands.includes(brand) && <span style={{ width: '8px', height: '8px', background: 'white', borderRadius: '1px' }}></span>}
              </span>
              {brand}
            </label>
          ))}
        </div>
      </div>

      {/* Price Range Filter */}
      <div className="filter-section">
        <h3 className="filter-title">Mức Giá Tối Đa</h3>
        <div className="price-range-container">
          <input
            type="range"
            min="10000000"
            max="100000000"
            step="5000000"
            className="price-range-slider"
            value={priceRange}
            onChange={(e) => setPriceRange(Number(e.target.value))}
          />
          <div className="price-values">
            <span>10 Tr</span>
            <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>
              {priceRange.toLocaleString('vi-VN')} đ
            </span>
            <span>100 Tr</span>
          </div>
        </div>
      </div>

      {/* RAM Specs Filter */}
      <div className="filter-section">
        <h3 className="filter-title">Bộ Nhớ RAM</h3>
        <div className="filter-options">
          {['8GB', '12GB', '16GB', '32GB', '48GB'].map(ramVal => (
            <label key={ramVal} className="checkbox-label">
              <input
                type="checkbox"
                className="checkbox-input"
                checked={selectedSpecs.ram.includes(ramVal)}
                onChange={() => handleRamChange(ramVal)}
              />
              <span className="checkbox-custom">
                {selectedSpecs.ram.includes(ramVal) && <span style={{ width: '8px', height: '8px', background: 'white', borderRadius: '1px' }}></span>}
              </span>
              {ramVal}
            </label>
          ))}
        </div>
      </div>

      {/* CPU Specs Filter */}
      <div className="filter-section" style={{ borderBottom: 'none', paddingBottom: 0 }}>
        <h3 className="filter-title">Dòng Vi Xử Lý</h3>
        <div className="filter-options">
          {[
            { id: 'Intel', label: 'Intel Core' },
            { id: 'AMD', label: 'AMD Ryzen' },
            { id: 'Apple', label: 'Apple Silicon (M)' },
            { id: 'Snapdragon', label: 'Qualcomm Snapdragon' }
          ].map(cpu => (
            <label key={cpu.id} className="checkbox-label">
              <input
                type="checkbox"
                className="checkbox-input"
                checked={selectedSpecs.cpuType.includes(cpu.id)}
                onChange={() => handleCpuChange(cpu.id)}
              />
              <span className="checkbox-custom">
                {selectedSpecs.cpuType.includes(cpu.id) && <span style={{ width: '8px', height: '8px', background: 'white', borderRadius: '1px' }}></span>}
              </span>
              {cpu.label}
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
}
