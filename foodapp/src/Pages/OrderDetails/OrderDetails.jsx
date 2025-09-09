import { useLocation, useNavigate } from "react-router-dom";
import "./OrderDetails.css";

const OrderDetails = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    return (
      <div className="order-details-container">
        <p>Order not found</p>
        <button onClick={() => navigate("/")}>← Back to Home</button>
      </div>
    );
  }

const { name, mobile, street, district, items = [] } = state;
  console.log("Order state:", state); 
  return (
    <div className="order-details-container">
      <h2>Order Details</h2>
      <p><strong>Name:</strong> {name}</p>
      <p><strong>Mobile:</strong> {mobile}</p>
      <p><strong>Address:</strong> {street}, {district}</p>

<h3>🎉 Order Successfully</h3>

      <button onClick={() => navigate("/")}>
        ← Back to Home
      </button>
    </div>
  );
};

export default OrderDetails;
