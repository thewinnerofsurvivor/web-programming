// ShoppingCart: the common parent of ProductList and CartPanel.
//
// State is LIFTED here because both children need the same cart:
//   ProductList  shows "Add another (2)" and triggers adds/removes
//   CartPanel    lists the items, edits quantities and shows the total
// Data flows down as props; events flow up through the callbacks below.
//
// Every update builds a NEW array with spread / map / filter, never push or
// splice, and uses the functional form (prev => ...) so rapid clicks are safe.
function ShoppingCart({ products }) {
  // Array of cart items: { id, name, price, image, qty }
  const [cart, setCart] = React.useState([]);
  // Message shown after checkout (null when there is none)
  const [order, setOrder] = React.useState(null);

  // ADD: bump qty if already in the cart, otherwise append with qty 1
  function addToCart(product) {
    setOrder(null);
    setCart((prev) =>
      prev.some((item) => item.id === product.id)
        ? prev.map((item) =>
            item.id === product.id
              ? { ...item, qty: Math.min(item.qty + 1, MAX_QTY) }
              : item
          )
        : [...prev, { ...product, qty: 1 }]
    );
  }

  // REMOVE: filter returns a new array without that product
  function removeFromCart(id) {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }

  // QUANTITY: map to a new array; anything that drops to 0 is filtered out
  function changeQty(id, delta) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, qty: Math.min(item.qty + delta, MAX_QTY) }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  }

  function clearCart() {
    setCart([]);
  }

  function checkout(total, itemCount) {
    setOrder({ total, itemCount });
    setCart([]);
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
          cart={cart}
          onAdd={addToCart}
          onRemove={removeFromCart}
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
