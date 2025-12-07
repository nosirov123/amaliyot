import Header from "../components/Header";
import './Blog.css';
import image11 from '../assets/image copy 24.png';
import image12 from '../assets/image copy 26.png';
import Footer from "../components/Footer";

function Blog() {
  return (
    <>
      <main>
        <section className="blog-section">
          <h1 className="text">Blog Posts</h1>
          <div className="container">
            <div>
              <h2 className="text">Tempered Glass</h2>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et <br />
                dolore magna aliqua. Phasellus egestas tellus rutrum tellus pellentesque eu. Amet dictum sit amet <br />
                justo donec enim diam vulputate ut. Malesuada fames ac turpis egestas maecenas. Dictum fusce ut <br />
                placerat orci nulla pellentesque dignissim. Neque laoreet suspendisse interdum consectetur. Turpis <br />
                massa sed elementum tempus egestas sed sed. Ornare massa eget egestas purus viverra accumsan <br />
                in. Tristique senectus et netus et malesuada. Ornare suspendisse sed nisi lacus sed. Aliquet nibh <br />
                praesent tristique magna sit. Ac auctor augue mauris augue neque gravida in fermentum et. Erat <br />
                imperdiet sed euismod nisi porta lorem mollis aliquam ut. Proin libero nunc consequat interdum varius <br />
                sit amet mattis. Odio eu feugiat pretium nibh ipsum.</p>
            </div>

            <div>
              <img src={image11} alt="" className="image" />
            </div>
          </div>
        </section>

        <section className="blog-section2">
          <div className="container">
            <div>
              <img src={image12} alt="" className="image" />
            </div>


            <div className="">
              <h2 className="text">Back Cover</h2>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et <br />
                dolore magna aliqua. Phasellus egestas tellus rutrum tellus pellentesque eu. Amet dictum sit amet <br />
                justo donec enim diam vulputate ut. Malesuada fames ac turpis egestas maecenas. Dictum fusce ut <br />
                placerat orci nulla pellentesque dignissim. Neque laoreet suspendisse interdum consectetur. Turpis <br />
                massa sed elementum tempus egestas sed sed. Ornare massa eget egestas purus viverra accumsan <br />
                in. Tristique senectus et netus et malesuada. Ornare suspendisse sed nisi lacus sed. Aliquet nibh <br />
                praesent tristique magna sit. Ac auctor augue mauris augue neque gravida in fermentum et. Erat <br />
                imperdiet sed euismod nisi porta lorem mollis aliquam ut. Proin libero nunc consequat interdum varius <br />
                sit amet mattis. Odio eu feugiat pretium nibh ipsum.</p>
            </div>
          </div>
        </section>

        <section className="blog-section2">
          <div className="container">
            <div className="">
              <h2 className="text">Mobile Brand and Price Strategy</h2>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Phasellus egestas <br />
              tellus rutrum tellus pellentesque eu. Amet dictum sit amet justo donec enim diam vulputate ut. Malesuada fames ac turpis egestas maecenas. <br />
              Dictum fusce ut placerat orci nulla pellentesque dignissim. Neque laoreet suspendisse interdum consectetur. Turpis massa sed elementum tempus <br />
              egestas sed sed. Ornare massa eget egestas purus viverra accumsan in. Tristique senectus et netus et malesuada. Ornare suspendisse sed nisi <br />
              lacus sed. Aliquet nibh praesent tristique magna sit. Ac auctor augue mauris augue neque gravida in fermentum et. Erat imperdiet sed euismod nisi <br />
              porta lorem mollis aliquam ut. Proin libero nunc consequat interdum varius sit amet mattis. Odio eu feugiat pretium nibh ipsum.</p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default Blog;
