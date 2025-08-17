import React from "react";
import "./App.css";
import ProductCard from "./ProductCard";

function App() {
  // Array of product objects
  const products = [
    {
      image: "https://png.pngtree.com/png-clipart/20230506/original/pngtree-cosmetics-beauty-makeup-skin-care-tools-png-image_9143406.png",
      name: "Beauty Product",
      price: 30.99,
      description: "Enhance your natural glow with our nourishing beauty product, enriched with vitamins and botanical extracts to hydrate, protect, and revitalize your skin for a radiant, healthy look.",
    },
    {
      image: "https://tse3.mm.bing.net/th/id/OIP.EkjjpviG0vddTMV7kGoLZwAAAA?pid=Api&P=0&h=1800",
      name: "Eyeglasses",
      price: 150,
      description: "Stylish and durable eyeglasses designed for comfort and clear vision, perfect for everyday wear.",
    },
    {
      image: "https://image.ceneostatic.pl/data/products/171670502/i-coolgadget-etui-na-telefon-komorkowy-do-xiaomi-redmi-note-13-pro-5g-thunder-case-tpu-antyposlizgowa-oslona-ochronna.jpg",
      name: "Cool Gadget",
      price: 4599.99,
      description: "This is a cool gadget you'll love.",
    },
    {
      image: "https://more.ctv.ca/content/dam/bellmedia/marilyn/images/style/2023/04/spring-shoe-trends.jpg",
      name: "Trendy Shoes",
      price: 159.99,
      description: "Stylish shoes for all occasions.",
    },
    {
      image: "https://wonderfulengineering.com/wp-content/uploads/2020/11/10-best-Smart-Watches-Under-50-6-1024x1024.jpg",
      name: "Smart Watch",
      price: 1499.99,
      description: "Track your fitness and notifications.",
    },
    {
      image: "https://m.media-amazon.com/images/I/71-TQ1oSm+L._AC_SL1500_.jpg",
      name: "Wireless Headphones",
      price: 89.99,
      description: "Enjoy music without the wires.",
    },
  ];

  return (
    <div className="app">
      {products.map((product, index) => (
        <ProductCard
          key={index}
          image={product.image}
          name={product.name}
          price={product.price}
          description={product.description}
        />
      ))}
    </div>
  );
}

export default App;
