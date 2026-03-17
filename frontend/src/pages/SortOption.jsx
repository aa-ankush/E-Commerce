import React from 'react'

const SortOption = () => {
  return (
    <div>
      <h2 className='text-lg font-semibold mb-2'>Sort By</h2>
      <select className='border p-2'>
        <option value='price-asc'>Price: Low to High</option>
        <option value='price-desc'>Price: High to Low</option>
        <option value='name-asc'>Name: A to Z</option>
        <option value='name-desc'>Name: Z to A</option>
      </select>
    </div>
  )
}

export default SortOption
