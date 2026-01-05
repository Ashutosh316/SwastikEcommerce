import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { setAllProduct } from '../redux/productSlice';

const useGetAllProducts = () => {
  const  dispatch = useDispatch();
  const {searchQuery} = useSelector(store=>store.product)

  

  useEffect(() => {


    const getAllProductS = async () => { // Function ko useEffect ke andar define karo
      try {
        const res = await axios.get(`http://localhost:5000/api/get-products?search=${searchQuery}`, {
          withCredentials: true
        });

        if (res.data.success) {
          dispatch(setAllProduct(res.data.products)); // Redux me users ko dispatch kar rahe hain
          console.log(res.data.products); // Console me users ko print kar rahe hain
        }

      } catch (error) {
        console.log(error); // Error ko handle kar rahe hain
      }
      
    };

    getAllProductS();

    },[])
}

export default useGetAllProducts