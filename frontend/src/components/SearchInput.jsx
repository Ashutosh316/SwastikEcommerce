import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import useGetAllProducts from '../hooks/useGetAllProduct'
import { setSearchQuery } from '../redux/productSlice'
import SearchVerticalCard from './SearchVerticalCard'

const SearchInput = () => {
  const { allProducts } = useSelector(store => store.product)

  useGetAllProducts();
  const dispatch = useDispatch();

  useEffect(() => {
    return () => {
      dispatch(setSearchQuery(""));
    }
  })





  return (
    <div className='container mx-auto p-4'>

      <p className='text-lg font-semibold my-3'>Search Results :{allProducts.length} </p>

      {
        allProducts?.length===0&&(
          <p className='bg-white text-lg text-center p-4'>No Products found...</p>
        )
      }

      {
        allProducts?.length !==0 &&(
          <SearchVerticalCard allProducts={allProducts}/>
        )
      }

    </div>
  )
}

export default SearchInput