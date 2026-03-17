import React from 'react'
import { IoMdClose } from "react-icons/io";
import { useState } from 'react';

import CartContent from '../cart/cartContent';

const CartDrawer = ({drawerOpen, toggleCartDrawer}) => {
   
  return (
    <div className={`fixed top-0 right-0 h-full w-3/4 sm:1/2 md:w-[30rem] bg-white shadow-lg transform transition-transform duration-300  flex flex-col z-50 ${drawerOpen ? "translate-x-0":"translate-x-full"}`}>
      <div className="flex justify-end p-4">
        {/* close button */}
        <button onClick={toggleCartDrawer}>
          <IoMdClose  className='h-6 w-6 text-gray-800'/>
        </button>
      </div>

      {/* Cart items */}
      <div className='flex-grow p-4 overflow-y-auto'>
        <h2 className='text-lg font-semibold mb-4'>Shopping Cart</h2>
        {/* Example cart components */}
        <CartContent/>
      </div>
      {/* Checkout button */}
      <div className='p-4 bg-white stic
      bottom-0'>
        <button className='w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 translate-middle'>Checkout</button>
        <p className='text-sm tracking-tighter text-gray-500 mt-2 text-center'>shipping,taxes,and discounts calculated at checkout</p>
      </div>
    </div>
  );
}

export default CartDrawer
