import { Outlet } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Header />
      <Outlet />   {/* Home, Shop, About, Blog shu yerga tushadi */}
      <Footer />
    </>
  );
}

export default App;
