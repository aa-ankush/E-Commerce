import React from 'react'
import Hero from '../components/layout/Hero';
import GenderCollection from '../components/products/GenderCollection';
import NewArrival from '../components/products/NewArrival';
import ProductDetail from '../components/products/ProductDetail';
import ProductGrid from '../components/products/ProductGrid';
import FeaturedCollection from '../components/products/FeaturedCollection';
import FeaturesSection from '../components/products/FeaturesSection';

const placeholderProducts = [
  {
    id: 1,
    name: "Stylish Shirt",
    price: 29.99,
    images: [{ url: "https://picsum.photos/400/400?random=1" }],
  },
  {
    id: 2,
    name: "Casual Pants",
    price: 49.99,
    images: [{ url: "https://picsum.photos/400/400?random=2" }],
  },
  {
    id: 3,
    name: "Leather Jacket",
    price: 89.99,
    images: [{ url: "https://picsum.photos/400/400?random=3" }],
  },

  {
    id: 4,
    name: "Elegant Dress",
    price: 79.99,
    images: [{ url: "https://picsum.photos/400/400?random=4" }],
  },

  {
    id: 5,
    name: "Sporty Sneakers",
    price: 59.99,
    images: [{ url: "https://picsum.photos/400/400?random=5" }],
  },

  {
    id: 6,
    name: "Casual Shoes",
    price: 39.99,
    images: [{ url: "https://picsum.photos/400/400?random=6" }],
  },

  {
    id: 7,
    name: "Classic Watch",
    price: 199.99,
    images: [{ url: "https://picsum.photos/400/400?random=7" }],
  },

  {
    id: 8,
    name: "Trendy Hat",
    price: 19.99,
    images: [{ url: "https://picsum.photos/400/400?random=8" }],
  },
];

const Home = () => {
  return (
    <div>
      <Hero />
      <GenderCollection />
      <NewArrival />

      {/* best seller */}
      <h2 className="text-3xl font-bold mb-4">Best Sellers</h2>
      <ProductDetail />

      <div className="container mx-auto">
        <h2 className="text-3xl font-bold mb-4 text-center">
          Top Wears for Women
        </h2>
        <ProductGrid products={placeholderProducts} />
      </div>

     <FeaturedCollection/>
     <FeaturesSection/>
    </div>
  );
}

export default Home;
