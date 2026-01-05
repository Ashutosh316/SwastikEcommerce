import React, { useEffect, useState } from 'react'
import loginIcons from '../assest/signin.gif'
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { setLoading, setUser } from '../redux/authSlice';
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { toast } from 'react-hot-toast';

const Login = () => {
    const [showPassword, setShowPassword] = useState(false)
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const {loading , user} = useSelector(store=>store.auth);
    const [input, setInput] = useState({
        email: '',
        password: '',
        role:''
    })
    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
           dispatch(setLoading(true))
            const res = await axios.post('http://localhost:5000/api/login',input,{
                headers:{
                    "Content-Type":"application/json"
                },
                withCredentials:true,
            });
            if(res.data.success){
             dispatch(setUser(res.data.user));
             console.log("Dispatching user:", res.data.user);
             navigate("/")
             toast.success(res.data.message);
             
                
            }
            
        } catch (error) {
            console.log(error);
            
        }finally{
            dispatch(setLoading(false));
        }
       

    }

    useEffect(()=>{
        if(user){
            navigate('/');
       }
    
      },[])


    return (

        <section id="login">
            <div className='mx-auto container p-4'>
                <div className='bg-white p-5 w-full max-w-sm mx-auto py-5'>
                    <div>
                        <img src={loginIcons} alt="login icons" className='w-20 h-20 mx-auto' />
                    </div>
                  
                    <form className='pt-6 flex flex-col gap-2' onSubmit={handleSubmit}>
                        <div>
                            <label>Email :</label>
                            <div className='bg-slate-200 p-2 flex'>
                                <input type='email' value={input.email} 
                                 name='email' placeholder='Enter Email'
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

                            <Link to={'/forgot-password'} className='block w-fit ml-auto hover:underline hover:text-red-600 '>Forgot Password ?</Link>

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
                           loading ? <button><AiOutlineLoading3Quarters/>Please Wait...</button>:<button className='bg-red-600  hover:bg-red-700 text-white px-6 py-4 w-full max-w-[150px] rounded-full hover:scale-110 mx-auto block mt-6'>Login</button>
                        }
                       
                    </form>
                    <p className='my-5'>Don't have an account ? <Link to={'/sign-up'} className='hover:text-red-900 hover:underline text-red-600'>Sign Up</Link></p>
                </div>



            </div>
        </section>

    )
}

export default Login