import React, { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";

import { addToCart, removeFromCart } from "../features/cart/cartSlice";
import {
  selectCartItems,
  selectTotalAmount,
  selectTotalQuantity,
} from "../features/cart/cartSelectors";

import {
  addToWishlist,
  removeFromWishlist,
} from "../features/wishlist/wishlistSlice";
import { selectWishlistItems } from "../features/wishlist/wishlistSelectors";

import "./ProductList.css";

const ProductList = () => {
  const dispatch = useDispatch();

  const cartItems = useSelector(selectCartItems);
  const wishlistItems = useSelector(selectWishlistItems);
  const totalItems = useSelector(selectTotalQuantity);
  const totalPrice = useSelector(selectTotalAmount);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [priceFilter, setPriceFilter] = useState([0, 1000]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(
          "https://dummyjson.com/products"
        );
        setProducts(response.data.products);
      } catch (err) {
        setError(err.message || "Failed to fetch products");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);


  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesPrice =
      p.price >= priceFilter[0] &&
      p.price <= priceFilter[1];

    return matchesSearch && matchesPrice;
  });

  if (loading) return <p>Loading products...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div className="shop-container">
   
    <aside className="sidebar">
  <h3>Filter by Price</h3>

  <label>
    Min:
    <input
      type="number"
      value={priceFilter[0]}
      onChange={(e) =>
        setPriceFilter([+e.target.value, priceFilter[1]])
      }
    />
  </label>

  <label>
    Max:
    <input
      type="number"
      value={priceFilter[1]}
      onChange={(e) =>
        setPriceFilter([priceFilter[0], +e.target.value])
      }
    />
  </label>

  <div className="cart-summary">
    <h4>🛒 Cart Summary</h4>
    <p>Total Items: {totalItems}</p>
    <p>Total Price: ${totalPrice}</p>
  </div>

  <div className="wishlist-summary">
    <h4>❤️ Wishlist Summary</h4>
    <p>Total Items: {wishlistItems.length}</p>

    {wishlistItems.length === 0 ? (
      <p className="empty-text">No items added</p>
    ) : (
      <div className="wishlist-preview">
        {wishlistItems.slice(0, 3).map((item) => (
          <div key={item.id} className="wishlist-item">
            <span>{item.title}</span>
            <button
              onClick={() =>
                dispatch(removeFromWishlist(item.id))
              }
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    )}
  </div>
</aside>
      
      <main className="products">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search products by title..."
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(e.target.value)
            }
          />
        </div>

        {filteredProducts.length === 0 ? (
          <p>No products match your filters.</p>
        ) : (
          <div className="product-grid">
            {filteredProducts.map((product) => {
              const isInCart = cartItems.some(
                (item) => item.id === product.id
              );

              const isInWishlist = wishlistItems.some(
                (item) => item.id === product.id
              );

              return (
                <div
                  key={product.id}
                  className="product-card"
                >
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                  />

                  <h3>{product.title}</h3>

                  <p>
                    Price: <strong>${product.price}</strong>
                  </p>

                  <p className="offer">
                    Offer: {product.discountPercentage}% off
                  </p>

                  <div className="card-actions">
                   
                    {isInCart ? (
                      <button
                        className="remove-btn"
                        onClick={() =>
                          dispatch(removeFromCart(product.id))
                        }
                      >
                        Remove from Cart
                      </button>
                    ) : (
                      <button
                        onClick={() =>
                          dispatch(addToCart(product))
                        }
                      >
                        Add to Cart
                      </button>
                    )}

                   
                    <button
                      onClick={() =>
                        isInWishlist
                          ? dispatch(
                              removeFromWishlist(product.id)
                            )
                          : dispatch(
                              addToWishlist(product)
                            )
                      }
                    >
                      {isInWishlist
                        ? "Remove from Wishlist"
                        : "Add to Wishlist"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default ProductList;