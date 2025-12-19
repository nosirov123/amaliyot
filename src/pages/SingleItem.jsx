import React, { useState } from 'react';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import './SingleItem.css';

import img1 from '../assets/image copy 27.png';
import img2 from '../assets/image copy 28.png';
import img3 from '../assets/image copy 14.png';
import img4 from '../assets/image copy 3.png';
import img5 from '../assets/e25049f300174fc258c36f8b6050c69444356232.png';
import img6 from '../assets/854a8d688c7a39d9e975fcc40f7742e7728775ff.png';
import img7 from '../assets/c36175924cf0e145c3177d835659ab626892d934.png';
import img8 from '../assets/39e7af8e3a09136ed91cfcf88f0f776c2ad5a6b3.jpg';
import img9 from '../assets/fcdd517f21cd32d2bfc66ccea9602a80ba1263b3.png';
import img10 from '../assets/0aafad2dfcdafce909ca5387a41116607e4a5c39.png';
import img11 from '../assets/ab2ec2e5cf650f5526740394d2ad971f1132ca13.png';
import img12 from '../assets/a333158b19a8fa0fcb439388b42181f35f2ad7a0.png';
import img13 from '../assets/f9108a51aec8b16de372ebcc2fc555a8b7a4c2a0.png';
import img14 from '../assets/310287e59828a3d20c4e36f5751b85c572b2065e.png';
import img15 from '../assets/3980a330431a25690ee0725912b83e74630c40e7.png';

const allProducts = [
    { id: 1, img: img1, name: "iPhone 13 Pro – Transparent", price: "LKR 459" },
    { id: 2, img: img2, name: "Samsung S23 – Transparent", price: "LKR 799" },
    { id: 3, img: img3, name: "iPhone 14 – Magsafe", price: "LKR 799" },
    { id: 4, img: img4, name: "Pixel 7 Pro – Wireless", price: "LKR 599" },
    { id: 5, img: img5, name: "Pixel 6a - Matte Black", price: "LKR 499" },
    { id: 6, img: img6, name: "Pixel 6a", price: "LKR 399" },
    { id: 7, img: img7, name: "iPhone 14 - Transparent with magsafe", price: "LKR 799" },
    { id: 8, img: img8, name: "iPhone 13 Pro - Transparent", price: "LKR 799" },
    { id: 9, img: img9, name: "iPhone 14 – Magsafe", price: "LKR 799" },
    { id: 10, img: img10, name: "Samsung S23+ - Transparent", price: "LKR 799" },
    { id: 11, img: img11, name: "iPhone 14 – Magsafe", price: "LKR 799" },
    { id: 12, img: img12, name: "Pixel 6a - Transparent", price: "LKR 799" },
    { id: 13, img: img13, name: "Pixel 7 Pro - Transparent Wireless", price: "LKR 799" },
    { id: 14, img: img14, name: "iPhone 13 Pro - Transparent", price: "LKR 799" },
    { id: 15, img: img15, name: "iPhone 14 - Transparent with magsafe", price: "LKR 799" },
];

const SingleItem = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { id } = useParams();
    const [quantity, setQuantity] = useState(1);
    const currentProduct = location.state || allProducts.find(p => p.id === Number(id));
    const unitPrice = parseInt(currentProduct.price.replace(/\D/g, ''));
    const [totalPrice, setTotalPrice] = useState(unitPrice);

    if (!currentProduct) {
        return <div style={{ textAlign: 'center', padding: '100px', fontSize: '28px', color: 'red' }}>
            Mahsulot topilmadi!
        </div>;
    }

    React.useEffect(() => {
        setTotalPrice(quantity * unitPrice);
    }, [quantity, unitPrice]);

    const handleQuantityChange = (change) => {
        setQuantity(q => Math.max(1, q + change));
    };

    const similarProducts = allProducts
        .filter(p => p.id !== currentProduct.id)
        .slice(0, 4);

    const goToProduct = (product) => {
        navigate(`/product/${product.id}`, { state: product });
    };

    return (
        <div>


            <main>
                <section className='hero'>
                    <div className='container'>
                        <div className='sardor'>
                            <div>
                                <h2 className='text11'>Shop</h2>
                                <h2 className='text12'>item</h2>
                            </div>
                            <div className='content'>
                                <div className='img_card'>
                                    <img src={currentProduct.img} alt={currentProduct.name} />
                                </div>
                                <div className='text_card'>
                                    <h3>{currentProduct.name}</h3>
                                    <p className='text3'>
                                        Lorem ipsum dolor sit amet, consectetur adipiscing elit...
                                    </p>
                                    <p className="price">{currentProduct.price}</p>
                                    <p className='text4'>
                                        Contact us: <strong>072 706 6455</strong> | <strong>071 789 9466</strong>
                                    </p>
                                    <div className="quantity-controls">
                                        <button className="qty-btn" onClick={() => handleQuantityChange(-1)}>-</button>
                                        <span className="qty-value">{quantity}</span>
                                        <button className="qty-btn" onClick={() => handleQuantityChange(1)}>+</button>
                                    </div>
                                    <p className="total-price">Total Cost: LKR {totalPrice}</p>
                                    <button className="buy-btn-single" onClick={() => alert(`Sotib olindi! Jami narx: LKR ${totalPrice}`)}>Purchase</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className='hero2'>
                    <div className='container'>
                        <h2 className='text40'>Similar Products</h2>
                        <div className='grid2'>
                            {similarProducts.map((product) => (
                                <div
                                    key={product.id}
                                    className="card"
                                    onClick={() => goToProduct(product)}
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


        </div>
    );
};

export default SingleItem;
