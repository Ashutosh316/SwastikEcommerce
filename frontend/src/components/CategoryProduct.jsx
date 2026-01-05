import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import useFetchCategoryWiseProducts from '../hooks/useGetCategoryWiseProduct';
import productCategory from '../helpers/productCategory';
import VerticalCard from './VerticalCard';
import { setCategoryWiseProducts } from '../redux/productSlice';

const CategoryProduct = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const queryParams = new URLSearchParams(location.search);
  const categoryFromURL = queryParams.get('category');
  const [selectedCategories, setSelectedCategories] = useState(categoryFromURL ? [categoryFromURL] : []);
  const [sortBy, setSortBy] = useState(''); // State to track sorting order

  // Fetch category-wise products initially
  useFetchCategoryWiseProducts(categoryFromURL);

  // Using the combined state for all selected categories
  const allCategoryWiseProducts = useSelector(state => 
    selectedCategories.reduce((acc, category) => {
      const products = state.product.categories[category] || [];
      return [...acc, ...products]; // Combine products from all categories
    }, [])
  );

  // Sorting products based on selected sorting option (Price)
  const sortedProducts = allCategoryWiseProducts.sort((a, b) => {
    if (sortBy === 'asc') {
      return a.price - b.price; // Low to high
    } else {
      return b.price - a.price; // High to low
    }
  });

  // Function to handle category checkbox change
  
const handleCategoryChange = async (category) => {
  let updatedCategories;
  
  if (selectedCategories.includes(category)) {
    updatedCategories = selectedCategories.filter(item => item !== category);
  } else {
    updatedCategories = [...selectedCategories, category];
  }

  setSelectedCategories(updatedCategories);

  const searchParams = new URLSearchParams();
  updatedCategories.forEach(cat => searchParams.append('category', cat));
  navigate(`?${searchParams.toString()}`);

  // Axios POST request in traditional style
  try {
    console.log("Fetching products for categories:", updatedCategories); // Debug log
    const response = await axios.post('http://localhost:5000/api/filter', {
      categories: updatedCategories, // Send all selected categories
    });

    const data = response.data;
    console.log("Fetched data:", data);

    if (data.success) {
      dispatch(setCategoryWiseProducts({ category: updatedCategories, products: data.products }));
    } else {
      console.error('No products found for the specified categories.');
    }
  } catch (error) {
    console.error('Error fetching category-wise products:', error);
  }
};

  // Function to handle sorting change
  const handleSortChange = (event) => {
    setSortBy(event.target.value); // Update sorting state
  };

  return (
    <div className='container mx-auto p-4'>
      <div className='lg:grid lg:grid-cols-[200px,1fr] lg:gap-4'>
        {/*** Left side (hidden on small screens) ***/}
        <div className='hidden lg:block bg-white p-2 min-h-[calc(100vh-120px)] overflow-y-scroll'>
          <div>
            <h3 className='text-base uppercase font-medium text-slate-500 border-b pb-1 border-slate-300'>Sort by</h3>
            <form className='text-sm flex flex-col gap-2 py-2'>
              {/* Sort radio buttons */}
              <div className='flex items-center gap-3'>
                <input
                  type='radio'
                  name='sortBy'
                  value='asc'
                  checked={sortBy === 'asc'}
                  onChange={handleSortChange}
                />
                <label>Price - Low to High</label>
              </div>

              <div className='flex items-center gap-3'>
                <input
                  type='radio'
                  name='sortBy'
                  value='dsc'
                  checked={sortBy === 'dsc'}
                  onChange={handleSortChange}
                />
                <label>Price - High to Low</label>
              </div>
            </form>
          </div>

          <div>
            <h3 className='text-base uppercase font-medium text-slate-500 border-b pb-1 border-slate-300'>Category</h3>
            <form className='text-sm flex flex-col gap-2 py-2'>
              {productCategory.map((categoryName, index) => (
                <div key={index} className='flex items-center gap-2'>
                  <input
                    type='checkbox'
                    name='category'
                    id={categoryName.value}
                    checked={selectedCategories.includes(categoryName.value)}
                    onChange={() => handleCategoryChange(categoryName.value)}
                  />
                  <label htmlFor={categoryName.value}>{categoryName.label}</label>
                </div>
              ))}
            </form>
          </div>
        </div>

        {/*** Right side - Product listing (Visible on all screens) ***/}
        <div className='px-4'>
          <p className='font-medium text-slate-800 text-lg my-2'>
            Search Results: {sortedProducts.length}
          </p>
          
          <div className='min-h-[calc(100vh-120px)] overflow-y-scroll max-h-[calc(100vh-120px)]'>
            {sortedProducts.length > 0 ? (
              <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
                {sortedProducts.map((product, index) => (
                  <div key={index} className='w-full max-w-sm mx-auto'>
                    <VerticalCard product={product} />
                  </div>
                ))}
              </div>
            ) : (
              <p>No products found for these categories.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryProduct;
