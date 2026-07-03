/* UserAdmin.jsx */
import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Shield, ShieldAlert, UserX, UserCheck } from 'lucide-react';

export default function UserAdmin() {
  const { users, toggleUserStatus } = useAuth();

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 className="gradient-text" style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '4px' }}>Quản Lý Người Dùng</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Quản lý phân quyền và kiểm soát trạng thái hoạt động của người dùng hệ thống.</p>
      </div>

      {/* Users Table */}
      <div className="glass-panel" style={{ padding: '1rem', borderRadius: 'var(--border-radius-md)' }}>
        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Người dùng</th>
                <th>Email</th>
                <th>Số điện thoại</th>
                <th>Địa chỉ nhận hàng</th>
                <th>Vai trò</th>
                <th>Trạng thái</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id} style={{ opacity: u.isBlocked ? 0.6 : 1 }}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div className="avatar flex-center" style={{ width: '36px', height: '36px', fontSize: '0.95rem' }}>
                        {u.name.charAt(0).toUpperCase()}
                      </div>
                      <div style={{ fontWeight: 600 }}>{u.name}</div>
                    </div>
                  </td>
                  <td>{u.email}</td>
                  <td>{u.phone || 'Chưa cung cấp'}</td>
                  <td style={{ maxWidth: '240px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={u.address}>
                    {u.address || 'Chưa cung cấp'}
                  </td>
                  <td>
                    {u.role === 'admin' ? (
                      <span className="badge badge-success" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <Shield size={12} /> Admin
                      </span>
                    ) : (
                      <span className="badge badge-primary">User</span>
                    )}
                  </td>
                  <td>
                    {u.isBlocked ? (
                      <span className="badge badge-danger">Đã khóa</span>
                    ) : (
                      <span className="badge badge-success">Đang hoạt động</span>
                    )}
                  </td>
                  <td>
                    {u.role !== 'admin' ? (
                      <button
                        className={`btn ${u.isBlocked ? 'btn-primary' : 'btn-danger'} btn-sm`}
                        onClick={() => toggleUserStatus(u.id)}
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                      >
                        {u.isBlocked ? (
                          <>
                            <UserCheck size={14} /> Mở khóa
                          </>
                        ) : (
                          <>
                            <UserX size={14} /> Khóa TK
                          </>
                        )}
                      </button>
                    ) : (
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Mặc định</span>
                    )}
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
