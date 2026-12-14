import { Minus, Plus, Trash2, ShoppingBag, X } from "lucide-react";

export default function Cart({ cart, onIncrease, onDecrease, onRemove, total }) {
  return (
    <aside className="cart-panel" id="cart">
      <div className="cart-heading">
        <div>
          <p className="eyebrow">YOUR SELECTION</p>
          <h2>Your bag <span>({cart.reduce((sum, item) => sum + item.qty, 0)})</span></h2>
        </div>
        <ShoppingBag size={22} />
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-icon"><ShoppingBag size={25} /></div>
          <h3>Your bag is waiting</h3>
          <p>Add something thoughtful to get started.</p>
          <a href="#shop" className="text-link">Explore the collection</a>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <div className="cart-item-main">
                  <div>
                    <h3>{item.title}</h3>
                    <p>₹{item.price.toLocaleString("en-IN")}</p>
                  </div>
                  <button className="icon-button remove-button" onClick={() => onRemove(item.id)} aria-label={`Remove ${item.title}`}>
                    <Trash2 size={16} />
                  </button>
                </div>
                <div className="cart-item-bottom">
                  <div className="quantity-control">
                    <button onClick={() => onDecrease(item.id)} aria-label="Decrease quantity"><Minus size={14} /></button>
                    <span>{item.qty}</span>
                    <button onClick={() => onIncrease(item.id)} aria-label="Increase quantity"><Plus size={14} /></button>
                  </div>
                  <strong>₹{(item.price * item.qty).toLocaleString("en-IN")}</strong>
                </div>
              </div>
            ))}
          </div>
          <div className="cart-summary">
            <div className="subtotal"><span>Subtotal</span><strong>₹{total.toLocaleString("en-IN")}</strong></div>
            <p>Shipping and taxes calculated at checkout.</p>
            <button className="checkout-button" type="button" onClick={() => window.alert("Thank you! Checkout is a demo feature.")}>
              Continue to checkout <span>→</span>
            </button>
          </div>
        </>
      )}
    </aside>
  );
}