import React, { useState, useEffect, useMemo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { getAllProducts } from "../services/ProductService";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { useDispatch } from "react-redux";
import { addCart } from "../redux/action";
import debounce from "lodash.debounce";
import './Products.css';

const Product = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchName, setSearchName] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [error, setError] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    getAllProducts()
      .then((res) => {
        if (Array.isArray(res) && res.length > 0) {
          const productsWithDiscount = res.map((p) => {
            const discount = Math.floor(Math.random() * 30) + 10;
            const discountedPrice = parseFloat(
              (p.price - (p.price * discount) / 100).toFixed(0)
            );
            const stock = p.stock !== undefined ? p.stock : Math.floor(Math.random() * 5);
            return { ...p, discount, discountedPrice, stock };
          });
          setProducts(productsWithDiscount);
        } else {
          setError("No products found.");
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setError("Failed to load products.");
        setLoading(false);
      });
  }, []);

  const debouncedSetSearchName = useMemo(
    () => debounce((value) => setSearchName(value), 300),
    []
  );
  const debouncedSetMinPrice = useMemo(
    () => debounce((value) => setMinPrice(value), 300),
    []
  );
  const debouncedSetMaxPrice = useMemo(
    () => debounce((value) => setMaxPrice(value), 300),
    []
  );

  useEffect(() => {
    return () => {
      debouncedSetSearchName.cancel();
      debouncedSetMinPrice.cancel();
      debouncedSetMaxPrice.cancel();
    };
  }, [debouncedSetSearchName, debouncedSetMinPrice, debouncedSetMaxPrice]);

  const filteredProducts = useMemo(() => {
    let filtered = [...products];
    if (activeCategory !== "all") {
      filtered = filtered.filter(
        (p) => p.category?.toLowerCase() === activeCategory.toLowerCase()
      );
    }
    if (searchName.trim() !== "") {
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(searchName.toLowerCase())
      );
    }
    if (minPrice !== "" && !isNaN(minPrice)) {
      filtered = filtered.filter((p) => p.discountedPrice >= parseFloat(minPrice));
    }
    if (maxPrice !== "" && !isNaN(maxPrice)) {
      filtered = filtered.filter((p) => p.discountedPrice <= parseFloat(maxPrice));
    }
    return filtered;
  }, [products, activeCategory, searchName, minPrice, maxPrice]);

  const handleCategory = (category) => setActiveCategory(category);
  const handleSearchName = (e) => debouncedSetSearchName(e.target.value);
  const handleMinPrice = (e) => debouncedSetMinPrice(e.target.value);
  const handleMaxPrice = (e) => debouncedSetMaxPrice(e.target.value);

  const handleAddToCart = (product) => dispatch(addCart(product));
  const handleBuyNow = useCallback(
    (product) => {
      dispatch(addCart(product));
      navigate("/checkout");
    },
    [dispatch, navigate]
  );

  const clearFilters = () => {
    setActiveCategory("all");
    setSearchName("");
    setMinPrice("");
    setMaxPrice("");
  };

  const getImageSrc = (product) => {
    if (!product.productUrl) return "https://via.placeholder.com/250x250";
    return product.productUrl.startsWith("http")
      ? product.productUrl
      : `http://localhost:8080/uploads/${product.productUrl}`;
  };

  if (loading) {
    return (
      <div className="container my-4">
        <div className="row">
          {Array(6)
            .fill(0)
            .map((_, idx) => (
              <div className="col-md-4 mb-4" key={idx}>
                <div className="card text-center h-100 p-3">
                  <Skeleton height={250} />
                  <Skeleton count={3} className="mt-2" />
                </div>
              </div>
            ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container my-5">
        <div className="alert alert-danger text-center">
          {error}
          <button onClick={() => window.location.reload()} className="btn btn-link">
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <div className="filter-bar shadow-sm p-3 mb-4 bg-white rounded-3">
        <div className="category-filters mb-3 text-center">
          {["all", "men's clothing", "women's clothing", "jewelery", "electronics"].map(
            (cat) => (
              <button
                key={cat}
                className={`filter-btn mx-2 ${activeCategory === cat ? "active" : ""}`}
                onClick={() => handleCategory(cat)}
              >
                {cat === "all" ? "All Products" : cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            )
          )}
          <button className="btn btn-secondary ms-2" onClick={clearFilters}>
            Clear Filters
          </button>
        </div>
        <div className="d-flex justify-content-center flex-wrap gap-3">
          <input
            type="text"
            placeholder="🔍 Search products..."
            onChange={handleSearchName}
            className="form-control filter-input"
            defaultValue={searchName}
          />
          <input
            type="number"
            placeholder="₹ Min Price"
            defaultValue={minPrice}
            onChange={handleMinPrice}
            className="form-control filter-input"
            min="0"
          />
          <input
            type="number"
            placeholder="₹ Max Price"
            defaultValue={maxPrice}
            onChange={handleMaxPrice}
            className="form-control filter-input"
            min="0"
          />
        </div>
      </div>

      <div className="row">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product, index) => (
            <div className="col-md-4 mb-4" key={product.id}>
              <div
                className="card text-center h-100 product-card position-relative"
                onClick={() => navigate(`/product/${product.id}`)} // ✅ click anywhere on card
                style={{ cursor: "pointer" }}
              >
                <span className="discount-badge">-{product.discount}%</span>
                {index % 3 === 0 && <span className="badge bg-danger hot-badge">🔥 Hot</span>}
                {index % 3 === 1 && <span className="badge bg-success hot-badge">⭐ Bestseller</span>}
                {index % 3 === 2 && <span className="badge bg-warning text-dark hot-badge">🆕 New</span>}

                <div className="product-img-wrapper">
                  <img src={getImageSrc(product)} alt={product.name} className="card-img-top product-img" />
                </div>

                <div className="card-body">
                  <h5 className="card-title">
                    {product.name.length > 25 ? product.name.slice(0, 25) + "..." : product.name}
                  </h5>
                  <p className="card-text">
                    {product.description ? product.description.slice(0, 80) + "..." : "No description available"}
                  </p>
                  <div className="rating mb-2">
                    {"★".repeat(Math.floor(Math.random() * 2) + 4)}{"☆"}
                    <span className="small text-muted ms-1">(120)</span>
                  </div>
                  <div className="stock-status mb-2">
                    {product.stock > 0 ? (
                      <span className="badge bg-success">Available ({product.stock})</span>
                    ) : (
                      <span className="badge bg-danger">Out of Stock</span>
                    )}
                  </div>
                </div>

                <ul className="list-group list-group-flush">
                  <li className="list-group-item price-tag">
                    <span className="text-danger fw-bold">₹ {product.discountedPrice}</span>{" "}
                    <del className="text-muted">₹ {product.price}</del>
                  </li>
                </ul>

                <div className="card-body d-flex justify-content-center gap-2">
                  <button
                    className="btn btn-cart"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAddToCart(product);
                    }}
                    disabled={product.stock <= 0}
                  >
                    <i className="fas fa-cart-plus me-1"></i> Add
                  </button>
                  <button
                    className="btn btn-buy"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleBuyNow(product);
                    }}
                    disabled={product.stock <= 0}
                  >
                    <i className="fas fa-bolt me-1"></i> Buy
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center mt-5">
            <h5>No products match your filters.</h5>
          </div>
        )}
      </div>

      <div className="d-flex justify-content-center mt-4">
        <button className="btn btn-primary" onClick={() => navigate("/cart")}>
          Go to Cart
        </button>
      </div>
    </div>
  );
};

export default Product;
