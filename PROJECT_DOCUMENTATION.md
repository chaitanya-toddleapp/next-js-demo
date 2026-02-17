# Next.js + React Router Demo Application

## 📋 Project Overview

This is a **hybrid Next.js application** that integrates **React Router** for client-side routing, demonstrating how to implement Single Page Application (SPA) routing patterns within a Next.js framework.

### What Makes This Unique?

- **Next.js** typically uses its own file-based routing system
- This project demonstrates **React Router integration** with Next.js
- Shows how to build an SPA within Next.js infrastructure
- Implements route-based folder structure for better scalability

---

## 🏗️ Architecture & Design Decisions

### 1. **Why React Router in Next.js?**

While Next.js has built-in routing via the `app/` directory, this project demonstrates:

- Full client-side routing control with React Router
- Traditional SPA behavior within Next.js
- Dynamic route handling with URL parameters
- Programmatic navigation capabilities
- Learning how to combine different routing paradigms

### 2. **Hydration Strategy**

The app implements a **client-side hydration check** to prevent SSR/client mismatch:

```javascript
const [isClient, setIsClient] = useState(false);

useEffect(() => {
  setIsClient(true);
}, []);
```

**Why?** React Router's `BrowserRouter` is client-only, so we:

- Show a loading state during SSR
- Initialize React Router only after the component mounts on the client
- Prevent hydration errors between server and client

---

## 📁 Project Structure

```
my-app/
├── src/
│   ├── App.js                          # Main routing configuration
│   ├── app/                            # Next.js app directory
│   │   ├── layout.js                   # Root layout (Next.js)
│   │   ├── page.js                     # Entry point that renders App.js
│   │   └── globals.css                 # Global styles
│   ├── routes/                         # Route-based organization
│   │   ├── home/
│   │   │   └── HomePage.js             # Home/landing page
│   │   ├── products/
│   │   │   └── ProductsPage.js         # Product listing page
│   │   └── product-detail/
│   │       └── ProductDetailPage.js    # Individual product details
│   └── shared/                         # Shared resources
│       ├── components/
│       │   └── NotFoundPage.js         # 404 error page
│       ├── data/
│       │   └── products.js             # Mock product data & utilities
│       └── styles/
│           └── common.js               # Reusable style objects
├── package.json
├── next.config.mjs
└── jsconfig.json
```

### Folder Organization Philosophy

- **`routes/`** - Feature-based routing structure (scalable for large apps)
- **`shared/`** - Reusable components, data, hooks, and styles
- **Route-based folders** - Each route has its own directory for better organization

---

## 🛣️ Routing Implementation

### Routes Configured

| Route           | Component           | Description                        |
| --------------- | ------------------- | ---------------------------------- |
| `/`             | `HomePage`          | Landing page with product showcase |
| `/products`     | `ProductsPage`      | Complete product catalog           |
| `/product/:id`  | `ProductDetailPage` | Dynamic product details by ID      |
| `*` (catch-all) | `NotFoundPage`      | 404 handler for invalid routes     |

### Key Routing Features

1. **Dynamic Routes**: `/product/:id` uses `useParams()` to extract the product ID
2. **Programmatic Navigation**: `useNavigate()` for button-based navigation
3. **Declarative Links**: `<Link>` components for SEO-friendly navigation
4. **Catch-All Route**: `path="*"` handles all unmatched URLs

---

## 🎨 Pages & Features

### 1. **HomePage** (`/`)

**Purpose**: Landing page showcasing featured products

**Features**:

- Displays all products in a grid layout
- Direct navigation to individual product pages
- Demo navigation buttons (all products, specific product, 404 test)

**Key Implementation**:

```javascript
import { Link } from "react-router-dom";
import { products } from "../../shared/data/products";

// Cards with "View Details" links using React Router
<Link to={`/product/${product.id}`} style={commonStyles.button.primary}>
  View Details →
</Link>;
```

---

### 2. **ProductsPage** (`/products`)

**Purpose**: Complete product catalog with all items

**Features**:

- Grid layout of all products
- Stock availability indicators
- Back navigation to home
- Category filter demo (UI only - ready for implementation)

**Key Implementation**:

```javascript
{
  !product.inStock && (
    <p style={{ color: "red", fontWeight: "bold" }}>Out of Stock</p>
  );
}
```

**Future Enhancement**: Query parameter filtering with `useSearchParams()`

---

### 3. **ProductDetailPage** (`/product/:id`)

**Purpose**: Detailed view of individual products

**Features**:

- Dynamic routing with URL parameters
- Product not found handling
- Breadcrumb navigation (Home › Products › Product Name)
- Programmatic navigation buttons
- Rich product details (specs, pricing, stock status)
- Related products section

**Key Implementation**:

```javascript
const { id } = useParams(); // Extract ID from URL
const product = getProductById(id); // Fetch product data

if (!product) {
  return <ProductNotFoundUI />; // Handle invalid IDs
}
```

**Navigation Patterns**:

- Declarative: `<Link to="/products">` for SEO
- Programmatic: `navigate("/")` for buttons

---

### 4. **NotFoundPage** (404 Handler)

**Purpose**: Gracefully handle invalid routes

**Features**:

- User-friendly error message
- Navigation options back to valid pages
- Debug information for developers

**Key Implementation**:

```javascript
<Route path="*" element={<NotFoundPage />} />
```

The `*` wildcard matches any unmatched route.

---

## 📦 Data Layer

### Products Data (`shared/data/products.js`)

**Mock Data Structure**:

```javascript
{
  id: "1",
  name: "Laptop Pro",
  price: 1299.99,
  description: "High-performance laptop for professionals",
  specs: ["Intel i7 Processor", "16GB RAM", ...],
  category: "electronics",
  inStock: true
}
```

**Utility Functions**:

- `getProductById(id)` - Fetch single product
- `getProductsByCategory(category)` - Filter by category
- `getAvailableProducts()` - Only in-stock items
- `searchProducts(query)` - Search by name/description
- `formatPrice(price)` - Consistent price formatting

**Why This Approach?**

- Simulates a real API
- Easy to replace with actual backend calls
- Type-safe helper functions
- Centralized data management

---

## 🎨 Styling Strategy

### Common Styles (`shared/styles/common.js`)

**JavaScript-in-CSS Approach**:

```javascript
export const commonStyles = {
  container: { padding: "20px", maxWidth: "800px", margin: "0 auto" },
  card: { border: "1px solid #ddd", borderRadius: "8px" },
  button: {
    primary: { backgroundColor: "#007acc", color: "white" },
    secondary: { backgroundColor: "#6c757d", color: "white" },
    success: { backgroundColor: "#28a745", color: "white" },
  },
};
```

**Benefits**:

- Inline styles for component portability
- Consistent design system
- Easy theming and reusability
- No CSS class naming conflicts
- Works seamlessly with React's dynamic rendering

**Style Categories**:

- Layout (container, grid, flexRow)
- Components (card, button variants)
- Typography (price, description)
- Utility (debugBox)

---

## 🔑 Key Technical Concepts Demonstrated

### 1. **React Router Hooks**

| Hook            | Purpose                           | Used In                     |
| --------------- | --------------------------------- | --------------------------- |
| `useParams()`   | Extract URL parameters like `:id` | ProductDetailPage           |
| `useNavigate()` | Programmatic navigation           | ProductDetailPage (buttons) |
| `<Link>`        | Declarative navigation            | All pages                   |

### 2. **Client-Side Only Rendering**

```javascript
"use client"; // Next.js directive for client components
```

**Why?** BrowserRouter needs the browser's History API (not available during SSR)

### 3. **Error Boundaries**

- Product not found handling in ProductDetailPage
- Catch-all 404 route for invalid URLs
- Graceful degradation with fallback UI

### 4. **Component Composition**

- Reusable button styles from common.js
- Shared layout patterns across pages
- Consistent navigation components

---

## 🚀 How It Works: Request Flow

### User navigates to `/product/3`

1. **App.js** matches route pattern `/product/:id`
2. **ProductDetailPage** component renders
3. `useParams()` extracts `id = "3"` from URL
4. `getProductById("3")` fetches product data
5. Component renders product details
6. User clicks "Back to Home" button
7. `navigate("/")` programmatically routes to home
8. React Router updates URL without page reload

---

## 🛠️ Technologies Used

| Technology        | Version | Purpose               |
| ----------------- | ------- | --------------------- |
| **Next.js**       | 16.0.1  | Application framework |
| **React**         | 19.2.0  | UI library            |
| **React Router**  | 7.9.5   | Client-side routing   |
| **JavaScript**    | ES6+    | Programming language  |
| **Inline Styles** | -       | Component styling     |

---

## 📚 What You've Learned

### Routing Concepts

✅ Dynamic route parameters (`:id`)  
✅ Nested route structure  
✅ Programmatic vs. declarative navigation  
✅ Catch-all routes for 404 handling  
✅ Query parameters (demo setup)

### React Patterns

✅ Custom hooks (`useParams`, `useNavigate`)  
✅ Component composition and reusability  
✅ Conditional rendering  
✅ Client-side data fetching simulation  
✅ Hydration management

### Architecture

✅ Route-based folder organization  
✅ Shared resources structure  
✅ Separation of concerns (data, styles, components)  
✅ Scalable project structure

---

## 🔮 Future Enhancements (Commented in Code)

The code includes examples of future routes:

```javascript
// Future nested routes example:
<Route path="/categories/:category" element={<CategoryPage />} />
<Route path="/categories/:category/products/:id" element={<ProductDetailPage />} />
<Route path="/users/:userId/profile" element={<UserProfile />} />
<Route path="/users/:userId/orders/:orderId" element={<OrderDetail />} />
```

### Potential Features to Implement

- [ ] Query parameter filtering on ProductsPage
- [ ] Category-based routing
- [ ] User profile and authentication routes
- [ ] Shopping cart functionality
- [ ] Search functionality
- [ ] Pagination for products
- [ ] Connect to real backend API
- [ ] Add loading states and error boundaries
- [ ] Implement transitions between routes

---

## 🎯 Key Takeaways

1. **Hybrid Approach**: Successfully combined Next.js with React Router for SPA behavior
2. **Scalable Structure**: Route-based folders make the app easy to extend
3. **Best Practices**: Proper hydration handling, error boundaries, and navigation patterns
4. **Reusability**: Shared styles and data utilities promote DRY principles
5. **Real-World Patterns**: Demonstrates practical e-commerce app structure

---

## 🚦 Running the Application

```bash
# Install dependencies
npm install

# Development mode
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Visit `http://localhost:3000` to explore the application!

---

## 📖 Learning Resources

- [React Router Documentation](https://reactrouter.com/)
- [Next.js Documentation](https://nextjs.org/docs)
- [React Hooks Reference](https://react.dev/reference/react)

---

**Built with ❤️ as a learning project to demonstrate modern React routing patterns in Next.js**
