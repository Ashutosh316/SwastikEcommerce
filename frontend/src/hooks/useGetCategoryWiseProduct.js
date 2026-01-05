
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import axios from 'axios';
import { setCategoryWiseProducts } from '../redux/productSlice';

const useFetchCategoryWiseProducts = (category) => {
    console.log('Category:', category);
    const dispatch = useDispatch();

    useEffect(() => {
        const fetchCategoryProducts = async () => {
            try {
                const categoryName = category.replace(/^=/, ''); // Remove the equals sign from the category parameter
                 const res = await axios.get(`http://localhost:5000/api/get-categoryWise-product/${categoryName}`, {
                 withCredentials: true, 
        });
        console.log("redux data", res.data.products)
 
                if(res.data.success){
                    dispatch(setCategoryWiseProducts({ category, products: res.data.products }));
                 
                    
                }
              
            } catch (error) {
                console.error('Error fetching category products:', error);
            }
        };

            fetchCategoryProducts();
        
    }, [category, dispatch]); // Add dispatch to the dependency array
};

export default useFetchCategoryWiseProducts;
