// App: the parent. It owns the data and passes it down as props.
const products = [
  { id: 1, name: "Wireless Earbuds", price: 89000, rating: 4.5, inStock: true },
  { id: 2, name: "Mechanical Keyboard", price: 129000, rating: 4, inStock: true },
  { id: 3, name: "USB-C Hub (7-in-1)", price: 45000, rating: 3.5, inStock: false },
  { id: 4, name: "Noise-Cancelling Headphones", price: 349000, rating: 5, inStock: true },
];

function App() {
  return (
    <>
      {/* 1. The exact usage from the challenge slide */}
      <section className="demo" aria-labelledby="single-title">
        <h2 id="single-title">Expected usage</h2>
        <div className="grid one">
          <ProductCard name="Wireless Earbuds" price={89000} rating={4.5} inStock={true} />
        </div>
      </section>

      {/* 2. A list rendered with .map(), keyed by a stable id */}
      <section className="demo" aria-labelledby="list-title">
        <h2 id="list-title">Rendered from an array</h2>
        <div className="grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              price={product.price}
              rating={product.rating}
              inStock={product.inStock}
            />
          ))}
        </div>
      </section>

      {/* 3. Only a name is passed: the defaults fill in the rest */}
      <section className="demo" aria-labelledby="defaults-title">
        <h2 id="defaults-title">Missing props use defaults</h2>
        <div className="grid one">
          <ProductCard name="Mystery Box" />
        </div>
      </section>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
