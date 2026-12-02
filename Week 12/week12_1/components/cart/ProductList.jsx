// ProductList: renders every product with .map(), keyed by id.
// It passes each card its quantity from the lifted quantities object.
function ProductList({ products, quantities, onIncrease, onDecrease }) {
  return (
    <section className="products" aria-labelledby="products-title">
      <h2 id="products-title">Products</h2>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            qty={quantities[product.id]}
            onIncrease={onIncrease}
            onDecrease={onDecrease}
          />
        ))}
      </div>
    </section>
  );
}
