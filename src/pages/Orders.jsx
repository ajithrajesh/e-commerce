import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import "./Orders.css"; 

function Orders() {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    if (!user) return;
    const res = await axios.get(
      `http://localhost:3001/orders?userId=${user.id}`
    );

    
    setOrders(res.data);
  };

  if (!user) {
    return <h3 className="orders-empty">Please login to see your orders.</h3>;
  }

  if (orders.length === 0) {
    return <h3 className="orders-empty">No orders found </h3>;
  }

  return (
    <div className="orders-page">
      <h2>Your Orders</h2>

      {orders.map((order) => (
        <div key={order.id} className="order-card">
          <div className="order-header">
            <span><b>Date:</b> {order.date}</span>
            <span><b>Total:</b> ₹{order.total}</span>
          </div>

          <div className="order-items">
            {order.items.map((item) => (
              <div key={item.id} className="order-item">
                <img src={item.image} alt={item.name} />
                <div>
                  <h4>{item.name}</h4>
                  <p>Qty: {item.quantity}</p>
                  <p>₹{item.price}</p>
                  
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Orders;
