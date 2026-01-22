import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./Home.css";

const categories = [
  {
    name: "Men",
    image: "https://tse2.mm.bing.net/th/id/OIP.RgaN6dHvoNAzv4-TGRwf9AHaFO?pid=Api&P=0&h=180"
  },
  {
    name: "Women",
    image: "https://tse2.mm.bing.net/th/id/OIP.SuUmd_qJJSnulgpztReGwgHaFQ?pid=Api&P=0&h=180"
  },
  {
    name: "Kids",
    image: "https://tse4.mm.bing.net/th/id/OIP.1ntQR0KHTfYjl7kDzAdGpAHaE8?pid=Api&P=0&h=180"
  },
  {
    name: "Casual",
    image: "https://tse1.mm.bing.net/th/id/OIP.hSxNb-PXxrinMsEknd-twgHaJQ?pid=Api&P=0&h=180"
  },
  {
    name: "Running",
    image: "https://tse2.mm.bing.net/th/id/OIP.SwIKjtvF3YIAfmV6gEkaLAHaG1?pid=Api&P=0&h=180"
  }
];

function Home() {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3001/products")
      .then(res => {
        
        setFeatured(res.data.slice(0, 6));
      });
  }, []);

  return (
    <div className="home">

      
      <section className="hero">
        <div className="hero-content">
          <h1>Feel the speed & Comfort</h1>
          <p>Desigined to stand out.Built to last</p>
          <Link to="/products" className="hero-btn">Collections</Link>
        </div>
      </section>

      
      <section className="categories">
        <h2>Shop By Category</h2>
        <div className="category-grid">
          {categories.map(cat => (
            <Link
              key={cat.name}
              to={`/products?category=${cat.name}`}
              className="category-card"
              style={{ backgroundImage: `url(${cat.image})` }}
            >
              <div className="overlay">{cat.name}</div>
            </Link>
          ))}
        </div>
      </section>

      
      <section className="featured">
        <h2>Featured Shoes</h2>
        <div className="featured-grid">
          {featured.map(item => (
            <div key={item.id} className="product-card">
              <img src={item.image} alt={item.name} />
              <h4>{item.name}</h4>
              <p>₹{item.price}</p>
              <Link to={`/product/${item.id}`} className="view-btn">
                View Details
              </Link>
            </div>
          ))}
        </div>
      </section>

      
      <section className="promo">
        <h2>Flat 30% OFF</h2>
        <p>On Running & Sports Shoes</p>
        <Link to="/products?category=Running" className="promo-btn">
          Grab Offer
        </Link>
      </section>

    
      <footer className="footer">
        <div>
          <h3>T-REX shoes</h3>
          <p>Your everyday footwear destination</p>
        </div>
        <p>© 2026 Liger Shoes. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default Home;
