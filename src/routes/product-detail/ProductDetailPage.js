import { useParams, useNavigate, Link } from "react-router-dom";
import { getProductById, formatPrice } from "../../shared/data/products";
import { commonStyles } from "../../shared/styles/common";

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProductById(id);

  if (!product) {
    return (
      <div style={commonStyles.container}>
        <h1>Product Not Found</h1>
        <p>The product with ID "{id}" does not exist.</p>
        <div style={commonStyles.flexRow}>
          <button
            onClick={() => navigate("/")}
            style={commonStyles.button.primary}
          >
            ← Back to Home
          </button>
          <Link to="/products" style={commonStyles.button.secondary}>
            Browse All Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={commonStyles.container}>
      {/* Breadcrumb Navigation */}
      <div style={{ marginBottom: "30px" }}>
        <Link to="/" style={commonStyles.button.link}>
          Home
        </Link>
        <span style={{ margin: "0 10px", color: "#666" }}>›</span>
        <Link to="/products" style={commonStyles.button.link}>
          Products
        </Link>
        <span style={{ margin: "0 10px", color: "#666" }}>›</span>
        <span style={{ color: "#333" }}>{product.name}</span>
      </div>

      {/* Product Details */}
      <div
        style={{
          ...commonStyles.card,
          padding: "30px",
        }}
      >
        <h1 style={{ marginBottom: "10px" }}>{product.name}</h1>
        <p
          style={{
            fontSize: "24px",
            fontWeight: "bold",
            color: "#007acc",
            marginBottom: "20px",
          }}
        >
          {formatPrice(product.price)}
        </p>

        {!product.inStock && (
          <div
            style={{
              padding: "10px",
              backgroundColor: "#f8d7da",
              color: "#721c24",
              border: "1px solid #f5c6cb",
              borderRadius: "4px",
              marginBottom: "20px",
            }}
          >
            <strong>Out of Stock</strong> - This item is currently unavailable
          </div>
        )}

        <p
          style={{
            fontSize: "16px",
            lineHeight: "1.6",
            marginBottom: "30px",
            color: "#333",
          }}
        >
          {product.description}
        </p>

        {/* Product Specifications */}
        <h3 style={{ marginBottom: "15px" }}>Specifications:</h3>
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            marginBottom: "30px",
          }}
        >
          {product.specs.map((spec, index) => (
            <li
              key={index}
              style={{
                padding: "8px 0",
                borderBottom: "1px solid #eee",
              }}
            >
              ✓ {spec}
            </li>
          ))}
        </ul>

        {/* Action Buttons */}
        <div style={commonStyles.flexRow}>
          <button
            style={{
              ...commonStyles.button.primary,
              opacity: product.inStock ? 1 : 0.5,
              cursor: product.inStock ? "pointer" : "not-allowed",
            }}
            disabled={!product.inStock}
          >
            Add to Cart
          </button>
          <button
            style={{
              ...commonStyles.button.success,
              opacity: product.inStock ? 1 : 0.5,
              cursor: product.inStock ? "pointer" : "not-allowed",
            }}
            disabled={!product.inStock}
          >
            Buy Now
          </button>
          <button
            onClick={() => navigate("/products")}
            style={commonStyles.button.secondary}
          >
            Browse More
          </button>
        </div>
      </div>

      {/* Related Navigation */}
      <div
        style={{
          marginTop: "30px",
          padding: "20px",
          backgroundColor: "#f8f9fa",
          borderRadius: "8px",
        }}
      >
        <h3>Quick Navigation:</h3>
        <div style={commonStyles.flexRow}>
          <Link to="/product/1" style={commonStyles.button.secondary}>
            Product 1
          </Link>
          <Link to="/product/2" style={commonStyles.button.secondary}>
            Product 2
          </Link>
          <Link to="/product/3" style={commonStyles.button.secondary}>
            Product 3
          </Link>
          <Link to="/product/999" style={commonStyles.button.secondary}>
            Test 404
          </Link>
        </div>
      </div>

      {/* Debug Info */}
      <div style={commonStyles.debugBox}>
        <strong>React Router Debug Info:</strong>
        <br />
        Product ID from URL: <code>{id}</code>
        <br />
        Route: <code>/product/:id</code>
        <br />
        Category: <code>{product.category}</code>
        <br />
        In Stock: <code>{product.inStock ? "Yes" : "No"}</code>
        <br />
        This is React Router with route-based architecture! 🎉
      </div>
    </div>
  );
}
