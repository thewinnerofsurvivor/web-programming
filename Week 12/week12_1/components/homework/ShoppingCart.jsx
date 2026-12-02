// Homework: Shopping cart counter.
//   - three items, each with a name and a price
//   - each item has its own quantity with − and + buttons
//   - a quantity can never go below 0 (Math.max(0, ...) and a disabled − button)
//   - the total at the bottom is worked out from quantity × price on every render,
//     so it is never stored in state and can never get out of sync
const ITEMS = [
  { id: 1, name: "Notebook", price: 3.5 },
  { id: 2, name: "Gel pen (3-pack)", price: 4.25 },
  { id: 3, name: "USB flash drive", price: 12.99 },
];

const formatPrice = (value) => "$" + value.toFixed(2);

function ShoppingCart() {
  // One state object keyed by item id: { 1: 0, 2: 0, 3: 0 }
  const [quantities, setQuantities] = React.useState(() =>
    Object.fromEntries(ITEMS.map((item) => [item.id, 0]))
  );

  const changeQuantity = (id, delta) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, prev[id] + delta),
    }));
  };

  const total = ITEMS.reduce((sum, item) => sum + item.price * quantities[item.id], 0);
  const itemCount = ITEMS.reduce((sum, item) => sum + quantities[item.id], 0);

  return (
    <div className="panel cart">
      <ul className="cart-list">
        {ITEMS.map((item) => {
          const qty = quantities[item.id];
          return (
            <li key={item.id} className="cart-item">
              <div className="item-info">
                <span className="item-name">{item.name}</span>
                <span className="item-price">{formatPrice(item.price)} each</span>
              </div>

              <div className="qty" role="group" aria-label={`${item.name} quantity`}>
                <button
                  type="button"
                  className="btn qty-btn"
                  aria-label={`Remove one ${item.name}`}
                  disabled={qty === 0}
                  onClick={() => changeQuantity(item.id, -1)}
                >
                  −
                </button>
                <span className="qty-value" aria-live="polite">{qty}</span>
                <button
                  type="button"
                  className="btn primary qty-btn"
                  aria-label={`Add one ${item.name}`}
                  onClick={() => changeQuantity(item.id, 1)}
                >
                  +
                </button>
              </div>

              <span className="line-total">{formatPrice(item.price * qty)}</span>
            </li>
          );
        })}
      </ul>

      <div className="cart-total">
        <span>
          Total <small>({itemCount} {itemCount === 1 ? "item" : "items"})</small>
        </span>
        <strong aria-live="polite">{formatPrice(total)}</strong>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<ShoppingCart />);
