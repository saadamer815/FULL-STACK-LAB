
// Your Name - Registration Number

import { useState } from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

function HomePage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" ||
      product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="shop-page">

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">WELCOME TO MINI SHOP</span>

          <h1>Discover Products You'll Love</h1>

          <p>
            Explore our collection of books, electronics,
            fashion and everyday essentials.
          </p>

          <a href="#products" className="shop-btn">
            Explore Products ↓
          </a>
        </div>
      </section>

      {/* Products Section */}
      <main className="container" id="products">

        <div className="section-heading">
          <div>
            <span className="section-label">OUR COLLECTION</span>
            <h2>Featured Products</h2>
            <p>Find the perfect products for your needs.</p>
          </div>

          <div className="product-count">
            {filteredProducts.length} Products
          </div>
        </div>

        {/* Search and Filter */}
        <div className="filter-bar">
          <input
            type="text"
            placeholder="Search products by title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Books">Books</option>
            <option value="Electronics">Electronics</option>
            <option value="Home">Home</option>
            <option value="Fashion">Fashion</option>
          </select>
        </div>

        {/* Product Grid */}
        <div className="products">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))
          ) : (
            <div className="no-products">
              <h3>No products found</h3>
              <p>Try another search or category.</p>
            </div>
          )}
        </div>

      </main>

      <footer className="footer">
        <h3>Mini Shop</h3>
        <p>Your one-stop destination for everyday shopping.</p>
        <span>© 2026 Mini Shop. All Rights Reserved.</span>
      </footer>

    </div>
  );
}

export default HomePage;
