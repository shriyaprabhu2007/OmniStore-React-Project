import React, { useState } from "react";
import "./ProductCard.css";

function ProductCard({ product, onAddToCart }) {
  const [isSaved, setIsSaved] = useState(false);
  const formattedPrice = product.price.toLocaleString("en-IN", {
    style: "currency", currency: "INR", maximumFractionDigits: 0
  });

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img className="product-image" src={product.image} alt={product.title} loading="lazy" />
        {product.onSale && <span className="sale-badge">SPECIAL PRICE</span>}
        <button className={`save-button ${isSaved ? "saved" : ""}`} type="button" onClick={() => setIsSaved((saved) => !saved)} aria-label={isSaved ? `Remove ${product.title} from saved items` : `Save ${product.title}`} aria-pressed={isSaved}>{isSaved ? "♥" : "♡"}</button>
        <button className="quick-add" type="button" onClick={() => onAddToCart(product)}><span>＋</span> Add to bag</button>
      </div>
      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <div className="product-bottom"><h3>{product.title}</h3><p className="product-price">{formattedPrice}</p></div>
      </div>
    </article>
  );
}

export default ProductCard;