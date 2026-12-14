import { ShoppingBag, Search, Leaf } from "lucide-react";

export default function Header({ cartCount, search, onSearchChange }) {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="OmniStore home">
        <span className="brand-mark">o.</span>
        <span>omni<span className="brand-light">store</span></span>
      </a>

      <nav className="desktop-nav" aria-label="Main navigation">
        <a href="#shop">Shop all</a>
        <a href="#shop">Collections</a>
        <a href="#about">Our philosophy</a>
      </nav>

      <div className="header-actions">
        <label className="header-search">
          <Search size={17} />
          <input
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search products"
            aria-label="Search products"
          />
        </label>
        <a className="bag-link" href="#cart" aria-label={`Shopping bag with ${cartCount} items`}>
          <ShoppingBag size={19} />
          <span>Bag</span>
          <span className="bag-count">{cartCount}</span>
        </a>
      </div>
    </header>
  );
}