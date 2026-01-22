import { Link, useNavigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/Cartcontext";
import { WishlistContext } from "../context/WishlistContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faShoppingCart,
  faHeart,
  faUser
} from "@fortawesome/free-solid-svg-icons";
import "./Navbar.css";

function Navbar() {
  const { user, logout } = useContext(AuthContext);
             const { cart } = useContext(CartContext);
          const { wishlist } = useContext(WishlistContext);

  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);
      const [suggestions, setSuggestions] = useState([]);

  const navigate = useNavigate();

  
  useEffect(() => {
    axios.get("http://localhost:3001/products").then((res) => {
      setProducts(res.data);
    });
  }, []);

  
       useEffect(() => {
    if (!search.trim()) {
      setSuggestions([]);
      return;
    }

    const filtered = products.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );

    setSuggestions(filtered.slice(0, 5));
  }, [search, products]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!search.trim()) return;
    navigate(`/products?search=${search}`);
    setSearch("");
    setSuggestions([]);
  };

  return (
    <nav className="navbar-main">
      <div className="navbar-container">

        
        <Link to="/" className="navbar-logo">
          <img
            src="https://tse3.mm.bing.net/th/id/OIP.SWJBLjjBpTO6b2ywfVZstAHaEK"
            alt="Liger Shoes"
          />
          <span>T-REX Shoes</span>
        </Link>

  
        <form className="navbar-search" onSubmit={handleSearch}>
          <div className="search-wrapper">
            <input
              type="text"
              placeholder="Search shoes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {suggestions.length > 0 && (
              <div className="search-suggestions">
                {suggestions.map((item) => (
                  <div
                    key={item.id}
                    className="suggestion-item"
                    onClick={() => {
                      navigate(`/products?search=${item.name}`);
                      setSearch("");
                      setSuggestions([]);
                    }}
                  >
                    {item.name}
                  </div>
                ))}
              </div>
            )}
          </div>

          <button type="submit">Search</button>
        </form>

        
        <div className="navbar-links">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>

          {user && <Link to="/orders">Orders</Link>}

        
          {user && (
            <Link to="/wishlist" className="icon-link">
              <FontAwesomeIcon icon={faHeart} />
              {wishlist.length > 0 && (
                <span className="badge">{wishlist.length}</span>
              )}
            </Link>
          )}

          
          {user && (
            <Link to="/cart" className="icon-link">
              <FontAwesomeIcon icon={faShoppingCart} />
              {cart.length > 0 && (
                <span className="badge">{cart.length}</span>
              )}
            </Link>
          )}

          
          {user && (
            <div className="user-info">
              <FontAwesomeIcon icon={faUser} />
              <span>{user.username || user.email}</span>
            </div>
          )}

          
          {!user && (
            <>
              <Link to="/login" className="nav-btn auth-btn">
                Login
              </Link>
              <Link to="/register" className="nav-btn auth-btn">
                Register
              </Link>
            </>
          )}

          {user && (
            <button onClick={logout} className="logout-btn">
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
