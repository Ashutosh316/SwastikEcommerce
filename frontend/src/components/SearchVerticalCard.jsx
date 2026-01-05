import React from 'react';
import displayINRCurrency from '../helpers/dispayCurrency';
import { Link } from 'react-router-dom';
import useCart from '../hooks/Cart/useCart';

const SearchVerticalCard = ({ allProducts }) => {
  const { addtoCart } = useCart(); 
  return (
    <div className='grid grid-cols-[repeat(auto-fit,minmax(260px,300px))] justify-center md:justify-between md:gap-4 overflow-x-scroll scrollbar-none transition-all'>
      {
        allProducts.map((product, index) => {
          return (
            <Link to ={`/product/${product?._id}`} className='w-full min-w-[280px]  md:min-w-[300px] max-w-[280px] md:max-w-[300px]  bg-white rounded-sm shadow'>
              <div className='bg-slate-200 h-48 p-4 min-w-[280px] md:min-w-[145px] flex justify-center items-center'>
                <img 
                  src={product?.images?.[0] || 'https://via.placeholder.com/300'} 
                  alt={product?.productName || 'Product Image'} 
                  className='object-scale-down h-full hover:scale-110 transition-all mix-blend-multiply' 
                />
              </div>
              <div className='p-4 grid gap-3'>
                <h2 className='font-medium text-base md:text-lg text-ellipsis line-clamp-1 text-black'>{product?.productName}</h2>
                <p className='capitalize text-slate-500'>{product?.category}</p>
                <div className='flex gap-3'>
                  <p className='text-red-600 font-medium'>{displayINRCurrency(product?.sellingPrice)}</p>
                  <p className='text-slate-500 line-through'>{displayINRCurrency(product?.price)}</p>
                </div>
                <button className='text-sm bg-red-600 hover:bg-red-700 text-white px-3 py-0.5 rounded-full'  onClick={(e) => {
                                  e.preventDefault();  // Prevent the default link action
                                  e.stopPropagation();  // Stop the click event from bubbling up
                                  console.log('Add to Cart clicked for product ID:', product?._id);
                                  addtoCart(product?._id, 1);
                                }}>Add to Cart</button>
              </div>
            </Link>
          )
        })
      }
    </div>
  );
};

export default SearchVerticalCard;
