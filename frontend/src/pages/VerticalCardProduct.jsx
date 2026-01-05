import React, { useRef, useState } from 'react';
import useFetchCategoryWiseProducts from '../hooks/useGetCategoryWiseProduct';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import displayINRCurrency from '../helpers/dispayCurrency';
import { FaAngleLeft, FaAngleRight } from 'react-icons/fa';
import useCart from '../hooks/Cart/useCart';

const VerticalCardProduct = ({ category }) => {
  useFetchCategoryWiseProducts(category);
  const [scroll , setScroll]= useState(0);
  const scrollElement = useRef();

  const { addtoCart } = useCart(); 
  // Fetch products from Redux store
  const products = useSelector((state) => state.product.categories[category] || []);

  console.log("Category:", category); // Log the current category
  console.log("Fetched Products from Redux:", products); // Log the products fetched from Redux

    
    const leftScroll = () => {
      scrollElement.current.scrollLeft -= 400; // Move left by 300px
    };
  

    const rightScroll = () => {
      scrollElement.current.scrollLeft += 400; // Move right by 300px
    };


  return (
    <div className='container mx-auto px-4 my-6 relative'>


      <h2 className='text-2xl font-semibold py-4'>{category.charAt(0).toUpperCase() + category.slice(1)} Products</h2>
     
      <div className='flex items-center gap-4 md:gap-6 overflow-x-scroll scrollbar-none ' ref={scrollElement}>
      <button className='bg-white shadow-md rounded-full p-1 absolute left-0 text-lg hidden md:block' onClick={leftScroll}><FaAngleLeft/></button>
      <button className='bg-white shadow-md rounded-full p-1 absolute right-0 text-lg hidden md:block' onClick={rightScroll}><FaAngleRight/></button> 
        {
          products.map((product, index) => {
            return (
              <Link to ={`/product/${product?._id}`} className='w-full min-w-[280px] md:min-w-[320px] max-w-[280px]  md:max-w-[320px] bg-white rounded-sm shadow'>
                <div className='bg-slate-200 h-48 p-2 min-w-[280px] md:min-w-[145px] flex justify-center items-center'>
                  <img src={product.images[0]} className='object-scale-down h-full mix-blend-multiply hover:scale-110 transition-all' />
                </div>
                <div className='p-4 grid gap-3'>
                  <h2 className='font-medium text-base md:text-lg text-ellipsis line-clamp-1 text-black '>{product?.productName}</h2>
                  <p className='capitalize text-slate-500'>{product?.category}</p>

                  <div className='flex gap-3'>
                    <p className='text-red-600 font-medium'>{displayINRCurrency(product?.price)}</p>
                    <p className='text-slate-500 font-medium line-through'>{displayINRCurrency(product?.sellingPrice)}</p>
                  </div>
                  <button 
                                className='text-sm bg-red-500 hover:bg-red-800 rounded-full text-white px-3 py-1 mt-2'
                                onClick={(e) => {
                                  e.preventDefault();  // Prevent the default link action
                                  e.stopPropagation();  // Stop the click event from bubbling up
                                  console.log('Add to Cart clicked for product ID:', product?._id);
                                  addtoCart(product?._id, 1);
                                }}>
                                Add to Cart
                            </button>
                </div>
              </Link>

            )
          })
        }
      </div>






    </div>
  );
};

export default VerticalCardProduct;
