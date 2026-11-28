// ProductCard: one product in the list. It owns no state.
// It reads how many are in the cart (a prop) and reports clicks upward
// through the onAdd / onRemove callbacks.
function ProductCard({ product, qtyInCart, onAdd, onRemove }) {
  const inCart = qtyInCart > 0;
  const atMax = qtyInCart >= MAX_QTY;

  return (
    <article className={inCart ? "product in-cart" : "product"}>
      <img src={product.image} alt="" width="320" height="220" loading="lazy" />
      <div className="product-body">
        <h3>{product.name}</h3>
        <p className="price">{formatWon(product.price)}</p>

        <div className="product-actions">
          <button
            className="btn primary"
            onClick={() => onAdd(product)}
            disabled={atMax}
            aria-label={`Add ${product.name} to cart`}
          >
            {atMax ? "Max reached" : inCart ? `Add another (${qtyInCart})` : "Add to cart"}
          </button>
          {inCart && (
            <button
              className="btn ghost"
              onClick={() => onRemove(product.id)}
              aria-label={`Remove ${product.name} from cart`}
            >
              Remove
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
