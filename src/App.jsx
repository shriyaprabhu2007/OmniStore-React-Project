import React, { useMemo, useState } from "react";
import Header from "./components/Header.jsx";
import ProductGrid from "./components/ProductGrid.jsx";
import CartPanel from "./components/CartPanel.jsx";
import Footer from "./components/Footer.jsx";
import { products } from "./data/products.js";

const categories = ["All", "Accessories", "Home & Living", "Electronics", "Footwear", "Lifestyle"];

function App() {
  // Each cart item has: { id, title, price, qty, image }
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("featured");
  const [notice, setNotice] = useState("");

  const cartCount = cart.reduce((total, item) => total + item.qty, 0);
  const cartTotal = cart.reduce((total, item) => total + item.price * item.qty, 0);

  const visibleProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesCategory = activeCategory === "All" || product.category === activeCategory;
      const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });

    if (sortOrder === "low-high") result = [...result].sort((a, b) => a.price - b.price);
    if (sortOrder === "high-low") result = [...result].sort((a, b) => b.price - a.price);
    if (sortOrder === "name") result = [...result].sort((a, b) => a.title.localeCompare(b.title));
    return result;
  }, [activeCategory, searchTerm, sortOrder]);

  function showNotice(message) {
    setNotice(message);
    window.clearTimeout(window.__omniNoticeTimer);
    window.__omniNoticeTimer = window.setTimeout(() => setNotice(""), 2400);
  }

  function handleAddToCart(product) {
    setCart((currentCart) => {
      const existingItem = currentCart.find((item) => item.id === product.id);

      if (existingItem) {
        return currentCart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }

      return [
        ...currentCart,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          qty: 1
        }
      ];
    });
    showNotice(`${product.title} added to your bag`);
  }

  function handleIncrease(id) {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  }

  function handleDecrease(id) {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty - 1 } : item
        )
        .filter((item) => item.qty > 0)
    );
  }

  function handleRemove(id) {
    setCart((currentCart) => currentCart.filter((item) => item.id !== id));
  }

  const formatPrice = (price) =>
    price.toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    });

  return (
    <div className="app-shell">
      <div className="announcement-bar">
        COMPLIMENTARY SHIPPING ON ORDERS OVER ₹2,499 <span>•</span> MADE FOR EVERYDAY LIVING
      </div>

      <Header
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen((open) => !open)}
        isCartOpen={isCartOpen}
      />

      {isCartOpen && (
        <CartPanel
          cart={cart}
          cartTotal={cartTotal}
          onIncrease={handleIncrease}
          onDecrease={handleDecrease}
          onRemove={handleRemove}
          formatPrice={formatPrice}
          onClose={() => setIsCartOpen(false)}
        />
      )}

      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> THE NEW EVERYDAY</p>
            <h1>Make room for<br /><em>good things.</em></h1>
            <p className="hero-description">Considered essentials. Timeless design. Little upgrades that make every day feel better.</p>
            <a className="primary-cta" href="#shop">Explore the collection <span aria-hidden="true">↗</span></a>
            <div className="hero-proof"><span className="proof-stars">★★★★★</span><span>Loved by thoughtful shoppers</span></div>
          </div>
          <div className="hero-visual" aria-label="Editorial lifestyle product composition">
            <div className="hero-photo hero-photo-main">
              <img src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=1100&auto=format&fit=crop&q=90" alt="Minimal warm-toned lifestyle interior" />
            </div>
            <div className="hero-photo hero-photo-detail">
              <img src="https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=500&auto=format&fit=crop&q=85" alt="Thoughtfully styled home accessories" />
            </div>
            <div className="hero-stamp"><span>THE</span><strong>GOOD<br />EDIT</strong><span>VOL. 01 / 26</span></div>
          </div>
          <div className="hero-index">01 <span>/</span> 04</div>
        </section>

        <section className="benefit-strip" aria-label="Store benefits">
          <div><span className="benefit-icon">✳</span><span><strong>Thoughtfully selected</strong><small>Only the good stuff</small></span></div>
          <div><span className="benefit-icon">◇</span><span><strong>Quality that lasts</strong><small>Made for real life</small></span></div>
          <div><span className="benefit-icon">↗</span><span><strong>Easy, secure shopping</strong><small>A smoother checkout</small></span></div>
        </section>

        <section className="shop-section" id="shop">
          <div className="section-topline"><span className="eyebrow">A LITTLE BIT OF EVERYTHING</span><span className="section-number">01 — THE COLLECTION</span></div>
          <div className="shop-heading">
            <div><h2>Find your <em>favourite.</em></h2><p>Everyday pieces, picked with purpose.</p></div>
            <div className="shop-tools">
              <label className="search-box">
                <span aria-hidden="true">⌕</span>
                <input
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search the collection"
                  aria-label="Search products"
                />
              </label>
              <select className="sort-select" value={sortOrder} onChange={(event) => setSortOrder(event.target.value)} aria-label="Sort products">
                <option value="featured">Featured</option>
                <option value="low-high">Price: low to high</option>
                <option value="high-low">Price: high to low</option>
                <option value="name">Name: A to Z</option>
              </select>
            </div>
          </div>

          <div className="category-row" aria-label="Filter products by category">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`category-chip ${activeCategory === category ? "active" : ""}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
            <span className="result-count">{visibleProducts.length} pieces</span>
          </div>

          {visibleProducts.length > 0 ? (
            <ProductGrid products={visibleProducts} onAddToCart={handleAddToCart} />
          ) : (
            <div className="empty-state">
              <span>⌕</span>
              <h3>No products found</h3>
              <p>Try another search or choose a different category.</p>
              <button onClick={() => { setSearchTerm(""); setActiveCategory("All"); }}>Clear filters</button>
            </div>
          )}
        </section>

        <section className="editorial-banner">
          <div className="editorial-image"><img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000&auto=format&fit=crop&q=85" alt="Warm, calm contemporary living space" /></div>
          <div className="editorial-copy"><p className="eyebrow">A SLOWER KIND OF SHOPPING</p><h2>Less, but<br /><em>so much better.</em></h2><p>We believe the best things aren't always more things. They're the pieces you reach for, live with, and love for a long time.</p><a href="#shop" className="text-link">Shop the edit <span>↗</span></a></div>
        </section>
      </main>

      <Footer />
      {notice && <div className="toast" role="status"><span>✓</span>{notice}</div>}
    </div>
  );
}

export default App;
