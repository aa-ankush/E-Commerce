import React from 'react'
import { Link } from 'react-router-dom'
import {
  CgProfile,
} from "react-icons/cg";
import { MdOutlineShoppingBag } from "react-icons/md";
import { GiHamburgerMenu } from "react-icons/gi";
import SearchBar from './SearchBar';
import CartDrawer from '../layout/CartDrawer';
import { useState } from 'react';
import { IoIosClose } from "react-icons/io";

const Navbar = () => {

     const [drawerOpen, setDrawerOpen] =  useState(false);
     const [navOpen, setNavOpen] = useState(false);

     const toggleNav = () => {
        setNavOpen(!navOpen);
     }

      const toggleCartDrawer = () => {
          setDrawerOpen(!drawerOpen);
      };
  return (
    <>
      <nav className="container mx-auto flex items-center justify-between py-4 px-6">
        <div>
          <Link to="/" className="text-2xl font-medium  hover:text-gray-600">
            E-Shop
          </Link>
        </div>

        <div className="hidden md:flex space-x-6">
          <Link
            to="/collections/all"
            className="hover:text-black text-sml text-gray-700 font-meduim text-uppercase"
          >
            MEN
          </Link>

          <Link
            to="/"
            className="hover:text-black text-sml text-gray-700 font-meduim text-uppercase"
          >
            WOMEN
          </Link>

          <Link
            to="/"
            className="hover:text-black text-sml text-gray-700 font-meduim text-uppercase"
          >
            TOPWEAR
          </Link>

          <Link
            to="/"
            className="hover:text-black text-sml text-gray-700 font-meduim text-uppercase"
          >
            BOTTOMWEAR
          </Link>
        </div>

        <div className="flex items-center space-x-4">
          <SearchBar />

          <Link to="/profile" className="hover:text-black">
            <CgProfile className="h-6 w-6 text-gray-700" />
          </Link>
          <button
            onClick={toggleCartDrawer}
            className="relative hover:text-black"
          >
            <MdOutlineShoppingBag className="h-6 w-6 text-gray-700" />
            <span className="absolute - top-1 bg-gray-700 text-white text-xs rounded-full px-2 py-0.5">
              4
            </span>
          </button>

          <button onClick={toggleNav} className="md:hidden">
            <GiHamburgerMenu className="h-5 w-5 text-gray-700" />
          </button>
        </div>
      </nav>
      <CartDrawer drawerOpen={drawerOpen} toggleCartDrawer={toggleCartDrawer} />

      {/* Mobile menu */}
      <div
        className={`fixed top-0 left-0 w-3/4 sm:w-1/2 md:w-1/3 h-full bg-white shadow-lg transform transition-transform duration-300 z-50 ${
          navOpen ? "translate-x-0" : "-translate-x-full"
        } `}
      >
        <div className="flex justify-end p-4">
          <button onClick={toggleNav}>
            <IoIosClose className="h-6 w-6 text-gray-700" />
          </button>
        </div>

        <div className="p-4">
          <h2 className="text-lg font-semibold">Menu</h2>
          <nav className='space-y-4 mt-4'>
            <Link to="/" className="block py-2 text-gray-700 hover:text-gray-900">
              Men
            </Link>
            <Link to="/about" className="block py-2 text-gray-700 hover:text-gray-900">
              Women
            </Link>
            <Link to="/services" className="block py-2 text-gray-700 hover:text-gray-900">
              Top wear
            </Link>
            <Link to="/contact" className="block py-2 text-gray-700 hover:text-gray-900">
              Bottom wear
            </Link>
          </nav>
        </div>
      </div>
    </>
  );
};

export default Navbar