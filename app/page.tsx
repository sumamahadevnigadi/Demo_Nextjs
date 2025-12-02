import Navbar from "./components/Navbar";
import products from "./mock-data/products.json";

export default function Home() {
  const featured = products.slice(0, 4);

  return (
    <>
      <Navbar />

      <main className="home-container">
        <h1>Welcome to Mobile Store</h1>
        <p>Check out our latest smartphones.</p>

        <div className="products-grid">
          {featured.map(product => (
            <div key={product.id} className="product-card">
              <img src={product.image} alt={product.name} />
              <h5>SKU: {product.id}</h5>

              {/* Only title clickable */}
              <a href={`/products/${product.id}`} className="title">
                <h3>{product.name}</h3>
              </a>
              <b><p className="price">₹{product.price.toLocaleString("en-IN")}</p></b>
              <p className="description">{product.description}</p>
            </div>
          ))}
        </div>

        <div className="browse-wrapper">
          <a href="/products" className="browse-btn">Browse All Products →</a>
        </div>
      </main>
    </>
  );
}
