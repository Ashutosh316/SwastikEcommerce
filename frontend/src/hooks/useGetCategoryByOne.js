import axios from 'axios'
import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { setCategoryOne } from '../redux/productSlice';

const useGetCategoryByOne = () => {
  
const dispatch = useDispatch();
    useEffect(()=>{

        const fetchGetCategoryProduct = async ()=>{
            try {
                const res = await axios.get('http://localhost:5000/api/get-category-products',{
                    withCredentials: true
                })
                // console.log("skjdfj",res.data.products);
                if(res.data.success){
                    dispatch(setCategoryOne(res.data.products));
                  
                    
                }
            } catch (error) {
                console.log(error);
                
            }
        }
        fetchGetCategoryProduct();
    },[])
}

export default useGetCategoryByOne