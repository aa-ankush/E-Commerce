import React from 'react'
import {TbBrandMeta} from "react-icons/tb"
import { FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
const Topbar = () => {
  return (
    <div className="bg-[#ea2e0e] text-white">
      <div className="container mx-auto flex items-center justify-between py-3 px-4">
        <div className='hidden md:flex items-center space-x-4'>
          <a href="#" className="hover:text-gray-300">
            <TbBrandMeta className="h-5 w-5" />
          </a>
          <a href="#" className="hover:text-gray-300">
            <FaInstagram className="h-5 w-5" />
          </a>
          <a href="#" className="hover:text-gray-300">
            <FaXTwitter className="h-5 w-5" />
          </a>
        </div>
        <div className='text-sm text-center flex-grow'>
            <span>we ship worldwide- fast and reliable shipping</span>
        </div>
        <div className='text-sm hidden md:block'>
            <a href="tel:+12345678" className='hover:text-gray-300'>Call us: +12345678</a>
        </div>
      </div>
    </div>
  );
}

export default Topbar
