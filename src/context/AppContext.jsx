/* AppContext.jsx */
import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_PRODUCTS, INITIAL_COUPONS, INITIAL_ORDERS } from '../utils/mockData';

const AppContext = createContext();

export const useApp = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  // Products State
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('ts_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  // Coupons State
  const [coupons, setCoupons] = useState(() => {
    const saved = localStorage.getItem('ts_coupons');
    return saved ? JSON.parse(saved) : INITIAL_COUPONS;
  });

  // Orders State
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('ts_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [priceRange, setPriceRange] = useState(100000000); // Max default price
  const [selectedSpecs, setSelectedSpecs] = useState({
    ram: [],
    cpuType: [] // laptop/PC chips: Intel/Ryzen/M-series
  });

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('ts_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('ts_coupons', JSON.stringify(coupons));
  }, [coupons]);

  useEffect(() => {
    localStorage.setItem('ts_orders', JSON.stringify(orders));
  }, [orders]);

  // Product Operations
  const addProduct = (productData) => {
    const newProduct = {
      id: `p-${Date.now()}`,
      sales: 0,
      ...productData
    };
    setProducts(prev => [newProduct, ...prev]);
    return { success: true, product: newProduct };
  };

  const updateProduct = (productId, updatedData) => {
    setProducts(prev => prev.map(p => p.id === productId ? { ...p, ...updatedData } : p));
    return { success: true };
  };

  const deleteProduct = (productId) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
    return { success: true };
  };

  // Order Operations
  const createOrder = (orderData) => {
    const newOrder = {
      id: `ord-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toISOString(),
      status: 'pending',
      ...orderData
    };

    // Update product stock and sales
    setProducts(prevProducts => {
      return prevProducts.map(prod => {
        const orderItem = orderData.items.find(item => item.id === prod.id);
        if (orderItem) {
          const newStock = Math.max(0, prod.stock - orderItem.quantity);
          const newSales = prod.sales + orderItem.quantity;
          return { ...prod, stock: newStock, sales: newSales };
        }
        return prod;
      });
    });

    setOrders(prev => [newOrder, ...prev]);
    return { success: true, order: newOrder };
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };

  // Coupon Operations
  const addCoupon = (couponData) => {
    const exists = coupons.some(c => c.code.toUpperCase() === couponData.code.toUpperCase());
    if (exists) return { success: false, message: 'Mã giảm giá này đã tồn tại!' };

    const newCoupon = {
      ...couponData,
      code: couponData.code.toUpperCase(),
      active: true
    };
    setCoupons(prev => [...prev, newCoupon]);
    return { success: true, coupon: newCoupon };
  };

  const deleteCoupon = (code) => {
    setCoupons(prev => prev.filter(c => c.code !== code));
  };

  const validateCoupon = (code, orderAmount) => {
    const coupon = coupons.find(c => c.code.toUpperCase() === code.toUpperCase() && c.active);
    if (!coupon) return { valid: false, message: 'Mã giảm giá không hợp lệ hoặc đã hết hạn!' };
    if (orderAmount < coupon.minOrder) {
      return { 
        valid: false, 
        message: `Mã này chỉ áp dụng cho đơn hàng tối thiểu ${coupon.minOrder.toLocaleString('vi-VN')} đ!` 
      };
    }
    return { valid: true, coupon };
  };

  // Reset Filters
  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedBrands([]);
    setPriceRange(100000000);
    setSelectedSpecs({ ram: [], cpuType: [] });
    setSearchQuery('');
  };

  // Filtered Products Getter
  const getFilteredProducts = () => {
    return products.filter(p => {
      // 1. Search Query
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesName = p.name.toLowerCase().includes(query);
        const matchesBrand = p.brand.toLowerCase().includes(query);
        const matchesSpecs = Object.values(p.specs).some(val => 
          val.toString().toLowerCase().includes(query)
        );
        if (!matchesName && !matchesBrand && !matchesSpecs) return false;
      }

      // 2. Category
      if (selectedCategory !== 'all' && p.category !== selectedCategory) {
        return false;
      }

      // 3. Brands
      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) {
        return false;
      }

      // 4. Price Range
      if (p.price > priceRange) {
        return false;
      }

      // 5. Specs - RAM
      if (selectedSpecs.ram.length > 0) {
        const matchesRam = selectedSpecs.ram.some(ramVal => 
          p.specs.ram && p.specs.ram.toLowerCase().includes(ramVal.toLowerCase())
        );
        if (!matchesRam) return false;
      }

      // 6. Specs - CPU Brand (Intel, AMD/Ryzen, M-series/Apple)
      if (selectedSpecs.cpuType.length > 0) {
        const matchesCpu = selectedSpecs.cpuType.some(cpuVal => {
          const cpuText = (p.specs.cpu || '').toLowerCase();
          if (cpuVal === 'Apple') return cpuText.includes('apple') || cpuText.includes('m1') || cpuText.includes('m2') || cpuText.includes('m3');
          if (cpuVal === 'Intel') return cpuText.includes('intel') || cpuText.includes('i3') || cpuText.includes('i5') || cpuText.includes('i7') || cpuText.includes('i9');
          if (cpuVal === 'AMD') return cpuText.includes('amd') || cpuText.includes('ryzen');
          if (cpuVal === 'Snapdragon') return cpuText.includes('snapdragon');
          return false;
        });
        if (!matchesCpu) return false;
      }

      return true;
    });
  };

  return (
    <AppContext.Provider value={{
      products,
      coupons,
      orders,
      searchQuery,
      setSearchQuery,
      selectedCategory,
      setSelectedCategory,
      selectedBrands,
      setSelectedBrands,
      priceRange,
      setPriceRange,
      selectedSpecs,
      setSelectedSpecs,
      resetFilters,
      addProduct,
      updateProduct,
      deleteProduct,
      createOrder,
      updateOrderStatus,
      addCoupon,
      deleteCoupon,
      validateCoupon,
      filteredProducts: getFilteredProducts()
    }}>
      {children}
    </AppContext.Provider>
  );
};
