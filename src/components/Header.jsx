import { Link } from "react-router-dom";
import image from '../assets/image.png';
import './Header.css';

function Header({ searchQuery, setSearchQuery }) {
  return (
    <header>
      <div className='container'>
        <nav>
          <Link to="/" className="a">Home</Link>
          <Link to="/shop" className="a">Shop All</Link>
          <Link to="/blog" className="a">Blog</Link>
        </nav>
        <img className='Logo' src={image} alt="Logo" />
        <div className='group'>
          <nav>
            <Link to="/about" className="a">About Us</Link>
          </nav>
          <input
            id="search"
            type="text"
            placeholder='Search Product'
            className="input1"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>
    </header>
  );
}

export default Header;
