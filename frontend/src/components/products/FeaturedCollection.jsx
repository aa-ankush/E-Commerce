import React from 'react'
import { Link } from 'react-router'
import featuresImg from "../../assets/featured.webp"

const FeaturedCollection = () => {
  return (
    <section className='py-16 px-4 lg:px-0'>
        <div className='container mx-auto flex flex-col-reverse lg:flex-row items-center bg-green-50 rounded-3xl'>
            {/* leftcolumn */}
            <div className='lg:w-1/2 p-8 text-center lg:text-left'>
                <h2 className='text-2xl font-bold mb-2'>Comfort and style</h2>
                <p className='text-4xl lg:text-5xl font-bold mb-6'>
                    Discover our exclusive range of products handpicked just for you.
                </p>
                <p className='text-gray-600 mb-4'>
                    Elevate your wardrobe with our latest arrivals. From trendy apparel to must-have accessories, we have everything you need to stay ahead of the fashion curve.
                </p>

                <Link to="/collections/all" className='bg-black text-white py-3 px-6 rounded-lg text-lg hover:bg-gray-800 transition-colors duration-300 inline-block mb-4'>
                    Shop Now
                </Link>
            </div>

            {/* rightcolumn */}
            <div className='lg:w-1/2'>
                <img
                    src={featuresImg}
                    alt='Featured Product'
                    className='w-full h-auto object-cover rounded-3xl'
                />
            </div>
        </div>
    </section>
  )
}

export default FeaturedCollection
