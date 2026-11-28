// CartPanel: the sidebar. Every number here (item count, subtotal,
// shipping, total) is COMPUTED from the cart prop on each render.
// Nothing is stored twice, so the totals can never go out of date.
function CartPanel({ cart, onIncrease, onDecrease, onRemove, onClear, onCheckout }) {
  const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;
  const toFreeShipping = FREE_SHIPPING_FROM - subtotal;

  return (
    <aside className="cart panel" aria-labelledby="cart-title">
      <div className="cart-head">
        <h2 id="cart-title">Your cart</h2>
        <span className="badge" aria-live="polite">
          {itemCount} item{itemCount === 1 ? "" : "s"}
        </span>
      </div>

      {cart.length === 0 ? (
        <p className="empty">Your cart is empty. Add something from the list.</p>
      ) : (
        <>
          <ul className="cart-list">
            {cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onIncrease={onIncrease}
                onDecrease={onDecrease}
                onRemove={onRemove}
              />
            ))}
          </ul>

          {toFreeShipping > 0 && (
            <p className="hint">
              Add {formatWon(toFreeShipping)} more for free shipping.
            </p>
          )}

          <dl className="totals">
            <div><dt>Subtotal</dt><dd>{formatWon(subtotal)}</dd></div>
            <div><dt>Shipping</dt><dd>{shipping === 0 ? "Free" : formatWon(shipping)}</dd></div>
            <div className="grand"><dt>Total</dt><dd>{formatWon(total)}</dd></div>
          </dl>

          <div className="cart-actions">
            <button className="btn primary" onClick={() => onCheckout(total, itemCount)}>
              Checkout
            </button>
            <button className="btn ghost" onClick={onClear}>Clear cart</button>
          </div>
        </>
      )}
    </aside>
  );
}
