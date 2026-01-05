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
    // Fetch the product details using the custom hook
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

    // State for storing existing images fetched from the product
    const [existingFiles, setExistingFiles] = useState([]);

    const submitHandler = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append('productName', input.productName);
        formData.append('brandName', input.brandName);
        formData.append('category', input.category);
        formData.append('description', input.description);
        formData.append('price', input.price);
        formData.append('sellingPrice', input.sellingPrice);

        // Add newly uploaded files to the FormData
        input.files.forEach(file => {
            formData.append("files", file);
        });

        // Log the FormData entries for debugging
        console.log("Form Data before sending:", [...formData.entries()]);

        try {
            const res = await axios.put(`http://localhost:5000/api/update/${productId}`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
                withCredentials: true,
            });
            
            if (res.data.success) {
                dispatch(setProduct(res.data.product)); // Updated product is set in Redux store
                toast.success(res.data.message);
                onClose(); // Close the modal
            } else {
                toast.error("Product update failed");
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Error updating product");
        }
    };

    // Setting the form input fields and existing images from the product details
    useEffect(() => {
        if (product) {
            setInput({
                productName: product.productName || '',
                brandName: product.brandName || '',
                category: product.category || '',
                files: [], // Clear the new uploaded files
                description: product.description || '',
                price: product.price || '',
                sellingPrice: product.sellingPrice || '',
            });

            // Set existing images (if available) from the product
            if (product.images && product.images.length > 0) {
                setExistingFiles(product.images);
            }
        }
    }, [product]);

    const ChangeEventHandler = (e) => {
        const { name, value } = e.target;
        setInput(prevInput => ({ ...prevInput, [name]: value }));
    };

    const handleUploadImage = (e) => {
        const files = Array.from(e.target.files); // Convert FileList to Array
        setInput(prevInput => ({ ...prevInput, files: [...prevInput.files, ...files] })); // Append new files to the existing array
    };

    const handleDeleteImage = (index, type) => {
        if (type === 'existing') {
            setExistingFiles(existingFiles.filter((_, i) => i !== index)); // Delete old image
        } else {
            setInput(prevInput => ({
                ...prevInput,
                files: prevInput.files.filter((_, i) => i !== index) // Delete new image
            }));
        }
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
                        placeholder='Enter product name'
                        name='productName'
                        className='p-2 bg-slate-100 border rounded'
                        value={input.productName}
                        onChange={ChangeEventHandler}
                        required
                    />

                    <label htmlFor='brandName' className='mt-3'>Brand Name :</label>
                    <input
                        type='text'
                        id='brandName'
                        placeholder='Enter brand name'
                        name='brandName'
                        className='p-2 bg-slate-100 border rounded'
                        value={input.brandName}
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
                            value={input.category}
                            onChange={ChangeEventHandler}
                        >
                            <option value="">Select Category</option>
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
                                        multiple
                                        onChange={handleUploadImage}
                                    />
                                </div>
                            </div>
                        </label>

                        <div>
                            {/* Display Existing Images */}
                            {existingFiles.length > 0 ? (
                                <div className='flex flex-wrap gap-2 mt-2'>
                                    {existingFiles.map((fileUrl, index) => (
                                        <div key={index} className='relative group'>
                                            <img
                                                src={fileUrl}
                                                alt={`Product ${index + 1}`}
                                                width={80}
                                                height={80}
                                                className='bg-slate-100 border cursor-pointer'
                                            />
                                            <div
                                                className='absolute bottom-0 right-0 p-1 text-white bg-red-600 rounded-full hidden group-hover:block cursor-pointer'
                                                onClick={() => handleDeleteImage(index, 'existing')}
                                            >
                                                <MdDelete />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className='text-red-600 text-xs'>*Please upload a product image</p>
                            )}

                            {/* Display New Uploaded Images */}
                            {input.files.length > 0 && (
                                <div className='flex flex-wrap gap-2 mt-2'>
                                    {input.files.map((file, index) => (
                                        <div key={index} className='relative group'>
                                            <img
                                                src={URL.createObjectURL(file)} // Use URL.createObjectURL for preview
                                                alt={`Product ${index + 1}`}
                                                width={80}
                                                height={80}
                                                className='bg-slate-100 border cursor-pointer'
                                            />
                                            <div
                                                className='absolute bottom-0 right-0 p-1 text-white bg-red-600 rounded-full hidden group-hover:block cursor-pointer'
                                                onClick={() => handleDeleteImage(index, 'new')}
                                            >
                                                <MdDelete />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    <label htmlFor='price' className='mt-3'>Price :</label>
                    <input
                        type='number'
                        id='price'
                        placeholder='Enter price'
                        name='price'
                        className='p-2 bg-slate-100 border rounded'
                        value={input.price}
                        onChange={ChangeEventHandler}
                        required
                    />

                    <label htmlFor='sellingPrice' className='mt-3'>Selling Price :</label>
                    <input
                        type='number'
                        id='sellingPrice'
                        placeholder='Enter selling price'
                        name='sellingPrice'
                        className='p-2 bg-slate-100 border rounded'
                        value={input.sellingPrice}
                        onChange={ChangeEventHandler}
                        required
                    />

                    <label htmlFor='description' className='mt-3'>Description :</label>
                    <textarea
                        id='description'
                        placeholder='Enter product description'
                        name='description'
                        rows='5'
                        className='p-4 bg-slate-100 border rounded'
                        value={input.description}
                        onChange={ChangeEventHandler}
                        required
                    />

                    <button className='bg-blue-600 w-full py-2 mt-4 rounded text-white'>Update Product</button>
                </form>
            </div>
        </div>
    );
};

export default AdminEditProduct;
