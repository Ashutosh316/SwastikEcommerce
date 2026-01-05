import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { setCategoryWiseProducts } from '../redux/productSlice'; // Adjust the path as necessary

const useFilterCategoryWiseProducts = (selectedCategories) => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('/api/products/filter-products', {
          method: 'POST', // Specify the method
          headers: {
            'Content-Type': 'application/json', // Set content type to JSON
          },
          body: JSON.stringify({
            category: selectedCategories, // Send the selected categories
          }),
        });

        const data = await response.json(); // Parse the JSON response

        if (data.success) {
          dispatch(setCategoryWiseProducts(data.products)); // Update Redux store with products
        } else {
          console.error('No products found for the specified categories.');
        }
      } catch (error) {
        console.error('Error fetching category-wise products:', error);
      }
    };

    if (selectedCategories.length > 0) {
      fetchProducts(); // Call the fetch function if categories are selected
    }
  }, [selectedCategories, dispatch]);
};

export default useFilterCategoryWiseProducts;
