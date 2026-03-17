import React from 'react'
import { MdDelete } from "react-icons/md";

const cartContent = () => {

    const cartProducts = [
      {
        id: 1,
        name: "T-shirt",
        price: 29.99,
        quantity: 1,
        color: "Red",
        size: "M",
        image: "https://picsum.photos/200/200?random=1",
      },
      {
        id: 2,
        name: "Jeans",
        price: 49.99,
        quantity: 2,
        color: "Blue",
        size: "L",
        image: "https://picsum.photos/200/200?random=2",
      },
    ];

  return (
    <div>
      {
        cartProducts.map((product) => (
          <div key={product.id} className="flex items-center mb-4">
            <img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded mr-4" />
            <div className="flex-grow">
              <h3 className="text-sm font-semibold">{product.name}</h3>
              <p className="text-xs text-gray-500">{product.color} - {product.size}</p>
              <div className='flex items-center mt-2'>
                <button className='border-rounded px-2 py-1 text-xl font-medium'>-</button>
                <span className='mx-2 text-sm font-medium'>{product.quantity}</span>
                <button className='border-rounded px-2 py-1 text-xl font-medium'>+</button>
              </div>
            </div>
            <div className="text-sm font-semibold">${product.price.toFixed(2)}</div>
            <button className="ml-4 text-red-500 hover:text-red-700">
              <MdDelete />
            </button>
          </div>
        ))
      }
    </div>
  )
}





export default cartContent
