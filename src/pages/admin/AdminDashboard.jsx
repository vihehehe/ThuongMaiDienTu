/* AdminDashboard.jsx */
import React from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { DollarSign, ShoppingCart, Package, Tag, ArrowUp, ArrowDown } from 'lucide-react';

export default function AdminDashboard() {
  const { products, orders, coupons } = useApp();
  const { users } = useAuth();

  // Statistics calculation
  const totalRevenue = orders
    .filter(o => o.status !== 'cancelled')
    .reduce((sum, o) => sum + o.total, 0);

  const activeOrdersCount = orders.filter(o => o.status !== 'cancelled').length;
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);
  const activeCouponsCount = coupons.filter(c => c.active).length;

  // Sorting products for sales metrics
  const bestSellers = [...products].sort((a, b) => b.sales - a.sales).slice(0, 4);
  const slowSellers = [...products].sort((a, b) => a.sales - b.sales).slice(0, 4);

  // SVG Chart points calculation for past 6 months (mock data representing orders trend)
  const chartData = [
    { month: 'T1', rev: 25000000 },
    { month: 'T2', rev: 42000000 },
    { month: 'T3', rev: 35000000 },
    { month: 'T4', rev: 68000000 },
    { month: 'T5', rev: 55000000 },
    { month: 'T6', rev: totalRevenue > 0 ? totalRevenue : 95000000 }
  ];

  const maxVal = Math.max(...chartData.map(d => d.rev));
  const points = chartData.map((d, i) => {
    const x = 50 + i * 90;
    const y = 170 - (d.rev / maxVal) * 120;
    return `${x},${y}`;
  }).join(' ');

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 className="gradient-text" style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '4px' }}>Bảng Điều Khiển Quản Trị</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Chào mừng trở lại! Dưới đây là tóm tắt hoạt động bán hàng của cửa hàng.</p>
      </div>

      {/* Stats Cards Grid */}
      <div className="stats-grid">
        <div className="stats-card glass-panel">
          <div className="stats-info">
            <span className="stats-label">Doanh thu</span>
            <span className="stats-value">{totalRevenue.toLocaleString('vi-VN')} đ</span>
          </div>
          <div className="stats-icon blue">
            <DollarSign size={22} />
          </div>
        </div>

        <div className="stats-card glass-panel">
          <div className="stats-info">
            <span className="stats-label">Số đơn hàng</span>
            <span className="stats-value">{activeOrdersCount} đơn</span>
          </div>
          <div className="stats-icon purple">
            <ShoppingCart size={22} />
          </div>
        </div>

        <div className="stats-card glass-panel">
          <div className="stats-info">
            <span className="stats-label">Tồn kho tổng</span>
            <span className="stats-value">{totalStock} cái</span>
          </div>
          <div className="stats-icon green">
            <Package size={22} />
          </div>
        </div>

        <div className="stats-card glass-panel">
          <div className="stats-info">
            <span className="stats-label">Coupon hoạt động</span>
            <span className="stats-value">{activeCouponsCount} mã</span>
          </div>
          <div className="stats-icon red">
            <Tag size={22} />
          </div>
        </div>
      </div>

      {/* Chart and Lists Row */}
      <div className="admin-charts-grid">
        {/* SVG Chart Panel */}
        <div className="admin-chart-card glass-panel">
          <div className="chart-title-row">
            <h2 style={{ fontSize: '1.15rem', fontWeight: 700 }}>Xu Hướng Doanh Số (6 Tháng Qua)</h2>
            <span style={{ fontSize: '0.85rem', color: 'var(--accent-success)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '2px' }}>
              <ArrowUp size={14} /> +12.5%
            </span>
          </div>

          <div className="chart-svg-container">
            <svg width="100%" height="180" viewBox="0 0 550 180" style={{ overflow: 'visible' }}>
              <defs>
                <linearGradient id="chart-gradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="var(--accent-primary)" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              <line x1="50" y1="30" x2="500" y2="30" className="chart-gridline" />
              <line x1="50" y1="90" x2="500" y2="90" className="chart-gridline" />
              <line x1="50" y1="150" x2="500" y2="150" className="chart-gridline" />

              {/* Line & Area Area */}
              <polygon points={`50,170 ${points} 500,170`} className="chart-area" />
              <polyline points={points} className="chart-line" />

              {/* Dot Markers */}
              {chartData.map((d, i) => {
                const x = 50 + i * 90;
                const y = 170 - (d.rev / maxVal) * 120;
                return (
                  <g key={i}>
                    <circle cx={x} cy={y} r="5" fill="var(--accent-primary)" stroke="white" strokeWidth="1.5" />
                    <text x={x} y={y - 10} textAnchor="middle" fill="var(--text-primary)" fontSize="10" fontWeight="600">
                      {Math.round(d.rev / 1000000)}M
                    </text>
                  </g>
                );
              })}
            </svg>
            <div className="chart-labels-x" style={{ paddingLeft: '50px', paddingRight: '50px' }}>
              {chartData.map((d, i) => <span key={i}>{d.month}</span>)}
            </div>
          </div>
        </div>

        {/* Product Sales Lists */}
        <div className="admin-chart-card glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <ArrowUp size={16} style={{ color: 'var(--accent-success)' }} /> Bán Chạy Nhất
            </h2>
            <div className="product-sales-list">
              {bestSellers.map(p => (
                <div key={p.id} className="sales-list-item">
                  <div className="sales-item-img flex-center" style={{ fontSize: '1.25rem' }}>
                    {p.category === 'laptop' ? '💻' : p.category === 'phone' ? '📱' : '🖥️'}
                  </div>
                  <span className="sales-item-name">{p.name}</span>
                  <span className="sales-item-count">{p.sales} đã bán</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <ArrowDown size={16} style={{ color: 'var(--accent-danger)' }} /> Bán Chậm Nhất
            </h2>
            <div className="product-sales-list">
              {slowSellers.map(p => (
                <div key={p.id} className="sales-list-item">
                  <div className="sales-item-img flex-center" style={{ fontSize: '1.25rem' }}>
                    {p.category === 'laptop' ? '💻' : p.category === 'phone' ? '📱' : '🖥️'}
                  </div>
                  <span className="sales-item-name">{p.name}</span>
                  <span className="sales-item-count">{p.sales} đã bán</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="glass-panel" style={{ padding: '1.5rem', borderRadius: 'var(--border-radius-md)' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem' }}>Đơn Hàng Mới Nhất</h2>
        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Mã đơn</th>
                <th>Khách hàng</th>
                <th>Tổng tiền</th>
                <th>Hình thức</th>
                <th>Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 5).map(o => (
                <tr key={o.id}>
                  <td style={{ fontWeight: 600, color: 'var(--accent-primary)' }}>#{o.id}</td>
                  <td>{o.userName}</td>
                  <td style={{ fontWeight: 700 }}>{o.total.toLocaleString('vi-VN')} đ</td>
                  <td>{o.paymentMethod === 'cod' ? 'COD' : 'Bank QR'}</td>
                  <td>
                    <span className={`badge ${o.status === 'delivered' ? 'badge-success' : o.status === 'pending' ? 'badge-warning' : o.status === 'cancelled' ? 'badge-danger' : 'badge-primary'}`}>
                      {o.status === 'delivered' ? 'Đã giao' : o.status === 'pending' ? 'Chờ duyệt' : o.status === 'cancelled' ? 'Đã hủy' : 'Đang xử lý'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
