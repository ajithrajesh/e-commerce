import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/Cartcontext";
import { WishlistContext } from "../context/WishlistContext";
import "./ProductDetails.css";


function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { user } = useContext(AuthContext);
  const { cart, setCart } = useContext(CartContext);
  const { wishlist, setWishlist } = useContext(WishlistContext);

  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    const res = await axios.get(`http://localhost:3001/products/${id}`);
    setProduct(res.data);

    
    const cartItem = cart.find(item => item.id === res.data.id);
    if (cartItem) {
      setQty(cartItem.quantity);
    }
  };

  
  const addToCart = () => {
    if (!user) {
      navigate("/login");
      return;
    }

    let updatedCart;
    const existing = cart.find(item => item.id === product.id);

    if (existing) {
      updatedCart = cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: qty }
          : item
      );
    } else {
      updatedCart = [...cart, { ...product, quantity: qty }];
    }

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    alert("Cart updated ");
    
  };

  
  const increaseQty = () => setQty(qty + 1);
  const decreaseQty = () => qty > 1 && setQty(qty - 1);


  const addToWishlist = () => {
    if (!user) {
      navigate("/login");
      return;
    }

    const exists = wishlist.find(item => item.id === product.id);
    if (exists) {
      alert("Already in wishlist ");
      return;
    }

    const updatedWishlist = [...wishlist, product];
    setWishlist(updatedWishlist);
    localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
    alert("Added to wishlist ");
  };

  if (!product) return <h3 className="text-center">Loading...</h3>;

  return (
    <div className="product-details-page">
      <div className="product-details-card">

        <img src={product.image} alt={product.name} />

        <div className="details-content">
          <h2>{product.name}</h2>
          <p className="brand">{product.brand}</p>
          <p className="desc">{product.description}</p>
          <h3>₹{product.price}</h3>

          
          <div className="qty-box">
            <button onClick={decreaseQty}>−</button>
            <span>{qty}</span>
            <button onClick={increaseQty}>+</button>
          </div>

    
          <div className="action-buttons">
            <button className="add-cart-btn" onClick={addToCart}>
              Add to Cart
            </button>

            <button className="wishlist-btn" onClick={addToWishlist}>
              Wishlist 
            </button>
          </div>

          
          <button
            className="go-cart-btn"
            onClick={() => navigate("/cart")}
          >
            Go to Cart 
          </button>
        </div>

      </div>
    </div>
  );
}

export default ProductDetails;
