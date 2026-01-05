import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import axios from 'axios';
import { setProduct } from '../redux/productSlice';

const useGetAllProductById = (productId) => {
    const dispatch = useDispatch();

    useEffect(() => {
    

        const fetchProduct = async () => {
            try {
                
                const res = await axios.get(`http://localhost:5000/api/getbyId/${productId}`, {
                    withCredentials: true
                });

                console.log("Fetched Product: ", res.data.product);
                if (res.data.success) {
                    dispatch(setProduct(res.data.product)); // Save to Redux
                } else {
                    console.error("Failed to fetch product:", res.data.message);
                }
            } catch (error) {
                console.error("Error fetching product:", error.response?.data || error.message); // Log detailed error response
            }
        };

        fetchProduct(); // Fetch product
    }, [productId, dispatch]);
}

export default useGetAllProductById;
