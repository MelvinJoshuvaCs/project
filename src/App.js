import React, { useState, createContext, useContext, useMemo } from 'react';
const initialProducts = [
  {
    id: 1,
    name: "Classic Mechanical Keyboard",
    price: 129.99,
    description: "Experience the satisfying click of true mechanical keys. Features adjustable RGB lighting and a durable aluminum frame.",
    // Updated Image URL for Keyboard
    imageUrl: "image/keyboard.png",
    rating: 4.8,
    stock: 15,
    details: ["Blue Switches", "Full N-Key Rollover", "USB-C Detachable Cable"]
  },
  {
    id: 2,
    name: "Ultra-Thin Wireless Mouse",
    price: 35.50,
    description: "Ergonomic design with silent clicks, perfect for office and travel. Connects instantly via Bluetooth.",
    // Updated Image URL for Mouse
    imageUrl: "image/Mouse.png",
    rating: 4.5,
    stock: 50,
    details: ["2.4G Wireless/Bluetooth", "1600 DPI", "Rechargeable Battery"]
  },
  {
    id: 3,
    name: "4K High-Refresh Monitor",
    price: 499.00,
    description: "A stunning 32-inch monitor with vibrant colors and an incredibly fast 144Hz refresh rate for gaming and design.",
    // Updated Image URL for Monitor
    imageUrl: "image/Monitor.png",
    rating: 4.9,
    stock: 8,
    details: ["32-inch", "4K UHD Resolution", "144Hz Refresh Rate", "HDR10 Support"]
  },
  {
    id: 4,
    name: "Noise-Cancelling Headphones",
    price: 199.99,
    description: "Immersive audio with industry-leading noise cancellation technology. 30 hours of battery life.",
    // Updated Image URL for Headphones
    imageUrl: "image/Headset.png",
    rating: 4.7,
    stock: 22,
    details: ["Active Noise Cancellation", "30-Hour Battery", "Premium Leather Earpads"]
  },
];

// --- Context Setup ---
const CartContext = createContext();

const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [products] = useState(initialProducts);

  const findProduct = (id) => products.find(p => p.id === id);

  const addToCart = (productId, quantity = 1) => {
    const product = findProduct(productId);
    if (!product || product.stock < quantity) {
      console.error("Product not found or insufficient stock.");
      return;
    }

    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === productId);

      if (existingItem) {
        return prevItems.map(item =>
          item.id === productId
            ? { ...item, quantity: Math.min(product.stock, item.quantity + quantity) }
            : item
        );
      } else {
        return [...prevItems, { id: productId, quantity: quantity, product }];
      }
    });
  };

  const removeFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    const product = findProduct(productId);
    if (!product) return;

    setCartItems(prevItems => {
      const item = prevItems.find(i => i.id === productId);
      if (!item) return prevItems;

      const clampedQuantity = Math.max(1, Math.min(product.stock, newQuantity));

      if (clampedQuantity === 0) {
        return prevItems.filter(i => i.id !== productId);
      }

      return prevItems.map(i =>
        i.id === productId
          ? { ...i, quantity: clampedQuantity }
          : i
      );
    });
  };

  const calculateTotals = useMemo(() => {
    const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
    const taxRate = 0.10;
    const shipping = subtotal > 150 ? 0 : 12.00;
    const tax = subtotal * taxRate;
    const total = subtotal + tax + shipping;

    return {
      subtotal: subtotal.toFixed(2),
      tax: tax.toFixed(2),
      shipping: shipping.toFixed(2),
      total: total.toFixed(2),
      itemCount: cartItems.length,
    };
  }, [cartItems]);

  const value = {
    products,
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    calculateTotals,
    clearCart: () => setCartItems([]),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

const useCart = () => useContext(CartContext);

// --- CSS Styles (Embedded for Single File) ---
const globalStyles = `
  :root {
    --primary: #3498db;
    --primary-dark: #2980b9;
    --secondary: #2c3e50;
    --background: #ecf0f1;
    --card-bg: #ffffff;
    --text-dark: #34495e;
    --text-light: #7f8c8d;
    --success: #27ae60;
    --error: #e74c3c;
    --shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    --radius: 8px;
  }
  
  body {
    margin: 0;
    padding: 0;
    font-family: 'Arial', sans-serif;
    background-color: var(--background);
    color: var(--text-dark);
  }

  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px;
  }

  /* --- Header & Navigation --- */
  .header {
    background-color: var(--card-bg);
    box-shadow: var(--shadow);
    position: sticky;
    top: 0;
    z-index: 10;
  }
  
  .header-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    max-width: 1200px;
    margin: 0 auto;
    height: 60px;
    padding: 0 20px;
  }

  .logo {
    font-size: 1.8em;
    font-weight: 700;
    color: var(--primary);
    cursor: pointer;
    text-decoration: none;
    transition: color 0.2s;
  }

  .cart-button {
    background: none;
    border: none;
    font-size: 1.5em;
    color: var(--secondary);
    cursor: pointer;
    position: relative;
    padding: 10px;
    border-radius: 50%;
    transition: background-color 0.2s;
  }

  .cart-button:hover {
    background-color: rgba(52, 152, 219, 0.1);
  }

  .cart-count {
    position: absolute;
    top: 0;
    right: 0;
    background-color: var(--error);
    color: white;
    font-size: 0.75em;
    padding: 2px 6px;
    border-radius: 50%;
    font-weight: 700;
    transform: translate(30%, -30%);
  }

  /* --- General Button Styles --- */
  .btn {
    padding: 10px 20px;
    border: none;
    border-radius: var(--radius);
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.2s, transform 0.1s, box-shadow 0.2s;
  }
  
  .btn-primary {
    background-color: var(--primary);
    color: white;
  }
  
  .btn-primary:hover {
    background-color: var(--primary-dark);
    transform: translateY(-1px);
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  }

  .btn-primary:disabled {
    background-color: var(--text-light);
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }

  .btn-secondary {
    background-color: var(--card-bg);
    color: var(--primary);
    border: 2px solid var(--primary);
  }

  .btn-secondary:hover {
    background-color: rgba(52, 152, 219, 0.1);
  }

  /* --- Product Grid --- */
  .product-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 25px;
    padding: 20px 0;
  }

  .product-card {
    background-color: var(--card-bg);
    border-radius: var(--radius);
    box-shadow: var(--shadow);
    overflow: hidden;
    display: flex;
    flex-direction: column;
    transition: transform 0.2s;
  }

  .product-card:hover {
    transform: translateY(-5px);
  }

  .product-image-container {
    height: 200px;
    overflow: hidden;
    cursor: pointer;
  }
  
  .product-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s;
  }

  .product-image-container:hover .product-image {
    transform: scale(1.05);
  }

  .product-info {
    padding: 15px;
    flex-grow: 1;
    display: flex;
    flex-direction: column;
  }

  .product-info h3 {
    font-size: 1.2em;
    font-weight: 600;
    margin: 0 0 5px 0;
    cursor: pointer;
    color: var(--secondary);
  }

  .product-info p {
    font-size: 0.9em;
    color: var(--text-light);
    margin-bottom: 10px;
    flex-grow: 1;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
  }

  .product-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 10px;
  }

  .price {
    font-size: 1.4em;
    font-weight: 700;
    color: var(--primary);
  }

  .stock-status {
    font-size: 0.8em;
    padding: 4px 8px;
    border-radius: 4px;
    font-weight: 500;
  }
  
  .stock-status.in-stock {
    background-color: #d4edda;
    color: #155724;
  }
  
  .stock-status.low-stock {
    background-color: #fce8e6;
    color: var(--error);
  }

  /* --- Product Detail --- */
  .detail-card {
    background-color: var(--card-bg);
    border-radius: var(--radius);
    box-shadow: var(--shadow);
    padding: 30px;
    margin: 30px 0;
  }

  .detail-layout {
    display: flex;
    gap: 40px;
  }

  .detail-image-container {
    width: 50%;
  }

  .detail-image {
    width: 100%;
    height: auto;
    border-radius: var(--radius);
  }

  .detail-info {
    width: 50%;
  }

  .detail-info h2 {
    font-size: 2.5em;
    margin-top: 0;
    color: var(--secondary);
  }

  .detail-price {
    font-size: 2em;
    font-weight: 700;
    color: var(--primary);
    margin: 15px 0 25px 0;
  }

  .detail-features li {
    list-style: none;
    padding: 5px 0;
    color: var(--text-dark);
    display: flex;
    align-items: center;
  }

  .detail-features li::before {
    content: "✓";
    color: var(--success);
    margin-right: 10px;
    font-weight: 700;
  }

  .quantity-control {
    display: flex;
    align-items: center;
    border: 1px solid #ccc;
    border-radius: var(--radius);
    overflow: hidden;
    width: fit-content;
  }

  .quantity-control button {
    background-color: var(--background);
    color: var(--text-dark);
    border: none;
    padding: 10px 15px;
    cursor: pointer;
    font-size: 1.1em;
  }

  .quantity-control input {
    width: 40px;
    text-align: center;
    border: none;
    outline: none;
    font-size: 1em;
    padding: 10px 0;
  }

  .detail-actions {
    display: flex;
    gap: 15px;
    margin-top: 25px;
    align-items: center;
  }

  /* --- Cart Styles --- */
  .cart-layout {
    display: flex;
    gap: 30px;
    margin: 30px 0;
  }

  .cart-items {
    flex: 2;
    background-color: var(--card-bg);
    padding: 20px;
    border-radius: var(--radius);
    box-shadow: var(--shadow);
  }

  .cart-summary {
    flex: 1;
    background-color: var(--secondary);
    color: white;
    padding: 20px;
    border-radius: var(--radius);
    box-shadow: var(--shadow);
    height: fit-content;
  }

  .cart-item {
    display: flex;
    align-items: center;
    padding: 15px 0;
    border-bottom: 1px solid #eee;
  }

  .cart-item-img {
    width: 80px;
    height: 80px;
    object-fit: cover;
    border-radius: 4px;
    margin-right: 15px;
  }

  .cart-item-details {
    flex-grow: 1;
  }

  .cart-item-details h4 {
    margin: 0 0 5px 0;
    font-size: 1.1em;
  }

  .cart-item-actions {
    display: flex;
    align-items: center;
    gap: 20px;
  }
  
  .cart-item-total {
    font-weight: 700;
    color: var(--primary-dark);
    margin-left: 20px;
    min-width: 80px;
    text-align: right;
  }

  .remove-btn {
    background: none;
    border: none;
    color: var(--error);
    cursor: pointer;
    font-size: 0.9em;
    margin-left: 10px;
  }

  .summary-line {
    display: flex;
    justify-content: space-between;
    padding: 5px 0;
  }

  .summary-total {
    font-size: 1.4em;
    font-weight: 700;
    padding-top: 10px;
    border-top: 1px solid rgba(255, 255, 255, 0.2);
    margin-top: 10px;
  }

  .checkout-btn {
    background-color: var(--success);
    width: 100%;
    margin-top: 20px;
  }
  
  .empty-cart {
    text-align: center;
    padding: 50px 20px;
    background-color: var(--card-bg);
    border-radius: var(--radius);
    box-shadow: var(--shadow);
  }

  /* --- Checkout/Confirmation --- */
  .checkout-layout {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 30px;
    margin: 30px 0;
  }

  .form-card, .confirmation-card {
    background-color: var(--card-bg);
    padding: 30px;
    border-radius: var(--radius);
    box-shadow: var(--shadow);
  }

  .confirmation-card {
    text-align: center;
    margin: 50px auto;
    max-width: 500px;
  }

  .confirmation-card .icon {
    font-size: 3em;
    color: var(--success);
    margin-bottom: 15px;
  }

  /* --- Responsiveness --- */
  @media (max-width: 900px) {
    .detail-layout, .cart-layout, .checkout-layout {
      flex-direction: column;
      display: flex;
    }

    .detail-image-container, .detail-info {
      width: 100%;
    }
    
    .cart-summary {
        margin-top: 20px;
    }
  }

  @media (max-width: 600px) {
    .header-content {
      height: 70px;
      padding: 0 10px;
    }
    .logo {
      font-size: 1.4em;
    }
    .container {
        padding: 10px;
    }
    .product-grid {
      grid-template-columns: 1fr;
    }
    .product-card {
      max-width: 400px;
      margin: 0 auto;
    }
    .cart-item {
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 10px;
    }
    .cart-item-details, .cart-item-actions {
      flex: 1 1 100%;
    }
    .cart-item-total {
      margin-top: 10px;
      text-align: left;
    }
  }
`;

// --- Components ---

// 1. Header Component
const Header = ({ navigate, cartCount }) => (
  <header className="header">
    <div className="header-content">
      <h1 className="logo" onClick={() => navigate('products')}>
        ⚙️ Joshuva Tech Store
      </h1>
      <button
        className="cart-button"
        onClick={() => navigate('cart')}
        aria-label="View shopping cart"
      >
        🛒Cart
        {cartCount > 0 && (
          <span className="cart-count">
            {cartCount}
          </span>
        )}
      </button>
    </div>
  </header>
);

// 2. Product Card Component
const ProductCard = ({ product, navigate }) => {
  const { addToCart } = useCart();
  const { id, name, price, description, imageUrl, rating, stock } = product;
  const stockClass = stock > 5 ? 'in-stock' : 'low-stock';
  const stockText = stock > 0 ? `${stock} in stock` : 'Out of stock';

  return (
    <div className="product-card">
      <div
        className="product-image-container"
        onClick={() => navigate('detail', id)}
      >
        <img
          src={imageUrl}
          alt={name}
          className="product-image"
          onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/600x400/ccc/333?text=Image" }}
        />
      </div>
      <div className="product-info">
        <h3 onClick={() => navigate('detail', id)}>
          {name}
        </h3>
        <p>{description}</p>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
          <span style={{ color: '#f39c12', fontSize: '1.1em', marginRight: '5px' }}>{'★'.repeat(Math.floor(rating))}</span>
          <span style={{ fontSize: '0.8em', color: 'var(--text-light)' }}>({rating})</span>
          <span className={`stock-status ${stockClass}`} style={{ marginLeft: 'auto' }}>
            {stockText}
          </span>
        </div>
        <div className="product-footer">
          <span className="price">${price.toFixed(2)}</span>
          <button
            className="btn btn-primary"
            onClick={() => addToCart(id)}
            disabled={stock <= 0}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

// 3. Product List Component
const ProductList = ({ products, navigate }) => (
  <div className="container">
    <h2 style={{ fontSize: '2em', fontWeight: '800', borderBottom: '2px solid var(--primary)', paddingBottom: '10px', marginBottom: '20px', color: 'var(--secondary)' }}>
      Featured Products
    </h2>
    <div className="product-grid">
      {products.map(product => (
        <ProductCard key={product.id} product={product} navigate={navigate} />
      ))}
    </div>
  </div>
);

// 4. Product Detail Component
const ProductDetail = ({ productId, navigate }) => {
  const { products, addToCart } = useCart();
  const product = products.find(p => p.id === productId);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '50px' }}>
        Product not found. <button className="btn btn-secondary" onClick={() => navigate('products')}>Go back home</button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product.id, quantity);
    navigate('cart');
  };

  return (
    <div className="container">
      <button
        className="btn btn-secondary"
        style={{ margin: '20px 0 0 0', padding: '8px 15px' }}
        onClick={() => navigate('products')}
      >
        ⬅️ Back to Products
      </button>

      <div className="detail-card">
        <div className="detail-layout">
          {/* Image Column */}
          <div className="detail-image-container">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="detail-image"
              onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/600x600/ccc/333?text=Product+Image" }}
            />
          </div>

          {/* Details Column */}
          <div className="detail-info">
            <h2>{product.name}</h2>
            <div style={{ marginBottom: '10px', color: 'var(--text-light)' }}>
                <span style={{ color: '#f39c12', fontSize: '1.2em' }}>{'★'.repeat(Math.floor(product.rating))}</span> ({product.rating})
            </div>
            <p className="detail-price">${product.price.toFixed(2)}</p>

            <p style={{ lineHeight: '1.6', color: 'var(--text-dark)' }}>{product.description}</p>

            <div style={{ margin: '20px 0' }}>
              <h3 style={{ fontSize: '1.2em', borderBottom: '1px solid #eee', paddingBottom: '5px' }}>Key Features</h3>
              <ul className="detail-features" style={{ paddingLeft: '0' }}>
                {product.details.map((detail, index) => (
                  <li key={index}>
                      {detail}
                  </li>
                ))}
              </ul>
            </div>

            <div className="detail-actions">
              <div className="quantity-control">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
                <input
                  type="number"
                  min="1"
                  max={product.stock}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Math.min(product.stock, parseInt(e.target.value) || 1)))}
                />
                <button onClick={() => setQuantity(q => Math.min(product.stock, q + 1))} disabled={quantity >= product.stock}>+</button>
              </div>
              <button
                className="btn btn-primary"
                style={{ flexGrow: 1, padding: '12px 20px' }}
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
              >
                🛒 Add {quantity} to Cart
              </button>
            </div>
            {product.stock === 0 && (
              <p style={{ color: 'var(--error)', marginTop: '10px', fontWeight: '600' }}>This item is currently sold out.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// 5. Cart Component
const Cart = ({ navigate }) => {
  const { cartItems, removeFromCart, updateQuantity, calculateTotals, clearCart } = useCart();

  const CartItem = ({ item }) => {
    const { id, quantity, product } = item;
    const itemTotal = (product.price * quantity).toFixed(2);

    return (
      <li className="cart-item">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="cart-item-img"
          onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/80x80/ccc/333?text=Product" }}
        />
        <div className="cart-item-details">
          <h4>{product.name}</h4>
          <p style={{ color: 'var(--text-light)', fontSize: '0.9em' }}>${product.price.toFixed(2)} each</p>
        </div>

        <div className="cart-item-actions">
          <div className="quantity-control" style={{ border: '1px solid #ddd' }}>
            <button onClick={() => updateQuantity(id, quantity - 1)} style={{ padding: '5px 8px' }}>-</button>
            <span style={{ padding: '5px 8px', borderLeft: '1px solid #ddd', borderRight: '1px solid #ddd' }}>{quantity}</span>
            <button onClick={() => updateQuantity(id, quantity + 1)} disabled={quantity >= product.stock} style={{ padding: '5px 8px' }}>+</button>
          </div>
          <span className="cart-item-total">${itemTotal}</span>
          <button className="remove-btn" onClick={() => removeFromCart(id)}>
            <span style={{ fontSize: '1.2em' }}>&times;</span> Remove
          </button>
        </div>
      </li>
    );
  };

  const TotalsSummary = () => (
    <div className="cart-summary">
      <h3 style={{ fontSize: '1.5em', fontWeight: '700', borderBottom: '1px solid rgba(255, 255, 255, 0.3)', paddingBottom: '10px', marginBottom: '15px' }}>
        Order Summary
      </h3>
      <div style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
        <div className="summary-line">
          <span>Subtotal ({calculateTotals.itemCount} items)</span>
          <span>${calculateTotals.subtotal}</span>
        </div>
        <div className="summary-line">
          <span>Tax (10%)</span>
          <span>${calculateTotals.tax}</span>
        </div>
        <div className="summary-line">
          <span>Shipping</span>
          <span>{calculateTotals.shipping === '0.00' ? <span style={{ color: 'var(--success)', fontWeight: '600' }}>FREE</span> : `$${calculateTotals.shipping}`}</span>
        </div>
        <div className="summary-line summary-total">
          <span>Order Total</span>
          <span>${calculateTotals.total}</span>
        </div>
      </div>
      <button
        className="btn checkout-btn"
        onClick={() => navigate('checkout')}
      >
        Proceed to Checkout
      </button>
    </div>
  );

  return (
    <div className="container">
      <h2 style={{ fontSize: '2.5em', fontWeight: '800', margin: '20px 0 30px 0', color: 'var(--secondary)' }}>
        Your Shopping Cart
      </h2>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <p style={{ fontSize: '2em', color: 'var(--text-light)', marginBottom: '15px' }}>📦</p>
          <p style={{ fontSize: '1.2em', fontWeight: '600', marginBottom: '20px' }}>Your cart is empty.</p>
          <button
            className="btn btn-primary"
            onClick={() => navigate('products')}
          >
            ⬅️ Start Shopping
          </button>
        </div>
      ) : (
        <div className="cart-layout">
          {/* Cart Items Column */}
          <div className="cart-items">
            <ul style={{ padding: 0, listStyle: 'none' }}>
              {cartItems.map(item => <CartItem key={item.id} item={item} />)}
            </ul>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '20px', paddingTop: '10px', borderTop: '1px solid #eee' }}>
              <button
                className="remove-btn"
                onClick={clearCart}
                style={{ fontSize: '1em', padding: 0, color: 'var(--error)' }}
              >
                🗑️ Empty Cart
              </button>
              <button
                className="btn btn-secondary"
                style={{ padding: '8px 15px' }}
                onClick={() => navigate('products')}
              >
                Continue Shopping
              </button>
            </div>
          </div>

          {/* Summary Column */}
          <TotalsSummary />
        </div>
      )}
    </div>
  );
};

// 6. Checkout Component (Simplified Confirmation)
const Checkout = ({ navigate }) => {
  const { calculateTotals, clearCart } = useCart();

  const handlePlaceOrder = () => {
    // Simulate order placement
    clearCart();
    navigate('confirmation');
  };

  const TotalSummary = () => (
    <div className="cart-summary" style={{ background: 'var(--primary-dark)' }}>
        <h3 style={{ fontSize: '1.8em', fontWeight: '700', borderBottom: '1px solid rgba(255, 255, 255, 0.3)', paddingBottom: '10px', marginBottom: '15px' }}>
            Final Review
        </h3>
        <div style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
            <div className="summary-line">
                <span>Subtotal</span>
                <span>${calculateTotals.subtotal}</span>
            </div>
            <div className="summary-line">
                <span>Tax</span>
                <span>${calculateTotals.tax}</span>
            </div>
            <div className="summary-line" style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.2)', paddingBottom: '10px', marginBottom: '10px' }}>
                <span>Shipping</span>
                <span>{calculateTotals.shipping === '0.00' ? <span style={{ color: 'var(--success)', fontWeight: '600' }}>FREE</span> : `$${calculateTotals.shipping}`}</span>
            </div>
            <div className="summary-line summary-total" style={{ borderTop: 'none', paddingTop: 0 }}>
                <span>Order Total</span>
                <span>${calculateTotals.total}</span>
            </div>
        </div>
    </div>
  );


  return (
    <div className="container">
      <h2 style={{ fontSize: '2.5em', fontWeight: '800', margin: '20px 0 30px 0', color: 'var(--secondary)' }}>Checkout</h2>
      <div className="checkout-layout">
        {/* Shipping/Payment Forms (Mocked) */}
        <div className="form-card">
          <h3 style={{ fontSize: '1.5em', color: 'var(--primary)', borderBottom: '2px solid var(--primary)', paddingBottom: '5px', marginBottom: '20px' }}>
            Shipping & Payment
          </h3>

          <div style={{ border: '1px solid #ddd', padding: '15px', borderRadius: 'var(--radius)', backgroundColor: '#f9f9f9', marginBottom: '15px' }}>
            <h4 style={{ margin: '0 0 5px 0', fontWeight: '600' }}>Shipping Address (Mocked)</h4>
            <p style={{ margin: 0, fontSize: '0.9em', color: 'var(--text-light)' }}>123 Dev Street, Frontend City, Codeville, CA 90210</p>
          </div>

          <div style={{ border: '1px solid #ddd', padding: '15px', borderRadius: 'var(--radius)', backgroundColor: '#f9f9f9' }}>
            <h4 style={{ margin: '0 0 5px 0', fontWeight: '600' }}>Payment Method (Mocked)</h4>
            <p style={{ margin: 0, fontSize: '0.9em', color: 'var(--text-light)' }}>Visa ending in **** 4242</p>
          </div>

          <p style={{ fontSize: '0.8em', color: 'var(--text-light)', marginTop: '20px' }}>
            *This is a frontend demonstration. No real payment or data submission occurs.
          </p>
        </div>

        {/* Order Summary */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <TotalSummary />
            <button
                className="btn checkout-btn"
                style={{ backgroundColor: 'var(--success)', fontSize: '1.2em', padding: '15px 20px' }}
                onClick={handlePlaceOrder}
            >
                ✅ Place Order
            </button>
            <button
                className="btn btn-secondary"
                style={{ padding: '12px 20px' }}
                onClick={() => navigate('cart')}
            >
                Return to Cart
            </button>
        </div>

      </div>
    </div>
  );
};

// 7. Confirmation Component
const Confirmation = ({ navigate }) => (
    <div className="confirmation-card">
      <p className="icon">🎉</p>
      <h2 style={{ fontSize: '2em', margin: '0 0 10px 0', color: 'var(--secondary)' }}>Order Placed Successfully!</h2>
      <p style={{ color: 'var(--text-light)', marginBottom: '20px' }}>
        Thank you for your purchase. Your order confirmation (Mock ID: ORD-170123) has been sent.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <button
          className="btn btn-primary"
          onClick={() => navigate('products')}
        >
          Continue Shopping
        </button>
        <button style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontSize: '0.9em' }}>
            View Order History (Mocked)
        </button>
      </div>
    </div>
  );


// --- Main App Component ---
function App() {
  const [view, setView] = useState('products');
  const [selectedProductId, setSelectedProductId] = useState(null);
  const { cartItems } = useCart();
  const products = initialProducts;

  const navigate = (newView, productId = null) => {
    setView(newView);
    setSelectedProductId(productId);
    // Scroll to top on navigation for better UX
    window.scrollTo(0, 0); 
  };

  const renderContent = () => {
    switch (view) {
      case 'products':
        return <ProductList products={products} navigate={navigate} />;
      case 'detail':
        return <ProductDetail productId={selectedProductId} navigate={navigate} />;
      case 'cart':
        return <Cart navigate={navigate} />;
      case 'checkout':
        return <Checkout navigate={navigate} />;
      case 'confirmation':
        return <Confirmation navigate={navigate} />;
      default:
        return <ProductList products={products} navigate={navigate} />;
    }
  };

  return (
    <div className="app-container">
      {/* Embedded CSS for single-file operation */}
      <style dangerouslySetInnerHTML={{ __html: globalStyles }} />
      
      <Header navigate={navigate} cartCount={cartItems.length} />
      <main>
        {renderContent()}
      </main>
      <footer style={{ backgroundColor: 'var(--secondary)', color: 'white', textAlign: 'center', padding: '15px', marginTop: '40px', fontSize: '0.9em' }}>
        &copy; {new Date().getFullYear()} TechGear Store. Frontend Project Demo.
      </footer>
    </div>
  );
}

// Wrapper to export the App with the context provider (single default export)
const AppWrapper = () => (
  <CartProvider>
    <App />
  </CartProvider>
);

export default AppWrapper;