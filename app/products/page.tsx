"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import products from "../mock-data/products.json";
import Link from "next/link";
import SearchBar from "../components/SearchBar";

export default function ProductsPage() {
  const [search, setSearch] = useState("");

  // Filter products by name (case-insensitive)
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <main className="home-container">
        <h1>All Products</h1>
        <p>Browse our complete smartphone collection.</p>

        <SearchBar value={search} onChange={setSearch} />

        {/* Product Grid */}
        <div className="products-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div key={product.id} className="product-card">
                <img src={product.image} alt={product.name} />

                <h5>SKU: {product.id}</h5>

                <Link href={`/products/${product.id}`} className="title">
                  <h3>{product.name}</h3>
                </Link>

                <b>
                  <p className="price">₹{product.price.toLocaleString("en-IN")}</p>
                </b>

                <p className="description">{product.description}</p>
              </div>
            ))
          ) : (
            <p>No products found.</p>
          )}
        </div>
      </main>
    </>
  );
}
