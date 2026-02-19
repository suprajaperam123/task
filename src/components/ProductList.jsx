import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ProductList.css";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [priceFilter, setPriceFilter] = useState([0, 1000]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("https://dummyjson.com/products");
        setProducts(response.data.products);
      } catch (err) {
        setError(err.message || "Failed to fetch products");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Add to cart
  const addToCart = (product) => {
    if (!cart.find((item) => item.id === product.id)) {
      setCart([...cart, product]);
    }
  };

  // Remove from cart
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // Cart summary
  const totalItems = cart.length;
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  // Filter + search logic
  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPrice = p.price >= priceFilter[0] && p.price <= priceFilter[1];
    return matchesSearch && matchesPrice;
  });

  if (loading) return <p>Loading products...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div className="shop-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <h3>Filter by Price</h3>
        <label>
          Min:
          <input
            type="number"
            value={priceFilter[0]}
            onChange={(e) => setPriceFilter([+e.target.value, priceFilter[1]])}
          />
        </label>
        <label>
          Max:
          <input
            type="number"
            value={priceFilter[1]}
            onChange={(e) => setPriceFilter([priceFilter[0], +e.target.value])}
          />
        </label>
      </aside>

      {/* Product list */}
      <main className="products">
       

        {/*  Search bar at top */}
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search products by title..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {filteredProducts.length === 0 ? (
          <p>No products match your filters.</p>
        ) : (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <div key={product.id} className="product-card">
                <img src={product.thumbnail} alt={product.title} />
                <h3>{product.title}</h3>
                
                <p>
                  Price: <strong>${product.price}</strong>
                </p>
                <p className="offer">Offer: {product.discountPercentage}% off</p>
                <div className="card-actions">
  <button onClick={() => addToCart(product)}>Add to Cart</button>
  <button className="remove-btn" onClick={() => removeFromCart(product.id)}>
    Remove
  </button>
</div>

              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default ProductList;
