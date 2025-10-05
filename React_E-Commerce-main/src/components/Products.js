// import React, { useState, useEffect, useCallback, useMemo } from "react"; 
// import { useNavigate } from "react-router-dom";
// import { getAllProducts } from "../services/ProductService";
// import Skeleton from "react-loading-skeleton";
// import "react-loading-skeleton/dist/skeleton.css";
// import { useDispatch } from "react-redux";
// import { addCart } from "../redux/action";
// import debounce from "lodash.debounce";

// const Product = () => {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [activeCategory, setActiveCategory] = useState("all");
//   const [searchName, setSearchName] = useState("");
//   const [minPrice, setMinPrice] = useState("");
//   const [maxPrice, setMaxPrice] = useState("");
//   const [error, setError] = useState("");

//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   useEffect(() => {
//     getAllProducts()
//       .then((res) => {
//         if (Array.isArray(res) && res.length > 0) {
//           const productsWithDiscount = res.map((p) => {
//             const discount = Math.floor(Math.random() * 30) + 10;
//             const discountedPrice = parseFloat(
//               (p.price - (p.price * discount) / 100).toFixed(0)
//             );
//             return { ...p, discount, discountedPrice };
//           });
//           setProducts(productsWithDiscount);
//         } else {
//           setError("No products found.");
//         }
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("Error fetching products:", err);
//         setError("Failed to load products.");
//         setLoading(false);
//       });
//   }, []);

//   const filteredProducts = useMemo(() => {
//     let filtered = [...products];
//     if (activeCategory !== "all") {
//       filtered = filtered.filter(
//         (p) => p.category?.toLowerCase() === activeCategory.toLowerCase()
//       );
//     }
//     if (searchName.trim() !== "") {
//       filtered = filtered.filter((p) =>
//         p.name.toLowerCase().includes(searchName.toLowerCase())
//       );
//     }
//     if (minPrice !== "" && !isNaN(minPrice)) {
//       filtered = filtered.filter(
//         (p) => p.discountedPrice >= parseFloat(minPrice)
//       );
//     }
//     if (maxPrice !== "" && !isNaN(maxPrice)) {
//       filtered = filtered.filter(
//         (p) => p.discountedPrice <= parseFloat(maxPrice)
//       );
//     }
//     return filtered;
//   }, [products, activeCategory, searchName, minPrice, maxPrice]);

//   const handleCategory = (category) => setActiveCategory(category);

//   const debouncedSearch = useMemo(
//     () => debounce((value) => setSearchName(value), 300),
//     []
//   );

//   useEffect(() => {
//     return () => {
//       debouncedSearch.cancel();
//     };
//   }, [debouncedSearch]);

//   const handleSearchName = (e) => {
//     debouncedSearch(e.target.value);
//   };

//   const handleAddToCart = (product) => dispatch(addCart(product));
//   const handleBuyNow = useCallback(
//     (product) => {
//       dispatch(addCart(product));
//       navigate("/checkout");
//     },
//     [dispatch, navigate]
//   );

//   const clearFilters = () => {
//     setActiveCategory("all");
//     setSearchName("");
//     setMinPrice("");
//     setMaxPrice("");
//   };

//   const getImageSrc = (product) => {
//     if (!product.productUrl) return "https://via.placeholder.com/250x250";
//     return product.productUrl.startsWith("http")
//       ? product.productUrl
//       : `http://localhost:8080/uploads/${product.productUrl}`;
//   };

//   if (loading) {
//     return (
//       <div className="container my-4">
//         <div className="row">
//           {Array(6)
//             .fill(0)
//             .map((_, idx) => (
//               <div className="col-md-4 mb-4" key={idx}>
//                 <div className="card text-center h-100 p-3">
//                   <Skeleton height={250} />
//                   <Skeleton count={3} className="mt-2" />
//                 </div>
//               </div>
//             ))}
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="container my-5">
//         <div className="alert alert-danger text-center">
//           {error}
//           <button onClick={() => window.location.reload()} className="btn btn-link">
//             Retry
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="container my-5">
//       {/* Internal CSS */}
//       <style>
//         {`
//           .container {
//             margin-top: 30px;
//             margin-bottom: 30px;
//           }

//           .product-card {
//             position: relative;
//             border: 1px solid #e0e0e0;
//             border-radius: 8px;
//             overflow: hidden;
//             box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
//             transition: transform 0.2s ease;
//             background-color: white; /* Changed the background color to white */
//             height: 100%;
//           }

//           .product-card:hover {
//             transform: scale(1.05);
//           }

//           .product-img-wrapper {
//             position: relative;
//             overflow: hidden;
//             height: 250px;
//           }

//           .product-img {
//             width: 100%;
//             height: 100%;
//             object-fit: contain; /* Ensures the image fills the space without stretching */
//           }

//           .discount-badge {
//             position: absolute;
//             top: 10px;
//             right: 10px;
//             background-color: #ff0000;
//             color: white;
//             padding: 5px;
//             border-radius: 5px;
//           }

//           .hot-badge {
//             position: absolute;
//             bottom: 10px;
//             left: 10px;
//             padding: 5px 10px;
//             font-size: 14px;
//             border-radius: 5px;
//             color: white;
//           }

//           .card-body {
//             padding: 15px;
//           }

//           .card-title {
//             font-size: 18px;
//             font-weight: bold;
//             margin-bottom: 10px;
//             white-space: nowrap;
//             overflow: hidden;
//             text-overflow: ellipsis;
//           }

//           .card-text {
//             font-size: 14px;
//             color: #757575;
//             white-space: nowrap;
//             overflow: hidden;
//             text-overflow: ellipsis;
//             height: 50px;
//           }

//           .price-tag {
//             padding: 10px;
//             font-size: 16px;
//           }

//           .text-danger {
//             font-size: 20px;
//             font-weight: bold;
//           }

//           .text-muted {
//             text-decoration: line-through;
//             color: #999;
//           }

//           .card-body .d-flex {
//             justify-content: center;
//             gap: 10px;
//           }

//           .btn-cart, .btn-buy {
//             padding: 8px 15px;
//             font-size: 16px;
//             border: none;
//             border-radius: 5px;
//             cursor: pointer;
//             transition: background-color 0.2s ease;
//             width: 120px;
//           }

//           .btn-cart {
//             background-color: #ff4081;
//             color: white;
//           }

//           .btn-cart:hover {
//             background-color: #e91e63;
//           }

//           .btn-buy {
//             background-color: #4caf50;
//             color: white;
//           }

//           .btn-buy:hover {
//             background-color: #388e3c;
//           }

//           .filter-bar {
//             background-color: white;
//             padding: 15px;
//             box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
//             border-radius: 8px;
//           }

//           .category-filters {
//             margin-bottom: 15px;
//           }

//           .filter-btn {
//             padding: 8px 20px;
//             font-size: 16px;
//             cursor: pointer;
//             border: 1px solid #ccc;
//             border-radius: 5px;
//             transition: background-color 0.2s ease;
//           }

//           .filter-btn:hover {
//             background-color: #f1f1f1;
//           }

//           .filter-btn.active {
//             background-color: #ff4081;
//             color: white;
//           }

//           .filter-input {
//             padding: 8px;
//             margin: 0 10px;
//             width: 200px;
//             border-radius: 5px;
//             border: 1px solid #ccc;
//           }

//           .text-center {
//             text-align: center;
//           }

//           .text-muted {
//             color: #757575;
//           }

//           .mt-4 {
//             margin-top: 20px;
//           }

//           @media (max-width: 768px) {
//             .product-card {
//               margin-bottom: 20px;
//             }

//             .filter-bar {
//               margin-bottom: 20px;
//             }
//           }
//         `}
//       </style>

//       {/* Filter bar */}
//       <div className="filter-bar shadow-sm p-3 mb-4 bg-white rounded-3">
//         <div className="category-filters mb-3 text-center">
//           {["all", "men's clothing", "women's clothing", "jewelery", "electronics"].map((cat) => (
//             <button
//               key={cat}
//               className={`filter-btn mx-2 ${activeCategory === cat ? "active" : ""}`}
//               onClick={() => handleCategory(cat)}
//             >
//               {cat === "all" ? "All Products" : cat.charAt(0).toUpperCase() + cat.slice(1)}
//             </button>
//           ))}
//           <button className="btn btn-secondary ms-2" onClick={clearFilters}>Clear Filters</button>
//         </div>
//         <div className="d-flex justify-content-center flex-wrap gap-2">
//           <input
//             type="text"
//             placeholder="🔍 Search products..."
//             onChange={handleSearchName}
//             className="form-control filter-input"
//             value={searchName}
//           />
//           <input
//             type="number"
//             placeholder="₹ Min Price"
//             value={minPrice}
//             onChange={(e) => setMinPrice(e.target.value)}
//             className="form-control filter-input"
//             min="0"
//           />
//           <input
//             type="number"
//             placeholder="₹ Max Price"
//             value={maxPrice}
//             onChange={(e) => setMaxPrice(e.target.value)}
//             className="form-control filter-input"
//             min="0"
//           />
//         </div>
//       </div>

//       {/* Product grid */}
//       <div className="row">
//         {filteredProducts.length > 0 ? (
//           filteredProducts.map((product, index) => (
//             <div className="col-md-4 mb-4" key={product.id}>
//               <div className="card text-center h-100 product-card position-relative">
//                 <span className="discount-badge">-{product.discount}%</span>
//                 {index % 3 === 0 && <span className="badge bg-danger hot-badge">🔥 Hot</span>}
//                 {index % 3 === 1 && <span className="badge bg-success hot-badge">⭐ Bestseller</span>}
//                 {index % 3 === 2 && <span className="badge bg-warning text-dark hot-badge">🆕 New</span>}

//                 <div className="product-img-wrapper">
//                   <img
//                     src={getImageSrc(product)}
//                     alt={product.name}
//                     className="card-img-top product-img"
//                   />
//                 </div>

//                 <div className="card-body">
//                   <h5 className="card-title">
//                     {product.name.length > 25 ? product.name.slice(0, 25) + "..." : product.name}
//                   </h5>
//                   <p className="card-text">
//                     {product.description
//                       ? product.description.slice(0, 80) + "..."
//                       : "No description available"}
//                   </p>
//                   <div className="rating mb-2">
//                     {"★".repeat(Math.floor(Math.random() * 2) + 4)}{"☆"}
//                     <span className="small text-muted ms-1">(120)</span>
//                   </div>
//                 </div>

//                 <ul className="list-group list-group-flush">
//                   <li className="list-group-item price-tag">
//                     <span className="text-danger fw-bold">₹ {product.discountedPrice}</span>{" "}
//                     <del className="text-muted">₹ {product.price}</del>
//                   </li>
//                 </ul>

//                 <div className="card-body d-flex justify-content-center gap-2">
//                   <button className="btn btn-cart" onClick={() => handleAddToCart(product)}>
//                     <i className="fas fa-cart-plus me-1"></i> Add
//                   </button>
//                   <button
//                     className="btn btn-buy"
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       handleBuyNow(product);
//                     }}
//                   >
//                     <i className="fas fa-bolt me-1"></i> Buy
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))
//         ) : (
//           <p className="text-center mt-4">No products found!</p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Product;
