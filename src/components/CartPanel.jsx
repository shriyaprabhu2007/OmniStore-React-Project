import React from "react";
import "./CartPanel.css";

function CartPanel({ cart, cartTotal, onIncrease, onDecrease, onRemove, formatPrice, onClose }) {
  return (
    <aside className="cart-panel" aria-label="Shopping cart">
      <div className="cart-panel-heading">
        <div>
          <p className="cart-eyebrow">YOUR SELECTION</p>
          <h2>Your bag <span>({cart.reduce((sum, item) => sum + item.qty, 0)})</span></h2>
        </div>
        <button className="cart-close" type="button" onClick={onClose} aria-label="Close shopping cart">×</button>
      </div>

      {cart.length === 0 ? (
        <div className="cart-empty">
          <span>♡</span>
          <h3>Your bag is waiting.</h3>
          <p>Add a few thoughtful finds to get started.</p>
          <button type="button" onClick={onClose}>Continue shopping</button>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cart.map((item) => (
              <article className="cart-item" key={item.id}>
                <img src={item.image} alt={item.title} />
                <div className="cart-item-info">
                  <p>{item.title}</p>
                  <strong>{formatPrice(item.price)}</strong>
                  <div className="cart-item-actions">
                    <div className="quantity-control" aria-label={`Quantity for ${item.title}`}>
                      <button type="button" onClick={() => onDecrease(item.id)} disabled={item.qty === 1} aria-label="Decrease quantity">−</button>
                      <span>{item.qty}</span>
                      <button type="button" onClick={() => onIncrease(item.id)} aria-label="Increase quantity">+</button>
                    </div>
                    <button className="remove-item" type="button" onClick={() => onRemove(item.id)}>Remove</button>
                  </div>
                </div>
                <strong className="cart-line-total">{formatPrice(item.price * item.qty)}</strong>
              </article>
            ))}
          </div>
          <div className="cart-summary">
            <div><span>Subtotal</span><strong>{formatPrice(cartTotal)}</strong></div>
            <p>Shipping and taxes are calculated at checkout.</p>
            <button type="button" onClick={onClose}>Continue shopping</button>
          </div>
        </>
      )}
    </aside>
  );
}

export default CartPanel;
