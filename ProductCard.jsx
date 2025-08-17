import React from "react";
import "./App.css";

function ProductCard({ image, name, price, description }) {
  const handleBuyNow = () => {
    console.log(`You clicked Buy Now for: ${name}`);
  };

  return (
    <div className="card">
      <img src={image} alt={name} className="card-image" />
      <h2 className="card-name">{name}</h2>
      <p className="card-price">₱{price}</p>
      <p className="card-description">{description}</p>
      <button className="buy-btn" onClick={handleBuyNow}>
        Buy Now
      </button>
    </div>
  );
}

export default ProductCard;
