
import React from "react";
import "./Header.css";

function Header({ cartCount = 0 }) {
  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="OmniStore home">
        <span className="brand-symbol">o.</span>
        <span className="brand-word">
          omni<span>store</span>
        </span>
      </a>

      <nav className="main-nav" aria-label="Main navigation">
        <a href="#home">Home</a>
        <a href="#shop">Shop all</a>
        <a href="#shop">New arrivals</a>
        <a href="#about">Our philosophy</a>
      </nav>

      <div className="header-right">
        <span className="header-note">
          Good things, thoughtfully found.
        </span>

        <a
          className="cart-button"
          href="#shop"
          aria-label={`Shopping bag with ${cartCount} items`}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 8h14l1 12H4L5 8Z" />
            <path d="M9 9V6a3 3 0 0 1 6 0v3" />
          </svg>

          <span>Bag</span>
          <b>{cartCount}</b>
        </a>
      </div>
    </header>
  );
}

export default Header;
