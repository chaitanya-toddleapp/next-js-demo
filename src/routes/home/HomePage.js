import { Link } from "react-router-dom";
import { products } from "../../shared/data/products";
import { commonStyles } from "../../shared/styles/common";

export default function HomePage() {
  return (
    <div style={commonStyles.container}>
      <h1>Product Catalog - React Router SPA</h1>
      <p>Scalable routing architecture with route-based folders</p>

      <div style={commonStyles.grid}>
        {products.map((product) => (
          <div key={product.id} style={commonStyles.card}>
            <h3>{product.name}</h3>
            <p style={commonStyles.description}>{product.description}</p>
            <p style={commonStyles.price}>${product.price}</p>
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

      {/* Navigation Demo */}
      <div
        style={{
          marginTop: "40px",
          padding: "20px",
          backgroundColor: "#f8f9fa",
          borderRadius: "8px",
        }}
      >
        <h3>Route-Based Navigation:</h3>
        <p>Explore different sections:</p>
        <div style={commonStyles.flexRow}>
          <Link to="/products" style={commonStyles.button.secondary}>
            All Products
          </Link>
          <Link to="/product/1" style={commonStyles.button.secondary}>
            Product 1
          </Link>
          <Link to="/product/999" style={commonStyles.button.secondary}>
            Invalid Product (404)
          </Link>
        </div>
      </div>
    </div>
  );
}
