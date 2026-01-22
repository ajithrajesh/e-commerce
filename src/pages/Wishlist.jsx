import { useContext } from "react";
import { WishlistContext } from "../context/WishlistContext";
import { Link } from "react-router-dom";
import "./Wishlist.css";

function Wishlist() {
  const { wishlist, setWishlist } = useContext(WishlistContext);

  const removeItem = (id) => {
    const updated = wishlist.filter(item => item.id !== id);
    setWishlist(updated);
    localStorage.setItem("wishlist", JSON.stringify(updated));
  };

  if (!wishlist || wishlist.length === 0) {
    return <h2 style={{ textAlign: "center" }}>Wishlist is empty </h2>;
  }

  return (
    <div className="wishlist-page">
      <h2>My Wishlist</h2>
      <div className="wishlist-grid">
        {wishlist.map(item => (
          <div key={item.id} className="wishlist-card">
            <img src={item.image} alt={item.name} />
            <h4>{item.name}</h4>
            <p>₹{item.price}</p>
            <button onClick={() => removeItem(item.id)}>Remove</button>
            <Link to={`/product/${item.id}`} className="view-link">
              View
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Wishlist;
