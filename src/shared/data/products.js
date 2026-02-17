// Mock product data for demo
export const products = [
  {
    id: "1",
    name: "Laptop Pro",
    price: 1299.99,
    description: "High-performance laptop for professionals",
    specs: ["Intel i7 Processor", "16GB RAM", "512GB SSD", '15.6" Display'],
    category: "electronics",
    inStock: true,
  },
  {
    id: "2",
    name: "Wireless Headphones",
    price: 199.99,
    description: "Premium noise-canceling headphones",
    specs: [
      "Active Noise Cancellation",
      "30-hour battery",
      "Bluetooth 5.0",
      "Premium materials",
    ],
    category: "electronics",
    inStock: true,
  },
  {
    id: "3",
    name: "Smart Watch",
    price: 399.99,
    description: "Advanced fitness and health tracking",
    specs: [
      "Heart rate monitor",
      "GPS tracking",
      "7-day battery",
      "Water resistant",
    ],
    category: "wearables",
    inStock: true,
  },
  {
    id: "4",
    name: "Tablet Ultra",
    price: 799.99,
    description: "Powerful tablet for creativity and productivity",
    specs: [
      '12.9" Retina Display',
      "A15 Bionic chip",
      "256GB storage",
      "Apple Pencil support",
    ],
    category: "electronics",
    inStock: false,
  },
  {
    id: "5",
    name: "Gaming Mouse",
    price: 89.99,
    description: "Precision gaming mouse with RGB lighting",
    specs: [
      "16000 DPI sensor",
      "RGB lighting",
      "Programmable buttons",
      "Ergonomic design",
    ],
    category: "gaming",
    inStock: true,
  },
];

// Helper functions
export const getProductById = (id) => {
  return products.find((product) => product.id === id);
};

export const getProductsByCategory = (category) => {
  return products.filter((product) => product.category === category);
};

export const getAvailableProducts = () => {
  return products.filter((product) => product.inStock);
};

export const searchProducts = (query) => {
  const lowercaseQuery = query.toLowerCase();
  return products.filter(
    (product) =>
      product.name.toLowerCase().includes(lowercaseQuery) ||
      product.description.toLowerCase().includes(lowercaseQuery)
  );
};

export const formatPrice = (price) => {
  return `$${price.toFixed(2)}`;
};
