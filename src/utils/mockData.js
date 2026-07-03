/* mockData.js */
export const INITIAL_PRODUCTS = [
  {
    id: "p1",
    name: "MacBook Pro 16 M3 Max",
    category: "laptop",
    brand: "Apple",
    price: 79990000,
    oldPrice: 84990000,
    stock: 12,
    sales: 45,
    specs: {
      cpu: "Apple M3 Max 16-Core",
      ram: "48GB",
      storage: "1TB SSD",
      display: "16.2 inch Liquid Retina XDR",
      gpu: "40-Core GPU",
      color: "Space Black"
    },
    description: "MacBook Pro 16-inch đỉnh cao công nghệ với chip Apple M3 Max mạnh mẽ nhất, hoàn hảo cho lập trình viên, designer chuyên nghiệp.",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "p2",
    name: "Dell XPS 15 9530 OLED",
    category: "laptop",
    brand: "Dell",
    price: 54990000,
    oldPrice: 59990000,
    stock: 8,
    sales: 28,
    specs: {
      cpu: "Intel Core i9-13900H",
      ram: "32GB",
      storage: "1TB SSD",
      display: "15.6 inch 3.5K OLED Touch",
      gpu: "NVIDIA RTX 4070 8GB",
      color: "Platinum Silver"
    },
    description: "Laptop cao cấp của Dell mang lại sự cân bằng hoàn hảo giữa hiệu năng và thiết kế mỏng nhẹ sang trọng bậc nhất.",
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "p3",
    name: "iPhone 15 Pro Max 512GB",
    category: "phone",
    brand: "Apple",
    price: 34990000,
    oldPrice: 38990000,
    stock: 25,
    sales: 112,
    specs: {
      cpu: "Apple A17 Pro",
      ram: "8GB",
      storage: "512GB",
      display: "6.7 inch Super Retina XDR OLED",
      gpu: "6-Core GPU",
      color: "Natural Titanium"
    },
    description: "Thiết kế vỏ Titan bền bỉ, nút Action thông minh, camera zoom 5x quang học đỉnh cao công nghệ.",
    image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "p4",
    name: "Samsung Galaxy S24 Ultra",
    category: "phone",
    brand: "Samsung",
    price: 29990000,
    oldPrice: 33990000,
    stock: 30,
    sales: 95,
    specs: {
      cpu: "Snapdragon 8 Gen 3 for Galaxy",
      ram: "12GB",
      storage: "256GB",
      display: "6.8 inch Dynamic AMOLED 2X",
      gpu: "Adreno 750",
      color: "Titanium Gray"
    },
    description: "Đột phá công nghệ Galaxy AI dịch thuật trực tiếp, trợ lý ghi chú thông minh và bút S-Pen tiện ích.",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "p5",
    name: "ASUS ROG Strix G16 (2024)",
    category: "laptop",
    brand: "ASUS",
    price: 39990000,
    oldPrice: 42990000,
    stock: 5,
    sales: 32,
    specs: {
      cpu: "Intel Core i7-13650HX",
      ram: "16GB",
      storage: "512GB SSD",
      display: "16 inch WQXGA 240Hz",
      gpu: "NVIDIA RTX 4060 8GB",
      color: "Eclipse Gray"
    },
    description: "Laptop gaming hầm hố hiệu năng cực cao, tản nhiệt thông minh ba quạt ROG Intelligent Cooling.",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "p6",
    name: "PC Gaming Antigravity X1",
    category: "computer",
    brand: "Antigravity",
    price: 45990000,
    oldPrice: 49990000,
    stock: 4,
    sales: 15,
    specs: {
      cpu: "Intel Core i7-14700K",
      ram: "32GB DDR5",
      storage: "1TB Gen4 NVMe",
      display: "Chưa kèm màn hình",
      gpu: "NVIDIA RTX 4070 Ti 12GB",
      color: "Black RGB Edition"
    },
    description: "Máy tính để bàn cấu hình khủng, vỏ case bể cá Panoramic kính cường lực cùng tản nhiệt nước AIO 360mm rực rỡ.",
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "p7",
    name: "iMac 24-inch M3 (2023)",
    category: "computer",
    brand: "Apple",
    price: 36990000,
    oldPrice: 39990000,
    stock: 6,
    sales: 9,
    specs: {
      cpu: "Apple M3 8-Core",
      ram: "8GB",
      storage: "256GB SSD",
      display: "24 inch 4.5K Retina",
      gpu: "10-Core GPU",
      color: "Blue"
    },
    description: "Máy tính tất cả trong một (All-in-One) siêu mỏng, thời thượng với đầy đủ chuột Magic Mouse và bàn phím Magic Keyboard.",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "p8",
    name: "Xiaomi 14 Ultra 5G",
    category: "phone",
    brand: "Xiaomi",
    price: 26990000,
    oldPrice: 29990000,
    stock: 15,
    sales: 40,
    specs: {
      cpu: "Snapdragon 8 Gen 3",
      ram: "16GB",
      storage: "512GB",
      display: "6.73 inch AMOLED 120Hz",
      gpu: "Adreno 750",
      color: "Black Carbon"
    },
    description: "Ống kính quang học Leica Summilux huyền thoại, cảm biến 1 inch siêu khủng, chụp đêm đỉnh cao.",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80"
  }
];

export const INITIAL_COUPONS = [
  { code: "TECHNEW", type: "percent", value: 10, minOrder: 10000000, active: true },
  { code: "PROVIP", type: "fixed", value: 2000000, minOrder: 30000000, active: true },
  { code: "FREESHIP", type: "percent", value: 5, minOrder: 5000000, active: true }
];

export const DEMO_USERS = [
  {
    id: "u1",
    email: "admin@techstore.com",
    name: "Quản trị viên",
    role: "admin",
    phone: "0999999999",
    address: "123 Đường Công Nghệ, Quận 1, TP. HCM",
    password: "admin123"
  },
  {
    id: "u2",
    email: "khachhang@gmail.com",
    name: "Nguyễn Văn A",
    role: "user",
    phone: "0987654321",
    address: "456 Đường Sáng Tạo, Quận Cầu Giấy, Hà Nội",
    password: "user123"
  }
];

export const INITIAL_ORDERS = [
  {
    id: "ord-8832",
    userId: "u2",
    userName: "Nguyễn Văn A",
    items: [
      { id: "p3", name: "iPhone 15 Pro Max 512GB", price: 34990000, quantity: 1, image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=600&q=80" }
    ],
    subtotal: 34990000,
    discount: 2000000,
    total: 32990000,
    couponUsed: "PROVIP",
    date: "2026-06-30T10:30:00.000Z",
    status: "delivered", // pending, processing, delivered, cancelled
    shippingInfo: {
      name: "Nguyễn Văn A",
      phone: "0987654321",
      address: "456 Đường Sáng Tạo, Quận Cầu Giấy, Hà Nội"
    }
  },
  {
    id: "ord-1149",
    userId: "u2",
    userName: "Nguyễn Văn A",
    items: [
      { id: "p4", name: "Samsung Galaxy S24 Ultra", price: 29990000, quantity: 1, image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=600&q=80" }
    ],
    subtotal: 29990000,
    discount: 0,
    total: 29990000,
    couponUsed: null,
    date: "2026-07-02T15:45:00.000Z",
    status: "processing",
    shippingInfo: {
      name: "Nguyễn Văn A",
      phone: "0987654321",
      address: "456 Đường Sáng Tạo, Quận Cầu Giấy, Hà Nội"
    }
  }
];
