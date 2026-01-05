import React, { useEffect, useState } from 'react'
import Logo from './Logo'
import { IoSearchSharp } from "react-icons/io5";
import { FaRegUserCircle } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setUser } from '../redux/authSlice';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import useCart from '../hooks/Cart/useCart';
import { GrSearch } from "react-icons/gr";
import { setSearchQuery } from '../redux/productSlice';

const Header = () => {
  const { user } = useSelector(store => store.auth)
  const {cartCount} = useSelector(store=>store.cart)
  const {getCartCount} = useCart();
  const [query , setQuery] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();




  useEffect(()=>{
    if(user){
      getCartCount();   // Fetch cart count when user is logged in
    }
  }, [user , getCartCount]);


  const logoutHandler = async () => {
    try {

      const res = await axios.get('http://localhost:5000/api/logout', {
        withCredentials: true
      })
      console.log("hdshdsh",res.data);
      
      if (res.data.success) {
        dispatch(setUser(null));
        navigate("/")
        toast.success(res.data.message);

      }

    } catch (error) {
      console.log(error);


    }

  }

  const searchHandler=(e)=>{
    e.preventDefault(); // Prevent the default form submission
   dispatch(setSearchQuery(query));
   navigate('/search')
 
  }
  return (
    <header className='h-16 shadow-md bg-white p-[40px]'>
      <div className='h-full container mx-auto flex items-center px-4 justify-between'>
        <Link to={"/"}>
          <div>
            <Logo w={90} h={50} />
          </div>
        </Link>

        <div className='hidden lg:flex items-center w-full justify-between max-w-sm border rounded-full focus-within:shadow pl-2'>
                <input type='text' placeholder='search product here...' className='w-full outline-none' onChange={(e)=>setQuery(e.target.value)}/>
                <div className='text-lg min-w-[50px] h-8 bg-red-600 flex items-center justify-center rounded-r-full text-white'onClick={searchHandler}>
                  <GrSearch />
                </div>
            </div>


        <div className='flex gap-7 items-center'>
          {/* User Profile Icon */}
          <div className='text-3xl cursor-pointer'>
            {user && user.profilePic ? (
              <img
                src={user.profilePic}
                alt={user?.name}
                className='w-10 h-10 rounded-full'
              />
            ) : (
              <FaRegUserCircle />
            )}
          </div>

          {/* Cart Icon */}
          {user && (
            <Link to={'/cart'} className='text-2xl relative'>
              <span><FaShoppingCart /></span>
              <div className='bg-red-600 text-white w-5 h-5 flex items-center justify-center rounded-full p-1 absolute -top-2 -right-3'>
                <p className='text-sm'>{cartCount}</p>
              </div>
            </Link>
          )}

          {/* Login/Logout Button */}
          <div>
            {!user ? (
              <Link to={'/login'} className='bg-red-600 px-3 py-1 rounded-full text-white hover:bg-red-900'>Login</Link>
            ) : (
              <button onClick={logoutHandler} className='bg-red-600 px-3 py-1 rounded-full text-white hover:bg-red-900'>Logout</button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header