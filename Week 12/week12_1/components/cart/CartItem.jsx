// CartItem: one row in the cart with − / + quantity controls.
function CartItem({ item, onIncrease, onDecrease, onRemove }) {
  return (
    <li className="cart-item">
      <img src={item.image} alt="" width="64" height="44" />
      <div className="cart-item-info">
        <p className="cart-item-name">{item.name}</p>
        <p className="cart-item-unit">{formatWon(item.price)} each</p>
      </div>

      <div className="qty" role="group" aria-label={`Quantity of ${item.name}`}>
        <button
          className="qty-btn"
          onClick={() => onDecrease(item.id)}
          aria-label={item.qty === 1 ? `Remove ${item.name}` : `One fewer ${item.name}`}
        >
          −
        </button>
        <span className="qty-value" aria-live="polite">{item.qty}</span>
        <button
          className="qty-btn"
          onClick={() => onIncrease(item.id)}
          disabled={item.qty >= MAX_QTY}
          aria-label={`One more ${item.name}`}
        >
          +
        </button>
      </div>

      <p className="line-total">{formatWon(item.price * item.qty)}</p>

      <button
        className="remove"
        onClick={() => onRemove(item.id)}
        aria-label={`Remove ${item.name} from cart`}
        title="Remove"
      >
        ×
      </button>
    </li>
  );
}
