/* CartContext.jsx */
import React, { createContext, useContext, useState, useEffect } from 'react';
import { useApp } from './AppContext';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const { validateCoupon } = useApp();
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('ts_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');
  const [couponCodeInput, setCouponCodeInput] = useState('');

  // Sync with localStorage
  useEffect(() => {
    localStorage.setItem('ts_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, quantity = 1) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        // Limit checkout to stock
        const newQty = Math.min(product.stock, existing.quantity + quantity);
        return prev.map(item => item.id === product.id ? { ...item, quantity: newQty } : item);
      }
      return [...prev, {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: Math.min(product.stock, quantity),
        maxStock: product.stock
      }];
    });
  };

  const updateQuantity = (productId, delta) => {
    setCartItems(prev => {
      return prev.map(item => {
        if (item.id === productId) {
          const newQty = item.quantity + delta;
          if (newQty <= 0) return null;
          return { ...item, quantity: Math.min(item.maxStock, newQty) };
        }
        return item;
      }).filter(Boolean);
    });
  };

  const removeFromCart = (productId) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  };

  const clearCart = () => {
    setCartItems([]);
    setAppliedCoupon(null);
    setCouponError('');
    setCouponCodeInput('');
  };

  // Cart Subtotal
  const getSubtotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  // Applied Coupon Discount
  const getDiscount = () => {
    const subtotal = getSubtotal();
    if (!appliedCoupon) return 0;
    
    if (appliedCoupon.type === 'percent') {
      return Math.floor((subtotal * appliedCoupon.value) / 100);
    } else if (appliedCoupon.type === 'fixed') {
      return appliedCoupon.value;
    }
    return 0;
  };

  // Total amount
  const getTotal = () => {
    const total = getSubtotal() - getDiscount();
    return Math.max(0, total);
  };

  // Apply Coupon Action
  const applyCoupon = (code) => {
    setCouponError('');
    if (!code) {
      setCouponError('Vui lòng nhập mã giảm giá!');
      return false;
    }

    const subtotal = getSubtotal();
    if (subtotal === 0) {
      setCouponError('Giỏ hàng trống!');
      return false;
    }

    const res = validateCoupon(code, subtotal);
    if (res.valid) {
      setAppliedCoupon(res.coupon);
      return true;
    } else {
      setAppliedCoupon(null);
      setCouponError(res.message);
      return false;
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponCodeInput('');
    setCouponError('');
  };

  // Re-validate coupon if cart items change
  useEffect(() => {
    if (appliedCoupon) {
      const subtotal = getSubtotal();
      if (subtotal === 0) {
        removeCoupon();
      } else {
        const res = validateCoupon(appliedCoupon.code, subtotal);
        if (!res.valid) {
          removeCoupon();
          setCouponError(`Mã giảm giá đã bị gỡ bỏ: ${res.message}`);
        }
      }
    }
  }, [cartItems]);

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      getSubtotal,
      getDiscount,
      getTotal,
      appliedCoupon,
      couponError,
      setCouponError,
      couponCodeInput,
      setCouponCodeInput,
      applyCoupon,
      removeCoupon
    }}>
      {children}
    </CartContext.Provider>
  );
};
