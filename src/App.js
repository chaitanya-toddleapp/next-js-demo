"use client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import HomePage from "./routes/home/HomePage";
import ProductsPage from "./routes/products/ProductsPage";
import ProductDetailPage from "./routes/product-detail/ProductDetailPage";
import NotFoundPage from "./shared/components/NotFoundPage";

function App() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Show loading or placeholder during hydration
  if (!isClient) {
    return (
      <div
        style={{
          padding: "20px",
          maxWidth: "800px",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <h1>Loading...</h1>
        <p>Initializing React Router...</p>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* Home Route */}
        <Route path="/" element={<HomePage />} />

        {/* Products Routes */}
        <Route path="/products" element={<ProductsPage />} />

        {/* Dynamic Product Detail Route */}
        <Route path="/product/:id" element={<ProductDetailPage />} />

        {/* Future nested routes example:
        <Route path="/categories/:category" element={<CategoryPage />} />
        <Route path="/categories/:category/products/:id" element={<ProductDetailPage />} />
        <Route path="/users/:userId/profile" element={<UserProfile />} />
        <Route path="/users/:userId/orders/:orderId" element={<OrderDetail />} />
        */}

        {/* Catch-all route for 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
