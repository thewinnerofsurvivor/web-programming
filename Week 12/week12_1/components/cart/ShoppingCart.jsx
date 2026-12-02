// ShoppingCart: the common parent of ProductList and CartPanel.
//
// State is LIFTED here because both children need the same quantities:
//   ProductList  every product card has its own − qty + counter
//   CartPanel    lists what is in the cart, edits quantities, shows the total
// Data flows down as props; events flow up through the callbacks below.
//
// The only cart state is a quantity per product id: { 1: 0, 2: 3, ... }.
// Product details (name, price, image) are never copied into state. The cart
// list and every total are DERIVED from quantity × price on each render, so
// nothing is stored twice and nothing can go out of sync.
//
// Quantities are clamped between 0 and MAX_QTY, so they can never go below 0.
// Every update builds a NEW object with spread and uses the functional form
// (prev => ...) so rapid clicks are safe.
const emptyQuantities = (products) =>
  Object.fromEntries(products.map((product) => [product.id, 0]));

const clampQty = (qty) => Math.min(MAX_QTY, Math.max(0, qty));

function ShoppingCart({ products }) {
  const [quantities, setQuantities] = React.useState(() => emptyQuantities(products));
  // Message shown after checkout (null when there is none)
  const [order, setOrder] = React.useState(null);

  // − / + anywhere on the page: change one product's quantity by delta
  function changeQty(id, delta) {
    if (delta > 0) setOrder(null);
    setQuantities((prev) => ({ ...prev, [id]: clampQty(prev[id] + delta) }));
  }

  // Remove: set that product's quantity back to 0
  function removeFromCart(id) {
    setQuantities((prev) => ({ ...prev, [id]: 0 }));
  }

  function clearCart() {
    setQuantities(emptyQuantities(products));
  }

  // DERIVED: the cart is every product with a quantity above 0
  const cart = products
    .filter((product) => quantities[product.id] > 0)
    .map((product) => ({ ...product, qty: quantities[product.id] }));

  function checkout(total, itemCount) {
    setOrder({ total, itemCount });
    clearCart();
  }

  return (
    <>
      {order && (
        <p className="order-msg" role="status">
          Order placed: {order.itemCount} item{order.itemCount === 1 ? "" : "s"} for{" "}
          <strong>{formatWon(order.total)}</strong>. (Demo only, nothing was charged.)
          <button className="dismiss" onClick={() => setOrder(null)} aria-label="Dismiss message">×</button>
        </p>
      )}

      <div className="shop">
        <ProductList
          products={products}
          quantities={quantities}
          onIncrease={(id) => changeQty(id, +1)}
          onDecrease={(id) => changeQty(id, -1)}
        />
        <CartPanel
          cart={cart}
          onIncrease={(id) => changeQty(id, +1)}
          onDecrease={(id) => changeQty(id, -1)}
          onRemove={removeFromCart}
          onClear={clearCart}
          onCheckout={checkout}
        />
      </div>
    </>
  );
}
