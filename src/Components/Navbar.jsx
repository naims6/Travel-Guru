import React from "react";
import logoBlack from "../assets/images/logo.png";
import { Link } from "react-router";
import { IoSearchSharp } from "react-icons/io5";
const lists = (
  <>
    <li>
      <a>News</a>
    </li>
    <li>
      <a>Destination</a>
    </li>
    <li>
      <a>Blog</a>
    </li>
    <li>
      <a>Contact</a>
    </li>
    <button className="cursor-pointer bg-yellow-500 font-medium px-6 py-2.5 rounded-md">
      Login
    </button>
  </>
);
const Navbar = () => {
  return (
    <div className="w-full fixed min-h-[4rem] shadow-sm py-3 z-50">
      <div className="mx-5">
        <div className="flex items-center justify-between container2 mt-5 bg-white/15 rounded-4xl py-5 backdrop-blur-[5px]">
          {/* navbar start */}
          <div className="">
            <Link to="/">
              <img src={logoBlack} alt="logo" />
            </Link>
          </div>
          {/* navbar center  */}
          <div className="relative ml-16 hidden lg:block w-[23rem]">
            <input
              type="text"
              className=" bg-white/20 border focus:outline-0 focus:border-white border-white/70 rounded-md w-full text-white py-2.5 px-8"
              placeholder="Search Your Destination..."
            />
            <p className="absolute top-1/2 left-2.5 -translate-y-1/2">
              <IoSearchSharp color="#fff" size={18} />
            </p>
          </div>
          {/* navbar end */}
          <div className="hidden lg:flex flex-1 justify-end">
            <ul className="flex items-center justify-center gap-16 *:text-white *:font-semibold *:cursor-pointer">
              {lists}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
