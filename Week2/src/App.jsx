import { useMemo, useState } from "react";
import { ArrowRight, Leaf, PackageCheck, Heart } from "lucide-react";
import Header from "./components/Header.jsx";
import ProductCard from "./components/ProductCard.jsx";
import Cart from "./components/Cart.jsx";
import { products } from "./data/products.js";

const categories = ["All", "Home", "Accessories", "Stationery", "Wellness"];

export default function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = useMemo(() => {
    const term = search.trim().toLowerCase();
    return products.filter((product) => {
      const matchesSearch =
        product.title.toLowerCase().includes(term) ||
        product.category.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term);
      const matchesCategory =
        activeCategory === "All" || product.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  function addToCart(product) {
    setCart((currentCart) => {
      const existing = currentCart.find((item) => item.id === product.id);
      if (existing) {
        return currentCart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...currentCart, { id: product.id, title: product.title, price: product.price, qty: 1 }];
    });
  }

  function increaseQuantity(id) {
    setCart((currentCart) =>
      currentCart.map((item) => item.id === id ? { ...item, qty: item.qty + 1 } : item)
    );
  }

  function decreaseQuantity(id) {
    setCart((currentCart) =>
      currentCart
        .map((item) => item.id === id ? { ...item, qty: item.qty - 1 } : item)
        .filter((item) => item.qty > 0)
    );
  }

  function removeFromCart(id) {
    setCart((currentCart) => currentCart.filter((item) => item.id !== id));
  }

  return (
    <div id="top">
      <div className="announcement">
        <Leaf size={14} /> Thoughtfully chosen. Made for everyday living.
      </div>
      <Header cartCount={cartCount} search={search} onSearchChange={setSearch} />

      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow"><span></span> THE EVERYDAY EDIT</p>
            <h1>Good things,<br /><em>thoughtfully</em> found.</h1>
            <p className="hero-description">
              A considered collection of useful, beautiful things that make
              everyday moments feel a little more special.
            </p>
            <a href="#shop" className="primary-link">Explore the collection <ArrowRight size={17} /></a>
            <div className="hero-note"><span>01 / 03</span><span>Objects for better everyday living</span></div>
          </div>
          <div className="hero-visual">
            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=90"
              alt="Warm, thoughtfully styled home interior"
            />
            <div className="image-caption"><span>THE SLOW LIVING COLLECTION</span><span>EST. FOR EVERYDAY</span></div>
          </div>
        </section>

        <section className="benefits" aria-label="Our promises">
          <div><PackageCheck size={20} /><span>Thoughtful essentials</span></div>
          <div><Leaf size={20} /><span>Simple, considered design</span></div>
          <div><Heart size={20} /><span>Chosen with care</span></div>
        </section>

        <section className="shop-section" id="shop">
          <div className="section-top">
            <div>
              <p className="eyebrow">A LITTLE OF WHAT YOU LOVE</p>
              <h2>Shop the collection<span>.</span></h2>
              <p className="section-description">Everyday favourites, selected to bring more joy to the ordinary.</p>
            </div>
            <span className="product-count">{filteredProducts.length} PRODUCTS</span>
          </div>

          <div className="shop-controls">
            <div className="category-tabs" aria-label="Filter by category">
              {categories.map((category) => (
                <button
                  key={category}
                  className={activeCategory === category ? "category-tab active" : "category-tab"}
                  onClick={() => setActiveCategory(category)}
                  type="button"
                >
                  {category}
                </button>
              ))}
            </div>
            <span className="results-label">Showing {filteredProducts.length} of {products.length}</span>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <h3>No products found</h3>
              <p>Try another search or choose a different category.</p>
              <button type="button" onClick={() => { setSearch(""); setActiveCategory("All"); }}>Clear filters</button>
            </div>
          )}
        </section>

        <section className="cart-section">
          <Cart
            cart={cart}
            onIncrease={increaseQuantity}
            onDecrease={decreaseQuantity}
            onRemove={removeFromCart}
            total={cartTotal}
          />
          <div className="cart-side-note">
            <p className="eyebrow">A NOTE FROM US</p>
            <h2>Less, but<br /><em>better.</em></h2>
            <p>We believe the things we bring into our lives should be useful, lasting and lovely to look at.</p>
            <a href="#about">A little about us <ArrowRight size={16} /></a>
          </div>
        </section>
      </main>

      <footer className="site-footer" id="about">
        <div className="footer-main">
          <div>
            <a className="footer-brand" href="#top">omni<span>store</span><b>.</b></a>
            <p>Everyday essentials.<br />A little more intentional.</p>
          </div>
          <div className="footer-links">
            <div><strong>EXPLORE</strong><a href="#shop">Shop all</a><a href="#shop">New arrivals</a><a href="#shop">Best sellers</a></div>
            <div><strong>OUR WORLD</strong><a href="#about">Our philosophy</a><a href="mailto:hello@omnistore.example">Contact</a><a href="#about">FAQs</a></div>
          </div>
          <div className="footer-signoff">GOOD THINGS TAKE<br /><em>GOOD TASTE.</em></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} OmniStore</span><span>Thoughtfully curated. Happily yours.</span></div>
      </footer>
    </div>
  );
}