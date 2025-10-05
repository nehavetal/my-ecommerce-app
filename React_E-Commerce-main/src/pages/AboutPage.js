import React from "react";
import { Footer, Navbar } from "../components/Index";
import { FaTshirt, FaFemale, FaGem, FaLaptop } from "react-icons/fa";

const AboutPage = () => {
  const styles = {
    container: {
      minHeight: "100vh",
      width: "100%",
      background: "linear-gradient(135deg, #f9eafdff, #f1e5fc)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "flex-start",
      padding: "3rem 1rem",
      boxSizing: "border-box",
    },
    sectionCard: {
      background: "#fff",
      maxWidth: "1000px",
      width: "100%",
      borderRadius: "20px",
      padding: "2rem",
      boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
      marginBottom: "2rem",
    },
    productImage: {
      height: "160px",
      objectFit: "cover",
    },
    productTitle: {
      fontWeight: "600",
      marginTop: "0.5rem",
    },
  };

  const products = [
    {
      name: "Men's Clothing",
      img: "https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=600",
      icon: <FaTshirt />,
    },
    {
      name: "Women's Clothing",
      img: "https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=600",
      icon: <FaFemale />,
    },
    {
      name: "Jewelry",
      img: "https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg?auto=compress&cs=tinysrgb&w=600",
      icon: <FaGem />,
    },
    {
      name: "Electronics",
      img: "https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=600",
      icon: <FaLaptop />,
    },
  ];

  return (
    <>
      <style>{`
        /* Animations */
        .about-container { animation: fadeIn 1s ease-in-out; }
        .section-card { animation: slideUp 1.2s ease-in-out; }
        .about-text { animation: fadeText 2s ease-in-out; }

        /* Heading underline animation */
        h1, h2 {
          position: relative;
          display: inline-block;
        }
        h1::after, h2::after {
          content: "";
          position: absolute;
          left: 50%;
          bottom: -6px;
          width: 0;
          height: 3px;
          background: #6f42c1;
          transition: all 0.5s ease;
          transform: translateX(-50%);
        }
        h1:hover::after, h2:hover::after {
          width: 60%;
        }

        /* Product cards */
        .product-card {
          border-radius: 15px;
          overflow: hidden;
          background: #fff;
          box-shadow: 0 6px 15px rgba(0,0,0,0.1);
          text-align: center;
          transform: translateY(20px);
          opacity: 0;
          animation: fadeUp 0.8s forwards;
          cursor: pointer;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .product-card:nth-child(1) { animation-delay: 0.2s; }
        .product-card:nth-child(2) { animation-delay: 0.4s; }
        .product-card:nth-child(3) { animation-delay: 0.6s; }
        .product-card:nth-child(4) { animation-delay: 0.8s; }

        /* Hover effects */
        .product-card:hover {
          transform: translateY(-10px) scale(1.05);
          box-shadow: 0 12px 28px rgba(0,0,0,0.25);
        }
        .product-card img {
          transition: transform 0.5s ease;
        }
        .product-card:hover img {
          transform: scale(1.1) rotate(-1deg);
        }

        /* Icons */
        .product-icon {
          font-size: 2rem;
          color: #6f42c1;
          margin-bottom: 0.5rem;
          transition: transform 0.3s ease, color 0.3s ease;
          display: inline-block;
        }
        .product-card:hover .product-icon {
          transform: scale(1.2);
          color: #ff6a00;
        }

        /* Keyframes */
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeUp { to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeText { from { opacity: 0; } to { opacity: 1; } }
      `}</style>

      <Navbar />
      <div style={styles.container} className="about-container">
        <div style={styles.sectionCard} className="section-card">
          <h1 className="text-center mb-3">About Us</h1>
          <hr />
          <p className="lead text-center about-text">
            Welcome to <strong>ShopEase</strong>, your trusted online shopping
            destination. We believe shopping should be easy, affordable, and
            enjoyable for everyone. Our store brings you the latest trends in{" "}
            <b>fashion, jewelry, electronics, and lifestyle products</b>.
            <br />
            <br />
            Since our launch, we’ve been committed to delivering high-quality
            products at competitive prices, along with a smooth and secure
            shopping experience. Our mission is simple:{" "}
            <i>to provide products you’ll love, backed by customer service you
            can trust.</i>
            <br />
            <br />
            With fast shipping, secure payments, and a hassle-free return
            policy, ShopEase is here to make online shopping simple,
            reliable, and fun.
          </p>
        </div>

        <h2 className="text-center py-4">Our Products</h2>
        <div className="d-flex flex-wrap justify-content-center gap-4">
          {products.map((product, idx) => (
            <div key={idx} style={{ width: "220px" }} className="product-card">
              <img
                src={product.img}
                alt={product.name}
                style={styles.productImage}
                className="img-fluid"
                loading="lazy"
              />
              <div className="p-3">
                <div className="product-icon">{product.icon}</div>
                <h5 style={styles.productTitle}>{product.name}</h5>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default AboutPage;
