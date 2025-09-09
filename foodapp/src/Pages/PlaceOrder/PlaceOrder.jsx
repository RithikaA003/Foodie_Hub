import React, { useState } from 'react';
import './PlaceOrder.css';
import { useNavigate } from 'react-router-dom';

const PlaceOrder = () => {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [street, setStreet] = useState("");
  const [district, setDistrict] = useState("");
  const navigate = useNavigate();

  const submitForm = (e) => {
    e.preventDefault();

    // collect order details
    const orderData = {
      name,
      mobile,
      street,
      district
    };

    // ✅ navigate to order details page with orderData
    navigate("/orderdetails", { state: orderData });
  };

  return (
    <div className="place-order-container">
      <form onSubmit={submitForm}>
        <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
        <input type="text" placeholder="Mobile" value={mobile} onChange={(e) => setMobile(e.target.value)} required />
        <input type="text" placeholder="Street" value={street} onChange={(e) => setStreet(e.target.value)} required />
        <input type="text" placeholder="District" value={district} onChange={(e) => setDistrict(e.target.value)} required />
        <button type="submit">Order</button>
      </form>
    </div>
  );
};

export default PlaceOrder;
