import React from 'react'
import { HiShoppingBag } from 'react-icons/hi';
import { HiOutlineCreditCard } from 'react-icons/hi';


const FeaturesSection = () => {
  return (
    <div className="py-16 px-4 lg:px-0">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold mb-4 text-center">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Feature Item */}
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-xl font-semibold mb-2">Feature 1</h3>
            <div className="text-green-500 flex justify-center items-center mb-4">
              <HiShoppingBag className="text-xl text-center mb-2" />
            </div>
            <h4 className="tracking-tighter mb-2">
              FREE INTERNATIONAL SHIPPING
            </h4>

            <p className="text-gray-600 text-sm tracking-tighter">
              On all orders over $100.00
            </p>
          </div>
          {/* Feature Item */}
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-xl font-semibold mb-2">Feature 1</h3>
            <div className="text-green-500 flex justify-center items-center mb-4">
              {/* { <HiArrowRoundedSquare className="text-xl text-center mb-2" /> } */}
            </div>
            <h4 className="tracking-tighter mb-2">
              45 DAYS RETURN POLICY
            </h4>

            <p className="text-gray-600 text-sm tracking-tighter">
              Money back guarantee if the product is not as described or damaged during shipping.
            </p>
          </div>
          {/* Feature Item */}
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-xl font-semibold mb-2">Feature 1</h3>
            <div className="text-green-500 flex justify-center items-center mb-4">
              <HiOutlineCreditCard className="text-xl text-center mb-2" />
            </div>
            <h4 className="tracking-tighter mb-2">
              SECURE CHECKOUT
            </h4>

            <p className="text-gray-600 text-sm tracking-tighter">
              100% secure payment with SSL encryption. We ensure that your personal information is protected and your transactions are safe.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FeaturesSection
