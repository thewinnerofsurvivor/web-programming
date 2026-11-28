// CartApp: mounts the ShoppingCart with the product catalogue.
function CartApp() {
  return <ShoppingCart products={PRODUCTS} />;
}

ReactDOM.createRoot(document.getElementById("root")).render(<CartApp />);
