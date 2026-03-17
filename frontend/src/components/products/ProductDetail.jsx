import React, { useEffect, useState } from 'react'
import { toast } from 'sonner';
import ProductGrid from './ProductGrid';

const selectedProduct = {
    id: 1,
    name: "stylish shirt",
    description: "A stylish shirt for all occasions features a turn-down collar, classic button placket and a yoke a the back. Long sleeves and adjustable button cuffs with rounded hem.",
    originalPrice: 99.99,
    brand: "Fashion Co.",
    material: "100% Cotton",
    sizes: ["S", "M", "L", "XL"],
    color:["Red", "Blue", "Green"],
    images: [
        {
            url: "https://picsum.photos/400/400?random=1",
            altText: "Stylish Shirt"
        },

        {url: "https://picsum.photos/400/400?random=2",
        altText: "Stylish Shirt 2",
        }
    ]
};

const similarProducts = [
  {
    _id: 1,
    name: "product 1",
    price: 100,
    images: [{ url: "https://picsum.photos/400/400?random=2" }],
  },

  {
    _id: 2,
    name: "product 1",
    price: 100,
    images: [{ url: "https://picsum.photos/400/400?random=2" }],
  },

  {
    _id: 3,
    name: "product 1",
    price: 100,
    images: [{ url: "https://picsum.photos/400/400?random=2" }],
  },

  {
    _id: 4,
    name: "product 1",
    price: 100,
    images: [{ url: "https://picsum.photos/400/400?random=2" }],
  },
];

const ProductDetail = () => {
  const [mainImage, setImage] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [selecedColor, setSelectedColor] = useState("");
  const [Quantity, setQuantity] = useState(1);
  const [isButtonDisabled, setIsButtonDisbled] = useState(false);


  useEffect(() => {
    if(selectedProduct?.images?.length>0) {
      setImage(selectedProduct.images[0].url);
    }
  }, [selectedProduct]);


  const handleQuantityChange = (action) => {
    if (action === "plus") setQuantity((prev) => prev + 1);
    if (action === "minus" && Quantity > 1) setQuantity((prev)=> prev-1)
  };

  const handleAddToCart = () => {
    if(!selectedSize||!selecedColor) {
      toast.error("please select a size and color of the product.", {
        duration: 1000,
      })
    }


    setIsButtonDisbled(true);

    setTimeout(() => {
      toast.success("product added to cart.", {
        duration: 1000,
      });
      setIsButtonDisbled(false);
    }, 500);
  }

  return (
    <div className="p-6">
      <div className="max-w-6xl mx-auto bg-white p-8 rounded-lg">
        <div className="flex flex-col md:flex-row">
          <div className="hidden md:flex flex-col space-y-4 mr-6">
            {selectedProduct.images.map((image, index) => (
              <img
                key={index}
                src={image.url}
                alt={image.altText || `thumbnail ${index}`}
                className="{w-20 h-20 object-cover rounded-lg cursor-pointer border-2 border-gray-300}"
                onClick={() => setImage(image.url)}
              />
            ))}
          </div>

          {/* main image */}
          <div className="md:w-1/2">
            <div className="mb-4">
              <img
                src={mainImage}
                alt={selectedProduct.images[0].altText || "Main Image"}
                className="w-full h-auto object-cover rounded-lg"
              />
            </div>
          </div>

          {/* mobile version of image gallery */}
          <div className="md:hidden flex overscroll-x-scroll space-x-4 mb-4">
            {selectedProduct.images.map((image, index) => (
              <img
                key={index}
                src={image.url}
                alt={image.altText || `thumbnail ${index}`}
                className="w-20 h-20 object-cover rounded-lg cursor-pointer border-2 border-gray-300"
                onClick={() => setImage(image.url)}
              />
            ))}
          </div>
          {/* product details */}
          <div className="md:w-1/2 md:ml-10">
            <h2 className="text-2xl font-bold mb-2 text-ce">
              {selectedProduct.name}
            </h2>
            <p className="text-gray-600 mb-4">{selectedProduct.description}</p>

            <div className="mb-4">
              <p className="text-gray-700">color:</p>
              <div className="flex gap-2 mt-2">
                {selectedProduct.color.map((colors) => (
                  <button
                    key={colors}
                    onClick={() => setSelectedColor(colors)}
                    className={`w-8 h-8 rounded-full border ${
                      selecedColor === colors
                        ? "border-2 border-black"
                        : "border-gray-300"
                    }`}
                    style={{
                      backgroundColor: colors.toLocaleLowerCase(),
                      filter: "brightness(0.5)",
                    }}
                  ></button>
                ))}
              </div>
            </div>

            <div className="flex items-center mb-4">
              <span className="text-lg font-semibold">{`$${selectedProduct.originalPrice.toFixed(2)}`}</span>
            </div>
            <div className="mb-4">
              <h3 className="text-lg font-semibold">Details:</h3>
              <ul className="list-disc list-inside">
                <li className="mb-2">
                  <strong>Brand:</strong> {selectedProduct.brand}
                </li>
                <li className="mb-2">
                  <strong>Material:</strong> {selectedProduct.material}
                </li>
                <div className="flex gap-2 mt-2">
                  {selectedProduct.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 rounded border ${selectedSize === size ? "bg-black text-white" : ""}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>

                <div className="mb-6">
                  <p className="text-gray-700">Quantity:</p>
                  <div className="flex items-center space-x-4 mt-2">
                    <button
                      onClick={() => handleQuantityChange("minus")}
                      className="px-2 py-1 bg-gray-200 rounded text-lg"
                    >
                      -
                    </button>
                    <span>{Quantity}</span>
                    <button
                      onClick={() => handleQuantityChange("plus")}
                      className="px-2 py-1 bg-gray-200 rounded text-lg"
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  onClick={handleAddToCart}
                  disabled={isButtonDisabled}
                  className={`py-2 px-6 bg-black text-white rounded w-full mb-4 ${isButtonDisabled ? "cursor-not-allowed opacity-50" : "hover:bg-grap-900"}`}
                >
                  {isButtonDisabled ? "Adding..." : " ADD TO CART"}
                </button>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <h2 className="text-2xl text-center font-medium mb-4">
            you may also like.
          </h2>
          <ProductGrid products={similarProducts} />
        </div>
      </div>
    </div>
  );
}

export default ProductDetail
