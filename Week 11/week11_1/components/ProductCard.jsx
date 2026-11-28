// ProductCard: composes the small parts into one card.
//
// Props
//   name    (string)  product name
//   price   (number)  price in KRW
//   rating  (number)  0 to 5 stars
//   inStock (boolean) is it available?
//
// Defaults cover any prop the parent leaves out.
function ProductCard({ name = "Untitled product", price, rating = 0, inStock = false }) {
  return (
    <article className={inStock ? "product-card" : "product-card is-sold-out"}>
      <h3 className="product-name">{name}</h3>
      <PriceTag price={price} />
      <StarRating rating={rating} />
      <StockBadge inStock={inStock} />
    </article>
  );
}
