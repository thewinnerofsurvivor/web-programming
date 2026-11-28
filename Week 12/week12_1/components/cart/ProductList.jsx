// ProductList: renders every product with .map(), keyed by id.
function ProductList({ products, cart, onAdd, onRemove }) {
  // How many of a product are in the cart (0 if none)
  const qtyOf = (id) => cart.find((item) => item.id === id)?.qty ?? 0;

  return (
    <section className="products" aria-labelledby="products-title">
      <h2 id="products-title">Products</h2>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            qtyInCart={qtyOf(product.id)}
            onAdd={onAdd}
            onRemove={onRemove}
          />
        ))}
      </div>
    </section>
  );
}
