import { Outlet } from "react-router-dom";
import React, { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
  const [searchQuery, setSearchQuery] = useState(""); // search state

  return (
    <>
      <Header  searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <Outlet context={{ searchQuery, setSearchQuery }} />
      <Footer />
    </>
  );
}

export default App;
