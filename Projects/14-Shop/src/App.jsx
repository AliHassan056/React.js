import React from "react";
import { getProducts } from "./api/ProductsApi";
import Header from "./Components/Header";
import ProductGrid from "./Components/ProductGrid";
import Loader from "./Components/Loader";
import Cart from "./Components/Cart";
import { Outlet } from "react-router";
const App = () => {
  return (
    <>
      <Header></Header>

      <Outlet></Outlet>
    </>
  );
};

export default App;
