import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Navbar, Footer } from "../components/Index";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);

  const [sizes, setSizes] = useState([]);
  const [colors, setColors] = useState([]);
  const [specs, setSpecs] = useState([]);

  const productDetailsMap = {
  1: { category: "Men's Clothing", name: "Premium leather jacket for men", type: "Leather Jacket", sizes: ["S", "M", "L", "XL"], colors: ["#000000", "#3D2B1F"], specs: ["Material: Genuine Leather", "Lining: Polyester", "Features: Zipper Closure", "Fit: Slim Fit"] },
  2: { category: "Women's Clothing", name: "Stylish summer dress", type: "Summer Dress", sizes: ["S", "M", "L"], colors: ["#FF69B4", "#FFD700"], specs: ["Fabric: Cotton Blend", "Breathable", "Fit: A-line", "Machine washable"] },
  3: { category: "Jewelery", name: "Elegant gold necklace", type: "Gold Necklace", sizes: ["One Size"], colors: ["#FFD700"], specs: ["Material: 14k Yellow Gold", "Length: 18\"", "Clasp: Lobster Claw", "Weight: 5g"] },
  4: { category: "Electronics", name: "Latest model smartphone", type: "Smartphone X1", sizes: [], colors: ["#000000", "#White"], specs: ["Screen: 6.1\" OLED", "Storage: 128GB", "Camera: 12MP", "Battery: 3500mAh", "Processor: A15 Bionic"] },
  5: { category: "Men's Clothing", name: "Casual cotton t-shirt", type: "Men's T-Shirt", sizes: ["S", "M", "L", "XL"], colors: ["#FFFFFF", "#000000"], specs: ["Material: 100% Cotton", "Fit: Regular", "Machine washable", "Neckline: Crew"] },
  6: { category: "Jewelery", name: "Elegant gold necklace", type: "Diamond Necklace", sizes: ["One Size"], colors: ["#FFD700"], specs: ["Material: 18k White Gold", "Diamond Weight: 0.3 carats", "Clasp: Secure Lobster Claw", "Chain Length: 16\""] },
  7: { category: "Electronics", name: "High-quality sound earbuds", type: "Wireless Earbuds", sizes: [], colors: ["#000000", "#FF4500"], specs: ["Battery: 5h Playtime", "Noise Cancellation", "Bluetooth: V5.2", "Water-resistant IPX4"] },
  8: { category: "Women's Clothing", name: "Trendy leather handbag", type: "Women's Handbag", sizes: ["One Size"], colors: ["#000000", "#A52A2A"], specs: ["Material: Genuine Leather", "Closure: Magnetic", "Dimensions: 10\" x 7\" x 4\"", "Adjustable Strap"] },
  9: { category: "Jewelery", name: "Elegant silver ring", type: "Silver Ring", sizes: ["6", "7", "8", "9"], colors: ["#C0C0C0"], specs: ["Material: 925 Sterling Silver", "Stone: CZ", "Band Width: 3mm", "Hypoallergenic"] },
  10: { category: "Electronics", name: "High-performance laptop", type: "Laptop Pro", sizes: [], colors: ["#000000", "#Silver"], specs: ["Processor: Intel i7", "RAM: 16GB", "Storage: 512GB SSD", "Display: 15\" 4K"] },
  11: { category: "Men's Clothing", name: "Comfortable denim jeans", type: "Men's Jeans", sizes: ["S", "M", "L", "XL"], colors: ["#1E90FF", "#000000"], specs: ["Material: 100% Cotton", "Fit: Regular", "Wash: Light Distressed", "Pockets: 5"] },
  12: { category: "Electronics", name: "High-performance Mobile", type: "iPhone", sizes: [], colors: ["#Space Gray", "#Silver"], specs: ["Storage: 128GB", "Camera: 12MP", "Battery: 3100mAh", "Chip: A14 Bionic"] },
  13: { category: "Electronics", name: "Feature-rich smartwatch", type: "Smartwatch", sizes: [], colors: ["#Black", "#Silver"], specs: ["Display: 1.4\" AMOLED", "Battery: 48h", "Sensors: Heart Rate, GPS", "Waterproof: 50m"] },
  14: { category: "Women's Clothing", name: "Elegant casual blouse", type: "Women's Top", sizes: ["S", "M", "L"], colors: ["#FFD700", "#C0C0C0"], specs: ["Fabric: 100% Silk", "Fit: Loose", "Machine washable", "Neckline: V-neck"] },
  15: { category: "Jewelery", name: "Shiny diamond earrings", type: "Diamond Earrings", sizes: ["One Size"], colors: ["#FFFFFF"], specs: ["Material: 18k White Gold", "Diamond Weight: 0.75 carats", "Ideal for Special Occasions", "Secure Backing"] },
  16: { category: "Electronics", name: "Portable high-quality speaker", type: "Bluetooth Speaker", sizes: [], colors: ["#000000", "#FF4500"], specs: ["Battery: 20h", "Bluetooth: V5.0", "Waterproof", "360° Sound"] },
  17: { category: "Men's Clothing", name: "Formal cotton shirt", type: "Men's Shirt", sizes: ["S", "M", "L", "XL"], colors: ["#FFF", "#B0E0E6"], specs: ["Material: 100% Cotton", "Fit: Slim", "Machine washable", "Collar: Button-down"] },
  18: { category: "Women's Clothing", name: "Casual summer skirt", type: "Women's Skirt", sizes: ["S", "M", "L"], colors: ["#FFD700", "#FF69B4"], specs: ["Fabric: Linen", "Elastic waistband", "Lightweight", "Breathable"] },
  19: { category: "Electronics", name: "Ultra HD Smart TV", type: "4K Television", sizes: [], colors: ["#000000"], specs: ["Screen Size: 55\"", "Resolution: 4K Ultra HD", "HDR: Yes", "Smart Features: Netflix, Hulu"] },
  20: { category: "Men's Clothing", name: "Comfortable running shoes", type: "Men's Shoes", sizes: ["S", "M", "L"], colors: ["#000000", "#FF4500"], specs: ["Material: Mesh", "Cushioning: Memory Foam", "Non-slip Sole", "Weight: 250g"] },
  21: { category: "Jewelery", name: "Elegant silver necklace", type: "Women's Necklace", sizes: ["One Size"], colors: ["#C0C0C0"], specs: ["Material: Sterling Silver", "Pendant: Swarovski Crystal", "Chain Length: 18\""] },
  22: { category: "Electronics", name: "Latest generation gaming console", type: "Gaming Console", sizes: [], colors: ["#000", "#White"], specs: ["Processor: 8-core", "Storage: 1TB", "Resolution: 4K", "Games Supported: PlayStation 5"] },
  23: { category: "Men's Clothing", name: "Casual summer shorts", type: "Men's Shorts", sizes: ["S", "M", "L"], colors: ["#000000", "#8A2BE2"], specs: ["Material: 100% Cotton", "Elastic waistband", "Breathable", "Pockets: 2"] },
  24: { category: "Women's Clothing", name: "Comfortable summer sandals", type: "Women's Sandals", sizes: ["S", "M", "L"], colors: ["#FFD700", "#FFF"], specs: ["Material: Synthetic", "Anti-slip sole", "Strap Style: Adjustable"] },
  25: { category: "Electronics", name: "High-resolution camera", type: "Digital Camera", sizes: [], colors: ["#000", "#FF4500"], specs: ["Resolution: 24MP", "Zoom: 10x Optical", "Video: 4K", "Connectivity: Wi-Fi, Bluetooth"] },
  26: { category: "Men's Clothing", name: "Waterproof jacket", type: "Men's Jacket", sizes: ["M", "L", "XL"], colors: ["#000", "#808080"], specs: ["Waterproof: 5000mm", "Breathable", "Windproof", "Lightweight"] },
  27: { category: "Jewelery", name: "Stylish earrings", type: "Women's Earrings", sizes: ["One Size"], colors: ["#FFD700", "#C0C0C0"], specs: ["Material: Gold Plated", "Hypoallergenic", "For Casual & Formal Wear"] },
  28: { category: "Electronics", name: "High-performance tablet", type: "Tablet Pro", sizes: [], colors: ["#Silver", "#Black"], specs: ["Display: 12.9\"", "Storage: 256GB", "Processor: M1", "Battery Life: 10h"] },
  29: { category: "Men's Clothing", name: "Premium leather belt", type: "Men's Belt", sizes: ["30", "32", "34", "36", "38"], colors: ["#000000", "#3D2B1F"], specs: ["Material: Full-Grain Leather", "Buckle: Brass", "Width: 1.5\""] },
  30: { category: "Women's Clothing", name: "Elegant wristwatch", type: "Women's Watch", sizes: ["One Size"], colors: ["#000000", "#FFD700"], specs: ["Material: Stainless Steel", "Battery: 3 Years", "Water Resistance: 30m", "Strap: Adjustable"] },
  31: { category: "Women's Clothing", name: "Lightweight sun hat for summer outings", type: "Women's Summer Hat", sizes: ["One Size"], colors: ["#FFD700"], specs: ["Material: Straw", "Dimensions: 10\" x 10\"", "UV Protection", "Adjustable"] },
  32: { category: "Jewelery", name: "Elegant ring with sparkling diamonds", type: "Diamond Studded Ring", sizes: ["6", "7", "8", "9"], colors: ["#FFD700"], specs: ["Material: 18k Yellow Gold", "Diamond Weight: 0.5 carats", "Stone Cut: Round", "Perfect for Engagement"] },
  33: { category: "Electronics", name: "Ergonomic wireless mouse with long battery life", type: "Wireless Mouse", sizes: [], colors: ["#000", "#C0C0C0"], specs: ["Battery: 1 Year", "Ergonomic Design", "Connectivity: Bluetooth", "DPI: Adjustable"] },
  34: { category: "Men's Clothing", name: "Lightweight and breathable jacket for sports", type: "Men's Sports Jacket", sizes: ["M", "L", "XL"], colors: ["#000", "#FF4500"], specs: ["Material: Polyester", "Breathable", "Fit: Regular", "Windproof"] },
  35: { category: "Women's Clothing", name: "Chic clutch bag perfect for parties", type: "Women's Evening Clutch", sizes: ["One Size"], colors: ["#000000", "#C0C0C0"], specs: ["Material: Satin", "Dimensions: 8\" x 4\"", "Closure: Magnetic", "Perfect for Formal Events"] },
  36: { category: "Jewelery", name: "Classic gold hoops for everyday elegance", type: "Gold Hoop Earrings", sizes: ["One Size"], colors: ["#FFD700"], specs: ["Material: 14k Gold", "Diameter: 2\""] },
  37: { category: "Electronics", name: "High-capacity portable charger for devices", type: "Portable Power Bank", sizes: [], colors: ["#000", "#FF4500"], specs: ["Capacity: 10000mAh", "Input: Type-C", "Output: 2x USB-A", "Fast Charging"] },
  38: { category: "Men's Clothing", name: "Soft cotton shirt ideal for casual wear", type: "Men's Casual Shirt", sizes: ["M", "L", "XL"], colors: ["#FFFFFF", "#A52A2A"], specs: ["Material: Cotton", "Fit: Regular", "Machine washable"] },
  39: { category: "Women's Clothing", name: "Comfortable and flexible yoga leggings", type: "Women's Yoga Pants", sizes: ["S", "M", "L"], colors: ["#000000", "#FF4500"], specs: ["Material: Spandex", "High Waist", "Breathable", "Machine washable"] },
  40: { category: "Jewelery", name: "Delicate necklace with blue sapphire stone", type: "Sapphire Pendant Necklace", sizes: ["One Size"], colors: ["#0000FF"], specs: ["Material: 14k White Gold", "Stone: Sapphire", "Chain Length: 18\"", "Perfect for Gift"] },
  41: { category: "Electronics", name: "Noise-isolating over-ear Bluetooth headphones", type: "Bluetooth Headphones", sizes: [], colors: ["#000", "#FF4500"], specs: ["Battery: 30h", "Noise Cancellation", "Bluetooth: V5.0", "Foldable Design"] },
  42: { category: "Men's Clothing", name: "Lightweight and durable shoes for running", type: "Men's Running Shoes", sizes: ["S", "M", "L"], colors: ["#FF4500", "#000"], specs: ["Material: Mesh", "Non-slip Sole", "Lightweight Cushioning"] },
  43: { category: "Women's Clothing", name: "Trendy denim jacket for casual styling", type: "Women's Denim Jacket", sizes: ["S", "M", "L"], colors: ["#0000FF", "#C0C0C0"], specs: ["Material: Denim", "Fit: Regular", "Breathable"] },
  44: { category: "Jewelery", name: "Elegant pearl earrings for formal occasions", type: "Pearl Stud Earrings", sizes: ["One Size"], colors: ["#FFFFFF"], specs: ["Material: 14k Yellow Gold", "Pearl Size: 6mm", "Perfect for Weddings"] },
  45: { category: "Electronics", name: "Voice-controlled assistant for smart home devices", type: "Smart Home Assistant", sizes: [], colors: ["#000", "#FFF"], specs: ["Voice Command Support", "Connectivity: Wi-Fi", "Compatible with Alexa and Google Assistant"] },
  46: { category: "Men's Clothing", name: "Classic tailored blazer for office and events", type: "Men's Formal Blazer", sizes: ["M", "L", "XL"], colors: ["#000", "#808080"], specs: ["Material: Wool", "Fit: Slim", "Lining: Satin"] },
  47: { category: "Women's Clothing", name: "Soft and stylish scarf for all seasons", type: "Women's Scarf", sizes: ["One Size"], colors: ["#C0C0C0", "#FF4500"], specs: ["Material: Wool", "Dimensions: 70\" x 30\"", "Fringe Edges"] },
  48: { category: "Jewelery", name: "Delicate bracelet with ruby gemstones", type: "Ruby Bracelet", sizes: ["One Size"], colors: ["#FF0000"], specs: ["Material: 14k Rose Gold", "Gemstone Weight: 2.5 carats", "Perfect for Formal Wear"] },
  49: { category: "Electronics", name: "Waterproof action camera with 4K recording", type: "Action Camera", sizes: [], colors: ["#000", "#FF4500"], specs: ["Resolution: 4K", "Waterproof Depth: 40m", "Image Stabilization", "Wide Angle Lens"] },
  50: { category: "Men's Clothing", name: "Stylish slim-fit denim jeans with stretch comfort", type: "Men's Slim Fit Jeans", sizes: ["S", "M", "L"], colors: ["#000", "#1E90FF"], specs: ["Material: 98% Cotton, 2% Spandex", "Slim Fit", "Machine washable"] },
  51: { category: "Women's Clothing", name: "Luxurious lightweight silk scarf with elegant patterns", type: "Women's Silk Scarf", sizes: ["One Size"], colors: ["#FFD700"], specs: ["Material: 100% Silk", "Dimensions: 70\" x 25\"", "Hand wash only"] }
};


  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await axios.get(`http://localhost:8080/api/products/getById/${id}`);
        const prod = res.data;

        if (!prod || !prod.id) {
          setError("Product not found.");
          setLoading(false);
          return;
        }

        setProduct(prod);

        const prodDetails = productDetailsMap[prod.id] || {sizes: [], colors: [], specs: []};
        setSizes(prodDetails.sizes);
        setColors(prodDetails.colors);
        setSpecs(prodDetails.specs);

      } catch (err) {
        setError("Failed to fetch product.");
        toast.error("Error fetching product details.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if ((sizes.length && !selectedSize) || (colors.length && !selectedColor)) {
      toast.error("Select size and color.");
      return;
    }
    toast.success("Added to cart!");
  };

  const handleBuyNow = () => {
    if ((sizes.length && !selectedSize) || (colors.length && !selectedColor)) {
      toast.error("Select size and color.");
      return;
    }
    navigate(`/checkout/${product.id}`, { state: { product, selectedSize, selectedColor } });
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <>
      <Navbar />
      <main className="product-detail-main">
        <div className="product-container">
          <div className="image-section">
            <img src={product.productUrl} alt={product.name} className="product-image" />
          </div>
          <div className="info-section">
            <h2 className="product-title">{product.name}</h2>
            <p className="product-description">{product.description}</p>
            <p className="product-price"><strong>Price:</strong> ₹{product.price}</p>

            {sizes.length > 0 && (
              <div className="size-selection">
                <h5>Select Size:</h5>
                <div className="size-options">
                  {sizes.map(size => (
                    <span key={size} className={`size-box ${selectedSize === size ? "selected" : ""}`} onClick={() => setSelectedSize(size)}>
                      {size}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {colors.length > 0 && (
              <div className="color-selection">
                <h5>Select Color:</h5>
                <div className="color-options">
                  {colors.map(color => (
                    <span key={color} className={`color-circle ${selectedColor === color ? "selected" : ""}`}
                      style={{ backgroundColor: color }}
                      onClick={() => setSelectedColor(color)}
                    />
                  ))}
                </div>
              </div>
            )}

            {specs.length > 0 && (
              <div className="spec-section">
                <h5>Specifications:</h5>
                <ul>
                  {specs.map((spec, idx) => <li key={idx}>{spec}</li>)}
                </ul>
              </div>
            )}

            <div className="action-buttons">
              <button onClick={handleAddToCart} className="btn btn-primary">Add to Cart</button>
              <button onClick={handleBuyNow} className="btn btn-success">Buy Now</button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <ToastContainer />

      <style jsx>{`
        .product-detail-main {
          min-height: 80vh;
          padding: 3rem 1rem;
          background: #f9f3fb;
        }
        .product-container {
          display: flex;
          flex-wrap: wrap;
          max-width: 1000px;
          margin: 0 auto;
          background: #fff;
          border-radius: 20px;
          box-shadow: 0 8px 20px rgba(0,0,0,0.15);
          padding: 2rem;
        }
        .image-section {
          flex: 1 1 300px;
          display: flex;
          justify-content: center;
          align-items: center;
          margin-bottom: 1rem;
        }
        .product-image {
          width: 100%;
          max-width: 350px;
          height: auto;
          object-fit: contain;
          border-radius: 15px;
        }
        .info-section {
          flex: 1 1 300px;
          padding: 1rem;
        }
        .product-title {
          font-size: 1.8rem;
          margin-bottom: 0.5rem;
        }
        .product-description {
          font-size: 1rem;
          margin-bottom: 1rem;
        }
        .product-price {
          font-size: 1.2rem;
          margin-bottom: 1rem;
          color: #333;
        }
        .size-options {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-bottom: 1rem;
        }
        .size-box {
          padding: 5px 12px;
          border: 1px solid #ccc;
          border-radius: 6px;
          cursor: pointer;
          transition: 0.3s;
        }
        .size-box.selected {
          background-color: #0275d8;
          color: white;
          border-color: #0275d8;
        }
        .color-options {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-bottom: 1rem;
        }
        .color-circle {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          border: 1px solid #ccc;
          cursor: pointer;
          transition: 0.3s;
        }
        .color-circle.selected {
          border: 2px solid #0275d8;
        }
        .spec-section ul {
          padding-left: 20px;
          margin-bottom: 1rem;
        }
        .action-buttons {
          display: flex;
          gap: 15px;
          flex-wrap: wrap;
        }
        .btn {
          padding: 10px 20px;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          font-size: 1rem;
        }
        .btn-primary {
          background-color: #0275d8;
          color: white;
        }
        .btn-primary:hover {
          background-color: #025aa5;
        }
        .btn-success {
          background-color: #5cb85c;
          color: white;
        }
        .btn-success:hover {
          background-color: #449d44;
        }
        @media (max-width: 768px) {
          .product-container {
            flex-direction: column;
            align-items: center;
          }
        }
      `}</style>
    </>
  );
};

export default ProductDetail;
