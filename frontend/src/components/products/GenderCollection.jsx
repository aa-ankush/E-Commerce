import React from 'react'
import mensCollection from '../../assets/mens-collection.webp';
import womensCollection from '../../assets/womens-collection.webp';
import { Link } from 'react-router-dom';

const GenderCollection = () => {
  return (
    <div className='py-16 px-4 lg:px-0'>
     <div className='container mx-auto flex flex-col md:flex-row gap-8'>
        <div className='relative flex-1'>
            <img src={womensCollection} alt="women collection"  className='w-full h-[700px] object-cover'/>
            <div className='absolute inset-0 bg-black bg-opacity-25 flex items-center justify-center'>
                <h2 className='text-white text-2xl font-bold'>Women's Collection</h2>
                <Link to="/collection/all?gender=women" className=' text-gray-900 underline'>shop now</Link>
            </div>
        </div>
        {/* {mensCollection} */}
        <div className='relative flex-1'>
            <img src={mensCollection} alt="men collection"  className='w-full h-[700px] object-cover'/>
            <div className='absolute inset-0 bg-black bg-opacity-25 flex items-center justify-center'>
                <h2 className='text-white text-2xl font-bold'>Men's Collection</h2>
                <Link to="/collection/all?gender=men" className=' text-gray-900 underline'>shop now</Link>
            </div>
        </div>
     </div>
    </div>
  )
}

export default GenderCollection
