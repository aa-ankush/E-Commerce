import React from 'react'
import { useEffect,useState } from 'react'
import { FaFilter } from "react-icons/fa";
import FilterSidebar from '../components/products/FilterSidebar';
import SortOption from './SortOption';
import ProductGrid from '../components/products/ProductGrid';
const CollectionPage = () => {



  const [products, setProducts] = useState([]);
  const sidebarRef = React.useRef(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setIsSidebarOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [sidebarRef]);

  useEffect(() => {
    setTimeout(() => {
      const fetchedProducts = [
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
      setProducts(fetchedProducts);
    }, 1000);
  }, []);
  return (
    <div className="flex flex-col lg:flex-row">
      {/* mobile filter button */}
      <button
        onClick={toggleSidebar}
        className="lg:hidden border p-2 flex justify-center items-center"
      >
        <FaFilter className="mr-2" />
      </button>

      {/* sidebar */}
      <div
        ref={sidebarRef}
        className={`${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} transition-transform duration-300 ease-in-out
    fixed inset-y-0 left-0 w-64 bg-white overflow-auto transition-transform duration-300 lg:stattic lg:transate-x-0`}
      >
        <FilterSidebar /> Filters
      </div>
      <div className='flex-grow p-4'>
        <h1 className='text-2xl uppercase mb-4'>Collection Name</h1>

        {/* {short option} */}
        <SortOption />

        {/* product grid */}

        <ProductGrid products={products} />
      </div>
    </div>
  );
}

export default CollectionPage
