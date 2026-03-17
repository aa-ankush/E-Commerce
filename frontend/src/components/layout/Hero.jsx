import React from 'react'
import Heroimg from '../../assets/rabbit-hero.webp';
import Himage from "../../assets/lucid-origin_Ultra-realistic_lifestyle_photography_of_a_happy_young_couple_sitting_at_a_color-0.jpg"
import { Link } from 'react-router';

const Hero = () => {
  return (
    <div className="relative">
      <img
        src={Himage}
        alt="Hero"
        className="w-full h-[550px] md:h-[600px]lg:h-[750px] object-cover"
      />
      <div className="absolute inset-0 bg-black flex items-center justify-center bg-opacity-5">
        <div className="text-center text-white p-6">
          <h1 className="text-4xl md:text-9xl font-bold tracking-tighter uppercase mb-4">
            vacation
            <br />
            Ready
          </h1>
          <p className="text-lg md:text-2xl">Explore the world with our vacation packages</p>
          <Link to="/products" className="mt-6 inline-block bg-white text-black py-3 px-6 rounded-lg font-semibold hover:bg-gray-200 transition-colors duration-300">
            Shop Now
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Hero
