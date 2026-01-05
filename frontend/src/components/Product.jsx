import React, { useEffect, useState } from 'react';
import useGetAllProductById from '../hooks/useGetAllProductById';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FaStar, FaStarHalf } from "react-icons/fa";
import displayINRCurrency from '../helpers/dispayCurrency';
import RecommandCategoryProduct from './RecommandCategoryWiseProduct';
import useCart from '../hooks/Cart/useCart';

const Product = () => {
  const { id } = useParams();  // Get the product ID from the URL parameters
  const { product } = useSelector(store => store.product);
  const [hoveredImage, setHoveredImage] = useState(null); // State to track the hovered image
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 }); // To track the position of the cursor on the image
  const [isZooming, setIsZooming] = useState(false); // To toggle zoom effect

  useGetAllProductById(id);
  const { addtoCart } = useCart(); 

  useEffect(() => {
    if (product && product.images && product.images.length > 0) {
      setHoveredImage(product.images[0]); // Default to the first image
    }
  }, [product]);

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.target.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPosition({ x, y });
  };

  return (
    <div className='container mx-auto p-4'>
      <div className='min-h-[200px] flex flex-col lg:flex-row gap-4'>
        
        <div className='h-96 flex flex-col lg:flex-row-reverse gap-4'>
          
          {/** Main image with zoom */}
          <div
            className='h-[300px] w-[300px] lg:h-96 lg:w-96 bg-slate-200 relative p-2 overflow-hidden'
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsZooming(true)}
            onMouseLeave={() => setIsZooming(false)}
          >
            <img
              src={hoveredImage}
              className={`w-full h-full mix-blend-multiply object-contain ${isZooming ? 'scale-[2]' : 'scale-100'}`} 
              style={{
                transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`,
              }}
              alt={product ? product.name : 'Product'}
            />
          </div>
          
          {/** Small product images */}
          <div className='flex gap-2 lg:flex-col h-full overflow-auto'>
            {product && product.images ? (
              product.images.map((imageUrl, index) => (
                <div key={index} className='h-20 w-20 bg-slate-200 rounded p-1'
                  onMouseEnter={() => setHoveredImage(imageUrl)}
                >
                  <img
                    src={imageUrl}
                    alt={product.name}
                    className='w-full h-full object-scale-down mix-blend-multiply cursor-pointer'
                  />
                </div>
              ))
            ) : (
              <div>No images available</div>
            )}
          </div>
        </div>

        {/** Product details */}
        <div>
          <p className='bg-red-200 text-red-600 px-2 rounded-full inline-block w-fit'>{product?.brandName}</p>
          <h2 className='text-2xl lg:text-4xl font-medium'>{product?.productName}</h2>
          <p className='capitalize text-slate-400'>{product?.category}</p>
          <div className='text-red-600 gap-2 flex items-center'>
            <FaStar/><FaStar/><FaStar/><FaStar/><FaStarHalf/>
          </div>
          <div className='flex gap-2 items-center text-2xl lg:text-3xl font-medium my-1'>
            <p className='text-red-600'>{displayINRCurrency(product?.price)}</p>
            <p className='text-slate-400 line-through'>{displayINRCurrency(product?.sellingPrice)}</p>
          </div>
          <div className='flex gap-3 items-center my-2'>
            <button className='text-red-600 font-medium border-2 border-red-600 rounded px-2 py-1 min-w-[120px] hover:bg-red-600 hover:text-white'>Buy</button>
            <button className='text-sm bg-red-600 hover:bg-red-700 text-white px-3 py-0.5 rounded-full'  onClick={(e) => {
                                  e.preventDefault();  // Prevent the default link action
                                  e.stopPropagation();  // Stop the click event from bubbling up
                                  console.log('Add to Cart clicked for product ID:', product?._id);
                                  addtoCart(product?._id, 1);
                                }}>Add to Cart</button>
          </div>
          <div>
            <p className='text-slate-600 font-medium py-1'>Description:</p>
            <p>{product?.description}</p>
          </div>
        </div>
      </div>
     {
      product?.category &&(
        <RecommandCategoryProduct category={product?.category} heading={"Recommand Products"} />
      )
     }
    </div>
  );
};

export default Product;
