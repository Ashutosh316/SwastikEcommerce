import React, { useState } from 'react'
import UploadProduct from './UploadProduct';
import useGetAllProducts from '../hooks/useGetAllProduct';
import { useSelector } from 'react-redux';
import AdminProductCard from './AdminProductCard';

const AllProduct = () => {
  const [openUploadProduct, setOpenUploadProduct] = useState(false);
  const { allProducts } = useSelector(store => store.product)
  useGetAllProducts();
  return (
    <div>
      <div className='bg-white py-2 px-4 flex justify-between items-center'>
        <h2 className='font-bold text-lg'>All Products</h2>
        <button onClick={() => setOpenUploadProduct(true)} className='border-2 border-red-600 text-red-600 hover:bg-red-600 rounded-full px-2 py-1 block hover:text-white'>Upload Product</button>

      </div>
      {
        openUploadProduct && (
          <UploadProduct onClose={() => setOpenUploadProduct(false)} />
        )

      }

      <div className='flex flex-wrap items-start gap-5 py-4 h-[calc(100vh-190px)] overflow-y-scroll'>
        {
          allProducts.map((product) => (
            <AdminProductCard key={product._id} product={product} />
          ))
        }
      </div>
    </div>


  )




}

export default AllProduct