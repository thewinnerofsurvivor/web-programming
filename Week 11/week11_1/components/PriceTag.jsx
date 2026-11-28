// PriceTag: formats a number of won as "89,000원".
function PriceTag({ price }) {
  // A missing price renders nothing instead of "undefined원"
  if (price == null) return null;

  return <p className="price">{price.toLocaleString("ko-KR")}원</p>;
}
