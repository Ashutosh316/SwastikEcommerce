import React, { useEffect, useState } from 'react'
import axios from 'axios'
import loginIcons from '../assest/signin.gif'
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { useDispatch, useSelector } from 'react-redux';
import { setLoading } from '../redux/authSlice';
import { AiOutlineLoading3Quarters } from "react-icons/ai";



const SignUp = () => {
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [input, setInput] = useState({
        fullname: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: "",
        file: "",
    })
    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    }
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const changeFileHandler = (e) => {
        setInput({ ...input, file: e.target.files?.[0] })
    }
    const { loading, user } = useSelector(store => store.auth);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append("fullname", input.fullname);
        formData.append("email", input.email);
        formData.append("password", input.password);
        formData.append("role", input.role);


        if (input.file) {
            formData.append("file", input.file);
        }

        try {
            dispatch(setLoading(true));
            const res = await axios.post('http://localhost:5000/api/register', formData, {
                headers: { 'Content-Type': "multipart/form-data" }, //this we are not sending data as json we are sending data as formData
                withCredentials: true,
            })
            if (res.data.success) {
                navigate("/login")
                toast.success(res.data.message);

            }

            console.log('shsh', input.file); // Check the selected file
        } catch (error) {
            console.log(error);
            toast.error(error.response.data.message);

        } finally {
            dispatch(setLoading(false));
        }




    }

    useEffect(() => {
        if (user) {
            navigate('/');
        }

    }, [])


    return (

        <section id="login">
            <div className='mx-auto container p-4'>
                <div className='bg-white p-5 w-full max-w-sm mx-auto'>
                    <div className='w-20 h-20 mx-auto relative overflow-hidden rounded-full'>
                        <div>
                            <img src={input.file || loginIcons} alt="login icons" />
                        </div>
                        <form>
                            <label>
                                <div className='text-xs bg-opacity-80 bg-slate-200 pb-4 pt-2 cursor-pointer text-center absolute bottom-0 w-full'>
                                    Upload  Photo
                                </div>
                                <input type='file' className='hidden' onChange={changeFileHandler} />
                            </label>
                        </form>
                    </div>


                    <form className='pt-6 flex flex-col gap-2' onSubmit={handleSubmit}>

                        <div className='grid'>
                            <label>Name : </label>
                            <div className='bg-slate-100 p-2'>
                                <input
                                    type='text'
                                    placeholder='enter your name'
                                    name='fullname'
                                    value={input.fullname}
                                    onChange={changeEventHandler}
                                    required
                                    className='w-full h-full outline-none bg-transparent' />
                            </div>
                        </div>
                        <div>
                            <label>Email :</label>
                            <div className='bg-slate-200 p-2 flex'>
                                <input type='email'
                                    value={input.email}
                                    name='email'
                                    placeholder='Enter Email'
                                    className='w-full h-full outline-none bg-transparent'
                                    required
                                    onChange={changeEventHandler} />
                            </div>

                        </div>

                        <div>
                            <label>Password :</label>
                            <div className='bg-slate-200 p-2 flex'>
                                <input type={showPassword ? 'text' : 'password'}
                                    name='password' value={input.password}
                                    placeholder='Enter Password'
                                    className='w-full h-full outline-none bg-transparent'
                                    required
                                    onChange={changeEventHandler} />
                                <div className='cursor-pointer text-xl' onClick={() => setShowPassword((prev) => !prev)}>
                                    <span>
                                        {
                                            showPassword ? (
                                                <FaEyeSlash />
                                            ) : (
                                                <FaEye />
                                            )
                                        }
                                    </span>
                                </div>
                            </div>

                        </div>
                        <div>
                            <label>Confirm Password :</label>
                            <div className='bg-slate-200 p-2 flex'>
                                <input type={showConfirmPassword ? 'text' : 'password'}
                                    name='confirmPassword' value={input.confirmPassword}
                                    placeholder='Enter Confirm Password'
                                    className='w-full h-full outline-none bg-transparent'
                                    required
                                    onChange={changeEventHandler} />
                                <div className='cursor-pointer text-xl' onClick={() => setShowConfirmPassword((prev) => !prev)}>
                                    <span>
                                        {
                                            showConfirmPassword ? (
                                                <FaEyeSlash />
                                            ) : (
                                                <FaEye />
                                            )
                                        }
                                    </span>
                                </div>
                            </div>

                        </div>
                        <div className="flex flex-col mt-4">
                            <label className="flex items-center cursor-pointer">
                                <input
                                    type="radio"
                                    name="role"
                                    value="general"
                                    checked={input.role === 'general'}
                                    onChange={() => setInput({ ...input, role: 'general' })}
                                    className="mr-2"
                                />
                                General
                            </label>
                            <label className="flex items-center cursor-pointer mt-2">
                                <input
                                    type="radio"
                                    name="role"
                                    value="admin"
                                    checked={input.role === 'admin'}
                                    onChange={() => setInput({ ...input, role: 'admin' })}
                                    className="mr-2"
                                />
                                Admin
                            </label>
                        </div>
                        {
                            loading ? <button><AiOutlineLoading3Quarters/>Please Wait...</button> : <button className='bg-red-600  hover:bg-red-700 text-white px-6 py-4 w-full max-w-[150px] rounded-full hover:scale-110 mx-auto block mt-6'>Sign Up</button>
                        }


                    </form>
                    <p className='my-5'>Already have an account ? <Link to={'/login'} className='hover:text-red-900 hover:underline text-red-600'>Login</Link></p>
                </div>



            </div>
        </section>

    )
}

export default SignUp