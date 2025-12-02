export default function NotFound() {
  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>Product Not Found</h1>
      <p>We couldn’t find the product you're looking for.</p>
      <a href="/products" style={{ color: "blue", textDecoration: "underline" }}>
        Go back to Products
      </a>
    </div>
  );
}
