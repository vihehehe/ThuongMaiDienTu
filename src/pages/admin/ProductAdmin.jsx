/* ProductAdmin.jsx */
import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Plus, Edit2, Trash2, X, PlusCircle, Check } from 'lucide-react';

export default function ProductAdmin() {
  const { products, addProduct, updateProduct, deleteProduct } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Form Fields
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [price, setPrice] = useState('');
  const [oldPrice, setOldPrice] = useState('');
  const [stock, setStock] = useState('');
  const [category, setCategory] = useState('laptop');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');

  // Specs Fields
  const [cpu, setCpu] = useState('');
  const [ram, setRam] = useState('');
  const [storage, setStorage] = useState('');
  const [display, setDisplay] = useState('');
  const [gpu, setGpu] = useState('');
  const [color, setColor] = useState('');

  const resetForm = () => {
    setName('');
    setBrand('');
    setPrice('');
    setOldPrice('');
    setStock('');
    setCategory('laptop');
    setDescription('');
    setImage('');
    setCpu('');
    setRam('');
    setStorage('');
    setDisplay('');
    setGpu('');
    setColor('');
    setEditingId(null);
  };

  const handleEditClick = (p) => {
    setEditingId(p.id);
    setName(p.name);
    setBrand(p.brand);
    setPrice(p.price);
    setOldPrice(p.oldPrice || '');
    setStock(p.stock);
    setCategory(p.category);
    setDescription(p.description);
    setImage(p.image || '');

    // Specs
    setCpu(p.specs.cpu || '');
    setRam(p.specs.ram || '');
    setStorage(p.specs.storage || '');
    setDisplay(p.specs.display || '');
    setGpu(p.specs.gpu || '');
    setColor(p.specs.color || '');

    setIsModalOpen(true);
  };

  const handleDeleteClick = (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa sản phẩm này không?')) {
      deleteProduct(id);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const productData = {
      name,
      brand,
      price: Number(price),
      oldPrice: oldPrice ? Number(oldPrice) : null,
      stock: Number(stock),
      category,
      description,
      image: image || "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80",
      specs: { cpu, ram, storage, display, gpu, color }
    };

    if (editingId) {
      updateProduct(editingId, productData);
    } else {
      addProduct(productData);
    }

    setIsModalOpen(false);
    resetForm();
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 className="gradient-text" style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '4px' }}>Quản Lý Sản Phẩm</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Thêm, sửa, xóa và quản lý tồn kho các sản phẩm công nghệ.</p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => {
            resetForm();
            setIsModalOpen(true);
          }}
        >
          <Plus size={18} /> Thêm Sản Phẩm
        </button>
      </div>

      {/* Products Table */}
      <div className="glass-panel" style={{ padding: '1rem', borderRadius: 'var(--border-radius-md)' }}>
        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Sản phẩm</th>
                <th>Phân loại</th>
                <th>Thương hiệu</th>
                <th>Giá bán</th>
                <th>Tồn kho</th>
                <th>Đã bán</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div className="flex-center" style={{ width: '40px', height: '40px', background: 'rgba(255,255,255,0.03)', borderRadius: '4px', fontSize: '1.25rem' }}>
                        {p.category === 'laptop' ? '💻' : p.category === 'phone' ? '📱' : '🖥️'}
                      </div>
                      <div style={{ fontWeight: 600 }}>{p.name}</div>
                    </div>
                  </td>
                  <td>
                    <span className="badge badge-primary" style={{ textTransform: 'capitalize' }}>
                      {p.category === 'laptop' ? 'Laptop' : p.category === 'phone' ? 'Điện thoại' : 'PC / Computer'}
                    </span>
                  </td>
                  <td>{p.brand}</td>
                  <td style={{ fontWeight: 700 }}>{p.price.toLocaleString('vi-VN')} đ</td>
                  <td>
                    {p.stock === 0 ? (
                      <span className="badge badge-danger">Hết hàng</span>
                    ) : p.stock <= 5 ? (
                      <span className="badge badge-warning">Cảnh báo: {p.stock}</span>
                    ) : (
                      <span style={{ fontWeight: 600 }}>{p.stock} cái</span>
                    )}
                  </td>
                  <td>{p.sales} cái</td>
                  <td>
                    <div className="admin-action-btns">
                      <button className="action-icon-btn edit" onClick={() => handleEditClick(p)} title="Chỉnh sửa">
                        <Edit2 size={14} />
                      </button>
                      <button className="action-icon-btn delete" onClick={() => handleDeleteClick(p.id)} title="Xóa sản phẩm">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Product Modal */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content glass-panel" style={{ maxWidth: '650px', maxHeight: '90vh', overflowY: 'auto' }} onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setIsModalOpen(false)}>
              <X size={20} />
            </button>

            <h2 className="gradient-text" style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1.5rem' }}>
              {editingId ? 'Chỉnh Sửa Sản Phẩm' : 'Thêm Sản Phẩm Mới'}
            </h2>

            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Tên sản phẩm *</label>
                  <input type="text" className="form-input" value={name} onChange={e => setName(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Thương hiệu *</label>
                  <input type="text" className="form-input" placeholder="Apple, Dell..." value={brand} onChange={e => setBrand(e.target.value)} required />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Giá bán (đ) *</label>
                  <input type="number" className="form-input" value={price} onChange={e => setPrice(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Giá cũ (đ)</label>
                  <input type="number" className="form-input" placeholder="Nếu có giảm giá" value={oldPrice} onChange={e => setOldPrice(e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Số lượng kho *</label>
                  <input type="number" className="form-input" value={stock} onChange={e => setStock(e.target.value)} required />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.8fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Danh mục *</label>
                  <select className="form-select" value={category} onChange={e => setCategory(e.target.value)}>
                    <option value="laptop">Laptop</option>
                    <option value="phone">Điện thoại</option>
                    <option value="computer">PC / Computer</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Ảnh sản phẩm (URL)</label>
                  <input type="text" className="form-input" placeholder="https://unsplash..." value={image} onChange={e => setImage(e.target.value)} />
                </div>
              </div>

              {/* Specs Sub-Form */}
              <h3 style={{ fontSize: '1rem', fontWeight: 700, margin: '1.5rem 0 1rem 0', borderTop: '1px solid var(--glass-border)', paddingTop: '1rem' }}>
                Thông Số Kỹ Thuật Chi Tiết
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Vi xử lý (CPU)</label>
                  <input type="text" className="form-input" placeholder="Intel i7, Apple M3..." value={cpu} onChange={e => setCpu(e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Bộ nhớ (RAM)</label>
                  <input type="text" className="form-input" placeholder="16GB, 32GB..." value={ram} onChange={e => setRam(e.target.value)} />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Dung lượng ổ cứng</label>
                  <input type="text" className="form-input" placeholder="512GB SSD, 1TB SSD..." value={storage} onChange={e => setStorage(e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Màn hình hiển thị</label>
                  <input type="text" className="form-input" placeholder="15.6 inch OLED..." value={display} onChange={e => setDisplay(e.target.value)} />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Card đồ họa (GPU)</label>
                  <input type="text" className="form-input" placeholder="RTX 4060..." value={gpu} onChange={e => setGpu(e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Màu sắc thiết bị</label>
                  <input type="text" className="form-input" placeholder="Space Black, Silver..." value={color} onChange={e => setColor(e.target.value)} />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Mô tả sản phẩm *</label>
                <textarea className="form-textarea" rows="3" value={description} onChange={e => setDescription(e.target.value)} required />
              </div>

              <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: '1rem' }}>
                {editingId ? <Check size={18} /> : <PlusCircle size={18} />}
                {editingId ? 'Cập Nhật Sản Phẩm' : 'Tạo Sản Phẩm'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
