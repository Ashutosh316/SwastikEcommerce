import React, { useEffect, useState } from 'react';
import { CgClose } from "react-icons/cg";
import productCategory from '../helpers/productCategory';
import { FaCloudUploadAlt } from "react-icons/fa";
import { useDispatch, useSelector } from 'react-redux';
import { setProduct } from '../redux/productSlice';
import axios from 'axios';
import useGetAllProductById from '../hooks/useGetAllProductById';
import { MdDelete } from "react-icons/md";
import { toast } from 'react-hot-toast';

const AdminEditProduct = ({ onClose, productId }) => {
    // Fetch product details based on productId
    useGetAllProductById(productId);

    const dispatch = useDispatch();
    const { product } = useSelector(store => store.product);
    
    const [input, setInput] = useState({
        productName: '',
        brandName: '',
        category: '',
        files: [], // Handle multiple files
        description: '',
        price: '',
        sellingPrice: ''
    });

       // Effect to log the product from Redux whenever it updates
       useEffect(() => {
        console.log("Updated Product from Redux:", product);
    }, [product]);
    
    const submitHandler = async (e) => {
        e.preventDefault();

        // Log the updated input to see what is being sent
        console.log("Submitting Updated Input:", input);

        const formData = new FormData();
        formData.append('productName', input.productName);
        formData.append('brandName', input.brandName);
        formData.append('category', input.category);
        formData.append('description', input.description);
        formData.append('price', input.price);
        formData.append('sellingPrice', input.sellingPrice);

        // Upload files (if any)
        input.files.forEach(file => {
            formData.append("files", file);
        });

        try {
            const res = await axios.post(`http://localhost:5000/api/update-product/${productId}`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
                withCredentials: true,
            });

            console.log("API Response:", res.data);

            if (res.data.success) {
                dispatch(setProduct(res.data.product)); // Update Redux store with the updated product
                toast.success(res.data.message);
            } else {
                toast.error("Product update failed");
            }
        } catch (error) {
            console.error("Update Error:", error);
            toast.error(error.response?.data?.message || "Error updating product");
        }
    };

    useEffect(() => {
        if (product) { // Check if product is not null
            console.log("Fetched Product:", product); // Log the fetched product
            setInput({
                productName: product.productName || "",
                brandName: product.brandName || "",
                category: product.category || "",
                files: product.files || [], // Ensure it's an empty array if null
                description: product.description || "",
                price: product.price || "",
                sellingPrice: product.sellingPrice || "",
            });
        }
    }, [product]);

    const ChangeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    };

    const handleUploadImage = (e) => {
        const files = Array.from(e.target.files); // Convert FileList to Array
        setInput({ ...input, files: [...input.files, ...files] }); // Append new files to the existing array
    };

    const handleDeleteProductImage = (index) => {
        const updatedFiles = input.files.filter((_, i) => i !== index); // Remove the file at the specified index
        setInput({ ...input, files: updatedFiles });
    };

    return (
        <div className='fixed w-full h-full bg-slate-200 bg-opacity-35 top-0 left-0 right-0 bottom-0 flex justify-center items-center'>
            <div className='bg-white p-4 rounded w-full max-w-2xl h-full max-h-[80%] overflow-hidden'>
                <div className='flex justify-between'>
                    <h2 className='font-bold text-lg'>Edit Product</h2>
                    <div className='w-fit ml-auto hover:text-red-600 cursor-pointer' onClick={onClose}>
                        <CgClose />
                    </div>
                </div>

                <form className='grid p-4 gap-2 overflow-y-scroll h-full pb-5' onSubmit={submitHandler}>
                    {/* Product Name */}
                    <label htmlFor='productName'>Product Name :</label>
                    <input
                        type='text'
                        id='productName'
                        placeholder='enter product name'
                        name='productName'
                        className='p-2 bg-slate-100 border rounded'
                        value={input.productName} // Controlled input
                        onChange={ChangeEventHandler}
                        required
                    />

                    <label htmlFor='brandName' className='mt-3'>Brand Name :</label>
                    <input
                        type='text'
                        id='brandName'
                        placeholder='enter brand name'
                        name='brandName'
                        className='p-2 bg-slate-100 border rounded'
                        value={input.brandName} // Controlled input
                        onChange={ChangeEventHandler}
                        required
                    />

                    {/* Category */}
                    <div className='mt-3'>
                        <label htmlFor="category">Category:</label>
                        <select
                            name="category"
                            id="category"
                            className='p-2 bg-slate-100 border rounded w-full'
                            value={input.category} // Controlled input
                            onChange={ChangeEventHandler}
                        >
                            <option value="">Select Category</option> {/* Default option */}
                            {productCategory.map((product) => (
                                <option key={product.id} value={product.value}>
                                    {product.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Product Image */}
                    <div className='mt-3'>
                        <label htmlFor='uploadImageInput'>Product Image :</label>
                        <label htmlFor="uploadImageInput">
                            <div className='p-2 bg-slate-100 border rounded h-32 w-full flex justify-center items-center cursor-pointer'>
                                <div className='text-slate-500 flex justify-center items-center flex-col gap-2'>
                                    <span className='text-4xl'><FaCloudUploadAlt /></span>
                                    <input
                                        type="file"
                                        id='uploadImageInput'
                                        className='hidden'
                                        multiple // Allow multiple file selection
                                        onChange={handleUploadImage}
                                    />
                                </div>
                            </div>
                        </label>
                        <div>
                            {/* Display Images if Available */}
                            {input.files.length > 0 ? (
                                <div className='flex flex-wrap gap-2 mt-2'>
                                    {input.files.map((file, index) => (
                                        <div key={index} className='relative group'>
                                            <img
                                                src={URL.createObjectURL(file)}
                                                alt={`Product ${index + 1}`}
                                                width={80}
                                                height={80}
                                                className='bg-slate-100 border cursor-pointer'
                                            />
                                            <div className='absolute bottom-0 right-0 p-1 text-white bg-red-600 rounded-full hidden group-hover:block cursor-pointer'
                                                onClick={() => handleDeleteProductImage(index)} // Call delete handler with index
                                            >
                                                <MdDelete />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className='text-red-600 text-xs'>*Please upload a product image</p>
                            )}
                        </div>
                    </div>

                    <label htmlFor='price' className='mt-3'>Price :</label>
                    <input
                        type='number'
                        id='price'
                        placeholder='enter price'
                        name='price'
                        className='p-2 bg-slate-100 border rounded'
                        value={input.price} // Controlled input
                        onChange={ChangeEventHandler}
                        required
                    />

                    <label htmlFor='sellingPrice' className='mt-3'>Selling Price :</label>
                    <input
                        type='number'
                        id='sellingPrice'
                        placeholder='enter selling price'
                        name='sellingPrice'
                        className='p-2 bg-slate-100 border rounded'
                        value={input.sellingPrice} // Controlled input
                        onChange={ChangeEventHandler}
                        required
                    />

                    <label htmlFor='description' className='mt-3'>Description :</label>
                    <textarea
                        className='h-28 bg-slate-100 border resize-none p-1'
                        placeholder='enter product description'
                        rows={3}
                        name='description'
                        value={input.description} // Controlled input
                        onChange={ChangeEventHandler}
                    ></textarea>

                    <button type='submit' className='px-3 py-2 bg-red-600 text-white mb-10 hover:bg-red-700'>Update Product</button>
                </form>
            </div>
        </div>
    );
}

export default AdminEditProduct;
