import React from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import './Shop.css';

import image1 from "../assets/image copy 27.png";
import image2 from "../assets/image copy 28.png";
import image3 from "../assets/image copy 14.png";
import image4 from "../assets/image copy 3.png";
import image5 from "../assets/e25049f300174fc258c36f8b6050c69444356232.png";
import image6 from "../assets/854a8d688c7a39d9e975fcc40f7742e7728775ff.png";
import image7 from "../assets/c36175924cf0e145c3177d835659ab626892d934.png";
import image8 from "../assets/39e7af8e3a09136ed91cfcf88f0f776c2ad5a6b3.jpg";
import image9 from "../assets/fcdd517f21cd32d2bfc66ccea9602a80ba1263b3.png";
import image10 from "../assets/0aafad2dfcdafce909ca5387a41116607e4a5c39.png";
import image11 from "../assets/ab2ec2e5cf650f5526740394d2ad971f1132ca13.png";
import image12 from "../assets/a333158b19a8fa0fcb439388b42181f35f2ad7a0.png";
import image13 from "../assets/f9108a51aec8b16de372ebcc2fc555a8b7a4c2a0.png";
import image14 from "../assets/310287e59828a3d20c4e36f5751b85c572b2065e.png";
import image15 from "../assets/3980a330431a25690ee0725912b83e74630c40e7.png";

const products = [
  { id: 1, img: image1, name: "iPhone 13 Pro – Transparent", price: "LKR 459" },
  { id: 2, img: image2, name: "Samsung S23 – Transparent", price: "LKR 799" },
  { id: 3, img: image3, name: "iPhone 14 – Magsafe", price: "LKR 799" },
  { id: 4, img: image4, name: "Pixel 7 Pro – Wireless", price: "LKR 599" },
  { id: 5, img: image5, name: "Pixel 6a - Matte Black", price: "LKR 499" },
  { id: 6, img: image6, name: "Pixel 6a", price: "LKR 399" },
  { id: 7, img: image7, name: "iPhone 14 - Transparent with magsafe", price: "LKR 799" },
  { id: 8, img: image8, name: "iPhone 13 Pro - Transparent", price: "LKR 799" },
  { id: 9, img: image9, name: "iPhone 14 – Magsafe", price: "LKR 799" },
  { id: 10, img: image10, name: "Samsung S23+ - Transparent", price: "LKR 799" },
  { id: 11, img: image11, name: "iPhone 14 – Magsafe", price: "LKR 799" },
  { id: 12, img: image12, name: "Pixel 6a - Transparent", price: "LKR 799" },
  { id: 13, img: image13, name: "Pixel 7 Pro - Transparent Wireless", price: "LKR 799" },
  { id: 14, img: image14, name: "iPhone 13 Pro - Transparent", price: "LKR 799" },
  { id: 15, img: image15, name: "iPhone 14 - Transparent with magsafe", price: "LKR 799" },
  { id: 16, img: image13, name: "Pixel 7 Pro - Transparent Wireless", price: "LKR 799" },
];

const Shop = () => {
  const navigate = useNavigate();
  const { searchQuery } = useOutletContext(); // App.jsxdan searchQuery olinadi

  const goToProduct = (product) => {
    navigate(`/product/${product.id}`, { state: product });
  };

  // 🔹 Search bilan filter
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main>
      <section className="products">
        <div className="container">
          <h1 className='text'>Shop All Products</h1>

          <div className="grid">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="card"
                onClick={() => goToProduct(product)}
                style={{ cursor: "pointer" }}
              >
                <img src={product.img} alt={product.name} />
                <p>{product.name}</p>
                <span>{product.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Shop;
