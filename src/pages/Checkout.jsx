import axios from "axios";
import { useContext, useState } from "react";
import { CartContext } from "../context/Cartcontext";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "./Checkout.css";

function Checkout() {
  const { cart, setCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const [address, setAddress] = useState({
    name: "",
    street: "",
    city: "",
    state: "",
    zip: "",
    phone: "",
  });

  const [errors, setErrors] = useState({});

  
  const validate = () => {
    const newErrors = {};
    if (!address.name.trim()) newErrors.name = "Name is required";
    if (!address.street.trim()) newErrors.street = "Street is required";
    if (!address.city.trim()) newErrors.city = "City is required";
    if (!address.state.trim()) newErrors.state = "State is required";
    if (!address.zip.trim()) newErrors.zip = "ZIP code is required";
    if (!/^\d{10}$/.test(address.phone)) newErrors.phone = "Enter a valid 10-digit phone";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const placeOrder = async () => {
    if (!user) {
      alert("Please login to place an order!");
      return;
    }

    if (cart.length === 0) {
      alert("Cart is empty");
      return;
    }

    if (!validate()) {
      return;
    }

    const orderData = {
      userId: user.id,
      items: cart,
      total: totalAmount,
      date: new Date().toLocaleString(),
      address,
    };

    await axios.post("http://localhost:3001/orders", orderData);

    setCart([]);
    localStorage.removeItem("cart");

    alert("Payment Successful! ");
    navigate("/orders");
  };

  if (cart.length === 0) {
    return <h3 className="checkout-empty">Your cart is empty 🛒</h3>;
  }

  return (
    <div className="checkout-page">
      <h2>Checkout</h2>

      <div className="checkout-container">

        
        <div className="checkout-address">
          <h3>Shipping Address</h3>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={address.name}
            onChange={handleChange}
          />
          {errors.name && <span className="error">{errors.name}</span>}

          <input
            type="text"
            name="street"
            placeholder="Street Address"
            value={address.street}
            onChange={handleChange}
          />
          {errors.street && <span className="error">{errors.street}</span>}

          <input
            type="text"
            name="city"
            placeholder="City"
            value={address.city}
            onChange={handleChange}
          />
          {errors.city && <span className="error">{errors.city}</span>}

          <input
            type="text"
            name="state"
            placeholder="State"
            value={address.state}
            onChange={handleChange}
          />
          {errors.state && <span className="error">{errors.state}</span>}

          <input
            type="text"
            name="zip"
            placeholder="ZIP Code"
            value={address.zip}
            onChange={handleChange}
          />
          {errors.zip && <span className="error">{errors.zip}</span>}

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={address.phone}
            onChange={handleChange}
          />
          {errors.phone && <span className="error">{errors.phone}</span>}
        </div>

        
        <div className="checkout-summary">
          <h3>Order Summary</h3>
          {cart.map((item) => (
            <div key={item.id} className="checkout-item">
              <img src={item.image} alt={item.name} />
              <div className="item-info">
                <h4>{item.name}</h4>
                <p>Quantity: {item.quantity}</p>
                <p>Price: ₹{item.price * item.quantity}</p>
              </div>
            </div>
          ))}

          <div className="checkout-total">
            <h3>Total Amount: ₹{totalAmount}</h3>
          </div>

          <button className="pay-btn" onClick={placeOrder}>
            Pay Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
