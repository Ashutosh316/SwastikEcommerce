import React, { useState } from 'react';
import displayINRCurrency from '../helpers/dispayCurrency';
import { MdModeEditOutline } from "react-icons/md";
import AdminEditProduct from './AdminEditProduct';

const AdminProductCard = ({ product }) => {
  const [editProduct , setEditProduct]= useState(false )
  
  return (
    <div className='bg-white rounded p-4'>
      <div className='w-40'> {/* Use flex-col to stack items vertically */}
        <div className='w-32 h-32 flex justify-center items-start'> {/* Align items to the top */}
          <img src={product?.images[0]} width={120} height={120} className='mx-auto object-fill h-full' /> {/* Adjust object-fill to object-cover */}
        </div>
        <h1 className='text-ellipsis line-clamp-2'>{product.productName}</h1> {/* Center the title */}
        <div>
          <p className='font-semibold'>
            {
              displayINRCurrency(product.sellingPrice)
            }

          </p>
          <div className='w-fit ml-auto p-2 bg-green-500 rounded-full hover:text-white cursor-pointer' onClick={()=>setEditProduct(true)}>
          <MdModeEditOutline/>
          </div>
        </div>

      </div>
      {
        editProduct &&(
          <AdminEditProduct  productId={product._id} onClose={()=>setEditProduct(false)}/>
        )
      }

    
    </div>
  );
}

export default AdminProductCard;
