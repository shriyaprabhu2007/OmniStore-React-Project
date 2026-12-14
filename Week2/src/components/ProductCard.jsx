import { Plus } from "lucide-react";

export default function ProductCard({ product, onAddToCart }) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img src={product.image} alt={product.title} loading="lazy" />
        {product.tag && <span className="product-tag">{product.tag}</span>}
        <button
          className="quick-add"
          type="button"
          onClick={() => onAddToCart(product)}
          aria-label={`Add ${product.title} to cart`}
        >
          <Plus size={19} />
        </button>
      </div>
      <div className="product-info">
        <div>
          <p className="product-category">{product.category}</p>
          <h3>{product.title}</h3>
          <p className="product-description">{product.description}</p>
        </div>
        <strong>₹{product.price.toLocaleString("en-IN")}</strong>
      </div>
      <button className="add-button" type="button" onClick={() => onAddToCart(product)}>
        Add to bag <span>＋</span>
      </button>
    </article>
  );
}