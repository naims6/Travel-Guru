import React from "react";
import Navbar from "../Components/Navbar";
import { Outlet } from "react-router";
import bg from "../assets/images/bg1.png";
const MainLayout = () => {
  return (
    <>
      <div
        style={{ backgroundImage: `url(${bg})` }}
        className={`h-screen w-full bg-no-repeat bg-cover bg-center bg-fixed before:absolute before:inset-0 before:bg-black/75 before:content-['']`}
      >
        <Navbar />
        <Outlet />
      </div>
    </>
  );
};

export default MainLayout;
