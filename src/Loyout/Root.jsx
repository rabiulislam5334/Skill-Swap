import React from "react";
import Navber from "../Components/Header/Navber";
import { Outlet } from "react-router";
import Footer from "../Components/Footer/Footer";
import { ToastContainer } from "react-toastify";

const Root = () => {
  return (
    <div>
      <header>
        <Navber></Navber>
      </header>
      <main>
        <Outlet></Outlet>
      </main>
      <ToastContainer />
      <footer>
        <Footer></Footer>
      </footer>
    </div>
  );
};

export default Root;
