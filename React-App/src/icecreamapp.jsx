import React, { useState } from "react";

export default function Icecreamapp() {
  const prices = {
    flavors: {
      vanilla: 50,
      chocolate: 60,
      strawberry: 55,
      "mint-chip": 65,
    },
    toppings: {
      none: 0,
      sprinkles: 10,
      fudge: 15,
      nuts: 20,
    },
  };

  const [orderData, setOrderData] = useState({
    flavor: "vanilla",
    quantity: 1,
    topping: "none",
    name: "",
    phone: "",
  });

  const totalPrice =
    (prices.flavors[orderData.flavor] + prices.toppings[orderData.topping]) *
    orderData.quantity;

  const handleChange = (e) => {
    const value = e.target.type === "number" ? parseInt(e.target.value) : e.target.value;
    setOrderData({ ...orderData, [e.target.name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (orderData.quantity <= 0) {
      alert("Please order at least one ice cream!");
      return;
    }

    console.log("Ice Cream Order:", orderData, "Total Price:", totalPrice);

    alert(
      ` Order Placed!\n\n Name: ${orderData.name}\n Phone: ${orderData.phone}\n Quantity: ${orderData.quantity}\nFlavor: ${orderData.flavor}\nTopping: ${orderData.topping}\n Total: ₹${totalPrice}\n\n${
        orderData.quantity > 5 ? " Free Delivery Applied!" : " Delivery Charges Apply"
      }`
    );

    setOrderData({
      flavor: "vanilla",
      quantity: 1,
      topping: "none",
      name: "",
      phone: "",
    });
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        backgroundColor: "#f4f4f4",
      }}
    >
      <div
        style={{
          backgroundColor: "#ffffff",
          padding: "30px",
          borderRadius: "14px",
          boxShadow: "0 6px 15px rgba(0,0,0,0.15)",
          width: "360px",
          textAlign: "center",
        }}
      >
        <h1 style={{ color: "#FF6347", fontWeight: "bold", marginBottom: "10px" }}>
           Ice Cream Order App 
        </h1>
        <p style={{ color: "#555", fontWeight: "500", marginBottom: "20px" }}>
          Build your order & get <b>FREE Delivery</b> if you order more than 5 ice creams!
        </p>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "12px", textAlign: "left" }}>
            <label style={{ fontWeight: "bold", color: "#333" }}>Flavor:</label>
            <select
              name="flavor"
              value={orderData.flavor}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "8px",
                fontWeight: "bold",
                border: "1px solid #ccc",
                borderRadius: "6px",
              }}
            >
              <option value="vanilla">Vanilla (₹50)</option>
              <option value="chocolate">Chocolate (₹60)</option>
              <option value="strawberry">Strawberry (₹55)</option>
              <option value="mint-chip">Mint Chip (₹65)</option>
            </select>
          </div>

          <div style={{ marginBottom: "12px", textAlign: "left" }}>
            <label style={{ fontWeight: "bold", color: "#333" }}>Number of Ice Creams:</label>
            <input
              type="number"
              name="quantity"
              min="1"
              max="20"
              value={orderData.quantity}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "8px",
                fontWeight: "bold",
                border: "1px solid #ccc",
                borderRadius: "6px",
              }}
            />
          </div>

          <div style={{ marginBottom: "12px", textAlign: "left" }}>
            <label style={{ fontWeight: "bold", color: "#333" }}>Topping:</label>
            <select
              name="topping"
              value={orderData.topping}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "8px",
                fontWeight: "bold",
                border: "1px solid #ccc",
                borderRadius: "6px",
              }}
            >
              <option value="none">No Topping (₹0)</option>
              <option value="sprinkles">Sprinkles (₹10)</option>
              <option value="fudge">Chocolate Fudge (₹15)</option>
              <option value="nuts">Crushed Nuts (₹20)</option>
            </select>
          </div>

          <div style={{ marginBottom: "12px", textAlign: "left" }}>
            <label style={{ fontWeight: "bold", color: "#333" }}>Name:</label>
            <input
              type="text"
              name="name"
              value={orderData.name}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "8px",
                fontWeight: "bold",
                border: "1px solid #ccc",
                borderRadius: "6px",
              }}
            />
          </div>

          <div style={{ marginBottom: "18px", textAlign: "left" }}>
            <label style={{ fontWeight: "bold", color: "#333" }}>Phone:</label>
            <input
              type="tel"
              name="phone"
              value={orderData.phone}
              onChange={handleChange}
              pattern="[0-9]{10}"
              placeholder="Enter 10-digit number"
              required
              style={{
                width: "100%",
                padding: "8px",
                fontWeight: "bold",
                border: "1px solid #ccc",
                borderRadius: "6px",
              }}
            />
          </div>

          <p
            style={{
              fontWeight: "bold",
              fontSize: "18px",
              color: "#2E8B57",
              marginBottom: "15px",
            }}
          >
             Total Price: ₹{totalPrice}
          </p>

          {orderData.quantity > 5 && (
            <p style={{ color: "#FF4500", fontWeight: "bold", marginBottom: "10px" }}>
               You get FREE Delivery!
            </p>
          )}

          <button
            type="submit"
            style={{
              backgroundColor: "#FF6347",
              color: "white",
              padding: "10px 15px",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "16px",
              width: "100%",
              transition: "0.3s",
              boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#ff4500")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#FF6347")}
          >
             Place Order
          </button>
        </form>
      </div>
    </div>
  );
}
