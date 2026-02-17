// Common styles used across components
export const commonStyles = {
  container: {
    padding: "20px",
    maxWidth: "800px",
    margin: "0 auto",
  },

  card: {
    border: "1px solid #ddd",
    padding: "20px",
    borderRadius: "8px",
    backgroundColor: "#f9f9f9",
  },

  button: {
    primary: {
      padding: "10px 20px",
      backgroundColor: "#007acc",
      color: "white",
      border: "none",
      borderRadius: "4px",
      cursor: "pointer",
      fontSize: "16px",
      textDecoration: "none",
      display: "inline-block",
    },

    secondary: {
      padding: "10px 20px",
      backgroundColor: "#6c757d",
      color: "white",
      border: "none",
      borderRadius: "4px",
      cursor: "pointer",
      fontSize: "16px",
    },

    success: {
      padding: "12px 24px",
      backgroundColor: "#28a745",
      color: "white",
      border: "none",
      borderRadius: "4px",
      cursor: "pointer",
      fontSize: "16px",
    },

    link: {
      background: "none",
      border: "none",
      color: "#007acc",
      textDecoration: "underline",
      cursor: "pointer",
      padding: 0,
      fontSize: "16px",
    },
  },

  grid: {
    display: "grid",
    gap: "20px",
    marginTop: "30px",
  },

  flexRow: {
    display: "flex",
    gap: "15px",
    flexWrap: "wrap",
  },

  price: {
    fontSize: "18px",
    fontWeight: "bold",
    color: "#007acc",
  },

  description: {
    color: "#666",
    lineHeight: "1.6",
  },

  debugBox: {
    marginTop: "30px",
    padding: "15px",
    backgroundColor: "#e9ecef",
    borderRadius: "4px",
    fontSize: "14px",
  },
};
