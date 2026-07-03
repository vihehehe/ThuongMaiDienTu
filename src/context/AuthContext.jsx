/* AuthContext.jsx */
import React, { createContext, useContext, useState, useEffect } from 'react';
import { DEMO_USERS } from '../utils/mockData';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem('ts_users');
    return savedUsers ? JSON.parse(savedUsers) : DEMO_USERS;
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem('ts_current_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  useEffect(() => {
    localStorage.setItem('ts_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('ts_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('ts_current_user');
    }
  }, [currentUser]);

  const login = (email, password) => {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      setCurrentUser(user);
      return { success: true, user };
    }
    return { success: false, message: "Email hoặc mật khẩu không chính xác!" };
  };

  const register = (name, email, password, phone = '', address = '') => {
    const emailExists = users.some(u => u.email === email);
    if (emailExists) {
      return { success: false, message: "Email này đã được đăng ký!" };
    }

    const newUser = {
      id: `u-${Date.now()}`,
      name,
      email,
      password,
      role: 'user',
      phone,
      address
    };

    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    setCurrentUser(newUser);
    return { success: true, user: newUser };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const updateProfile = (updatedInfo) => {
    if (!currentUser) return { success: false, message: "Bạn chưa đăng nhập!" };

    const updatedUser = { ...currentUser, ...updatedInfo };
    setCurrentUser(updatedUser);

    const updatedUsers = users.map(u => u.id === currentUser.id ? updatedUser : u);
    setUsers(updatedUsers);
    return { success: true, user: updatedUser };
  };

  const toggleUserStatus = (userId) => {
    const updatedUsers = users.map(u => {
      if (u.id === userId) {
        // Toggle simulated block status or similar property
        return { ...u, isBlocked: !u.isBlocked };
      }
      return u;
    });
    setUsers(updatedUsers);
  };

  return (
    <AuthContext.Provider value={{
      users,
      currentUser,
      login,
      register,
      logout,
      updateProfile,
      toggleUserStatus
    }}>
      {children}
    </AuthContext.Provider>
  );
};
