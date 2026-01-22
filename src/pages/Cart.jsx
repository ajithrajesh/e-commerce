import { useContext, useEffect } from "react";
import { CartContext } from "../context/Cartcontext";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

function Cart() {
  const { cart, setCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  
  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  const increaseQty = (id) => {
    const updatedCart = cart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
    setCart(updatedCart);
  };

  const decreaseQty = (id) => {
    const updatedCart = cart.map((item) =>
      item.id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    );
    setCart(updatedCart);
  };

  const removeItem = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
  };

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return <h3 className="empty-cart">Your cart is empty </h3>;
  }

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>

      <div className="cart-items">
        {cart.map((item) => (
          <div className="cart-card" key={item.id}>
            <img src={item.image} alt={item.name} />

            <div className="cart-info">
              <h3>{item.name}</h3>
              <p>Price: ₹{item.price}</p>

              <div className="cart-actions">
                <button onClick={() => decreaseQty(item.id)}>-</button>
                <span>{item.quantity}</span>
        <button onClick={() => increaseQty(item.id)}>+</button>
                <button onClick={() => removeItem(item.id)}>Remove</button>
         </div>
            </div>
          </div>
        ))}
      </div>

      <h3 className="cart-total">Total: ₹{totalPrice}</h3>

      <button className="checkout-btn" onClick={() => navigate("/Checkout")}>
        Proceed to Checkout
      </button>
    </div>
  );
}

export default Cart;
