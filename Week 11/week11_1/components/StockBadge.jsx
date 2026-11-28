// StockBadge: "In Stock" or "Out of Stock", chosen with a ternary.
function StockBadge({ inStock = false }) {
  return (
    <p className={inStock ? "stock in" : "stock out"}>
      {inStock ? "In Stock" : "Out of Stock"}
    </p>
  );
}
