import React, { useState } from "react";
import { TbMapX } from "react-icons/tb";
import { useSearchParams } from "react-router-dom";
import { useEffect } from "react";

const FilterSidebar = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Initializing state with empty values or arrays
  const [filters, setFilters] = useState({
    category: "",
    gender: "",
    color: "",
    size: [],
    material: [],
    brand: [],
    minPrice: 0,
    maxPrice: 100,
  });

  const [priceRange, setPriceRange] = useState([0, 100]);

  const categories = ["Top Wear", "Bottom Wear"];

  const colors = ["Red", "Blue", "Green", "Black", "White"];

  const sizes = ["S", "M", "L", "XL"];

  const materials = [
    "Cotton",
    "Polyester",
    "Wool",
    "Silk",
    "Denim",
    "Leather",
    "Linen",
    "Rayon",
    "Spandex",
    "Nylon",
  ];

  const brands = [
    "urban threads",
    "Modern Fit",
    "street Style",
    "Beach Breeze",
    "Fshionista",
    "chicStyle",
  ];

  const genders = ["Men", "Women", "Unisex"];

  useEffect(() => {
    // Convert URLSearchParams to a plain object
    const params = Object.fromEntries(searchParams.entries());

    setFilters({
      category: params.category || "",
      gender: params.gender || "",
      color: params.color || "",
      // Split strings back into arrays if they exist
      size: params.size ? params.size.split(",") : [],
      material: params.material ? params.material.split(",") : [],
      brand: params.brand ? params.brand.split(",") : [],
      minPrice: Number(params.minPrice) || 0,
      maxPrice: Number(params.maxPrice) || 100,
    });

    // Syncing the price range slider state specifically
    setPriceRange([
      Number(params.minPrice) || 0,
      Number(params.maxPrice) || 100,
    ]);
  }, [searchParams, setFilters]); // Added setFilters to dependency array for best practice

  return (
    <div className="p-4">
      <h3 className="text-lg font-medium mb-4 text-gray-800">Filter Options</h3>

      {/* Category Filter */}
      <div className="mb-6">
        <label className="block text-gray-700 font-medium mb-2">Category</label>
        {categories.map((category) => (
          <div key={category} className="flex items-center mb-2">
            <input
              type="radio"
              name="category"
              value={category}
              className="h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300"
            />
            <span className="ml-2 text-gray-600 capitalize">{category}</span>
          </div>
        ))}
      </div>

      {/* Gender Filter */}
      <div className="mb-6">
        <label className="block text-gray-700 font-medium mb-2">Gender</label>
        {genders.map((gender) => (
          <div key={gender} className="flex items-center mb-2">
            <input
              type="radio"
              name="gender"

              onChange={(e) => handleFilterChange("gender", e.target.value)}
              className="h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300"
            />
            <span className="ml-2 text-gray-600 capitalize">{gender}</span>
          </div>
        ))}
      </div>

      {/* Color Filter */}
      <div className="mb-6">
        <label className="block text-gray-700 font-medium mb-2">Color</label>
        <div className="flex flex-wrap gap-2">
          {colors.map((color) => (
            <div key={color} name="color" className="w-8 h-8 rounded-full">
              <input
                type="checkbox"
                name="color"


                className="h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300"
              />
              <span className="ml-2 text-gray-600 capitalize">{color}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Size Filter */}
      <div className="mb-6">
        <label className="block text-gray-700 font-medium mb-2">Size</label>
        {sizes.map((size) => (
          <div key={size} className="flex items-center mb-2">
            <input
              type="checkbox"
              name="size"
              value={size}
              onChange={(e) => handleFilterChange("size", e.target.value)}
              className="h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300"
            />
            <span className="ml-2 text-gray-600 capitalize">{size}</span>
          </div>
        ))}
      </div>

        {/* Material Filter */}
      <div className="mb-6">
        <label className="block text-gray-700 font-medium mb-2">Material</label>
        {materials.map((material) => (
          <div key={material} className="flex items-center mb-2">
            <input
              type="checkbox"
              name="material"
              value={material}
              onChange={(e) => handleFilterChange("material", e.target.value)}
              className="h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300"
            />
            <span className="ml-2 text-gray-600 capitalize">{material}</span>
          </div>
        ))}
      </div>
      
    </div>
  ); // This closing parenthesis and semicolon fixes your specific error
};

export default FilterSidebar;
