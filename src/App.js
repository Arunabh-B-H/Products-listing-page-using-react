import React, { useState } from "react";
import ProductCard from "./components/ProductCard";

const productsData = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    price: 150,
    category: "Electronics",
    rating: 4.8,
    image: "images/headphone.png",
  },
  {
    id: 2,
    name: "Leather Messenger Bag",
    price: 85,
    category: "Accessories",
    rating: 4.2,
    image: "/images/bag.png",
  },
  {
    id: 3,
    name: "Mechanical Keyboard",
    price: 120,
    category: "Electronics",
    rating: 4.5,
    image: "images/keyboard.png",
  },
  {
    id: 4,
    name: "Minimalist Wristwatch",
    price: 200,
    category: "Accessories",
    rating: 4.9,
    image: "https://via.placeholder.com/150",
  },
  {
    id: 5,
    name: "Cotton Crewneck Tee",
    price: 25,
    category: "Apparel",
    rating: 4.0,
    image: "https://via.placeholder.com/150",
  },
];

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("none");

  // Logic: Filter & Sort
  const filteredProducts = productsData
    .filter((p) => {
      const matchesSearch = p.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesCategory = category === "All" || p.category === category;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });

  return (
    <div className="bg-light min-vh-100">
      {/* Navbar */}
      <nav className="navbar navbar-dark bg-dark mb-4">
        <div className="container">
          <span className="navbar-brand mb-0 h1">Products Listing Page..</span>
        </div>
      </nav>

      <div className="container">
        {/* Filter Controls */}
        <div className="row g-3 mb-4">
          <div className="col-md-4">
            <input
              type="text"
              className="form-control"
              placeholder="Search products..."
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="col-md-4">
            <select
              className="form-select"
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="All">All Categories</option>
              <option value="Electronics">Electronics</option>
              <option value="Accessories">Accessories</option>
              <option value="Apparel">Apparel</option>
            </select>
          </div>
          <div className="col-md-4">
            <select
              className="form-select"
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="none">Sort By</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        <div className="row">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <div className="text-center mt-5">
              <h3>No products found. 🔍</h3>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
