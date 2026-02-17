import { Link } from "react-router-dom";
import { products } from "../../shared/data/products";
import { commonStyles } from "../../shared/styles/common";

export default function ProductsPage() {
  return (
    <div style={commonStyles.container}>
      <div style={{ marginBottom: "30px" }}>
        <Link to="/" style={commonStyles.button.link}>
          ← Back to Home
        </Link>
      </div>

      <h1>All Products</h1>
      <p>Browse our complete product catalog</p>

      <div style={commonStyles.grid}>
        {products.map((product) => (
          <div key={product.id} style={commonStyles.card}>
            <h3>{product.name}</h3>
            <p style={commonStyles.description}>{product.description}</p>
            <p style={commonStyles.price}>${product.price}</p>
            {!product.inStock && (
              <p style={{ color: "red", fontWeight: "bold" }}>Out of Stock</p>
            )}
            <div style={{ marginTop: "10px" }}>
              <Link
                to={`/product/${product.id}`}
                style={commonStyles.button.primary}
              >
                View Details →
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Category Filter Demo */}
      <div
        style={{
          marginTop: "40px",
          padding: "20px",
          backgroundColor: "#f8f9fa",
          borderRadius: "8px",
        }}
      >
        <h3>Filter by Category:</h3>
        <div style={commonStyles.flexRow}>
          <Link to="/products" style={commonStyles.button.secondary}>
            All
          </Link>
          <Link
            to="/products?category=electronics"
            style={commonStyles.button.secondary}
          >
            Electronics
          </Link>
          <Link
            to="/products?category=gaming"
            style={commonStyles.button.secondary}
          >
            Gaming
          </Link>
          <Link
            to="/products?category=wearables"
            style={commonStyles.button.secondary}
          >
            Wearables
          </Link>
        </div>
        <p style={{ marginTop: "10px", fontSize: "14px", color: "#666" }}>
          Note: Query parameter filtering can be implemented with React Router
          hooks
        </p>
      </div>
    </div>
  );
}
