import React from 'react'
import { Link } from "react-router-dom";
import image from '../assets/image copy 25.png';
import image12 from '../assets/image copy 11.png';
import image13 from '../assets/image copy 12.png';
import image15 from '../assets/image copy 13.png';
import './Footer.css';

const Footer = () => {
    return (
        <div>
            <footer>
                <div className='div2'>
                    <img src={image} alt="" className='logo' />
                    <h6>Lorem ipsum dolor sit amet, <br />
                        consectetur adipiscing elit, <br />
                        sed do eiusmod tempor <br />
                        incididunt ut labore et <br />
                        dolore magna aliqua.</h6>
                </div>

                <div className='div2'>
                    <h5>Contact us</h5>
                    <p>E:info@example.com <br />
                        P:+94 7670000000 <br />
                        A:123 Hospital rd, <br />
                        Kalubowila, Dehiwela</p>
                </div>

                <div className='div2'>
                    <h4>Useful link</h4>
                    <h3>Shop All <br />
                        Tempered Glass <br />
                        Back-cover <br />
                        About Us</h3>
                </div>

                <div className="div2">
                    <img src={image12} alt="" className='img2' /> <h2>WhatSapp</h2>
                    <img src={image13} alt="" className='img2' /> <h2>Instagram</h2>
                    <img src={image15} alt="" className='img2' />  <h2>Tiktok</h2>
                </div>
            </footer>
        </div>
    )
}

export default Footer