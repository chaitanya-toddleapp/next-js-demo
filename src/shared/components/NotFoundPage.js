import { Link } from "react-router-dom";
import { commonStyles } from "../../shared/styles/common";

export default function NotFoundPage() {
  return (
    <div style={commonStyles.container}>
      <div style={{ textAlign: "center", padding: "40px 0" }}>
        <h1 style={{ fontSize: "48px", marginBottom: "20px", color: "#666" }}>
          404
        </h1>
        <h2 style={{ marginBottom: "20px" }}>Page Not Found</h2>
        <p
          style={{
            fontSize: "18px",
            marginBottom: "30px",
            color: "#666",
          }}
        >
          The page you're looking for doesn't exist or has been moved.
        </p>

        <div style={commonStyles.flexRow}>
          <Link to="/" style={commonStyles.button.primary}>
            ← Back to Home
          </Link>
          <Link to="/products" style={commonStyles.button.secondary}>
            Browse Products
          </Link>
        </div>
      </div>

      <div style={commonStyles.debugBox}>
        <strong>React Router 404 Handler:</strong>
        <br />
        This component is rendered when no other routes match.
        <br />
        Route pattern: <code>path="*"</code>
        <br />
        Handles all unmatched URLs gracefully! 🛡️
      </div>
    </div>
  );
}
