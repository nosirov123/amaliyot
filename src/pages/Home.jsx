import Header from "../components/Header";
import './Home.css';
import image2 from '../assets/image copy 30.png';
import image3 from '../assets/image copy 2.png';
import image4 from '../assets/image copy 28.png';
import image5 from '../assets/image copy 4.png';
import image6 from '../assets/image copy 3.png';
import image7 from '../assets/image copy 6.png';
import image8 from '../assets/image copy 7.png';
import image9 from '../assets/image copy 8.png';
import image10 from '../assets/image copy 9.png';
import image11 from '../assets/image copy 10.png';

import Footer from "../components/Footer";



function Home() {
    return (
        <>
            <section className='hero'>
                <div className="container">
                    <div>
                        <h3>Mobile</h3>
                        <h2 className="text10">Backcover</h2>
                        <h1>Tempered Glass</h1>
                        <button className='btn'>Shop all !</button>
                    </div>

                    <div>
                        <img src={image2} alt="" className='image2' />
                    </div>
                </div>
            </section>

            <section className='hero1'>
                <div className="container">
                    <div className='box'>
                        <img src={image3} alt="" className='image3' /> <br />
                        <p>iPhone 13 Pro - Transparent <br />
                            LKR 499</p>
                    </div>

                    <div className='box'>
                        <img src={image4} alt="" className='image3' /> <br />
                        <p>Samsung S23+ - Transparent <br />
                            LKR 799</p>
                    </div>

                    <div className='box'>
                        <img src={image5} alt="" className='image3' /> <br />
                        <p>iPhone 14 - Transparent with magsafe <br />
                            LKR 799</p>
                    </div>

                    <div className='box'>
                        <img src={image6} alt="" className='image3' /> <br />
                        <p>Pixel 7 Pro - Transparent Wireless <br />LKR 599</p>
                    </div>
                </div>
            </section>

            <div className="main3">
                <div>
                    <h5>about us</h5>
                    <h6>If you’re looking for a Premium Quality <br />
                        Tempered Glass or Back-cover for <br />
                        your Device </h6>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud <br />
                        exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
                    <img src={image7} alt="" className='product3' />
                </div>
            </div>

            <div className="main4">
                <div>
                    <h1>Shop Premium <br />
                        Tempered Glass in wholesale <br />
                        Price !</h1>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor <br />
                        incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud <br />
                        exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure <br />
                        dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. <br /> <br /> <br />
                        LKR : 299</p>
                    <button className='btn2'>Shop Tempered Glass</button>
                </div>

                <div>
                    <img src={image8} alt="" className='product4' />
                </div>
            </div>

            <h2 className='h2'>Why Choose US</h2>


            <div className='main5'>
                <div className="box2">
                    <img src={image9} alt="" className='product5' />
                    <h2>Fast Delivery</h2>
                    <p>Lorem ipsum dolor sit amet, <br />
                        consectetur adipiscing elit, sed do <br />
                        eiusmod tempor incididunt ut labore et <br />
                        dolore magna aliqua.</p>
                </div>

                <div className="box2">
                    <img src={image10} alt="" className='product5' />
                    <h2>Cheap Price</h2>
                    <p>Lorem ipsum dolor sit amet, <br />
                        consectetur adipiscing elit, sed do <br />
                        eiusmod tempor incididunt ut labore et <br />
                        dolore magna aliqua.</p>
                </div>

                <div className="box2">
                    <img src={image11} alt="" className='product5' />
                    <h2>Premium Quality</h2>
                    <p>Lorem ipsum dolor sit amet, <br />
                        consectetur adipiscing elit, sed do <br />
                        eiusmod tempor incididunt ut labore et <br />
                        dolore magna aliqua.</p>
                </div>
            </div>

        </>
    );
}

export default Home;
