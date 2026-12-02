// ProductCard: one product with its own quantity counter. It owns no state.
// It shows the quantity it is given (a prop) and reports − / + clicks upward
// through onDecrease / onIncrease.
//   − is disabled at 0, so a quantity can never go below 0
//   + is disabled at MAX_QTY
//   the line total is quantity × price, calculated while rendering
function ProductCard({ product, qty, onIncrease, onDecrease }) {
  const inCart = qty > 0;
  const atMax = qty >= MAX_QTY;

  return (
    <article className={inCart ? "product in-cart" : "product"}>
      <img src={product.image} alt="" width="320" height="220" loading="lazy" />
      <div className="product-body">
        <h3>{product.name}</h3>
        <p className="price">{formatWon(product.price)}</p>

        <div className="product-counter">
          <div className="stepper" role="group" aria-label={`Quantity of ${product.name}`}>
            <button
              type="button"
              className="btn"
              onClick={() => onDecrease(product.id)}
              disabled={!inCart}
              aria-label={`One fewer ${product.name}`}
            >
              −
            </button>
            <span className="stepper-value" aria-live="polite">{qty}</span>
            <button
              type="button"
              className="btn primary"
              onClick={() => onIncrease(product.id)}
              disabled={atMax}
              aria-label={`One more ${product.name}`}
            >
              +
            </button>
          </div>
          <p className="product-line-total">
            {inCart ? formatWon(product.price * qty) : "Not in cart"}
          </p>
        </div>
        {atMax && <p className="max-note">Limit of {MAX_QTY} per product</p>}
      </div>
    </article>
  );
}
