import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast';


const ForgotPassword = () => {
  const [email , setEmail]=useState("");

  const handlingSubmit= async (e)=>{
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/forgot-password',{email});
      console.log("forgotpass",res);
      if(res.data.success){
        toast.success(res.data.message)
      }
      
    } catch (err) {
      console.log(err);
      toast.error(err.response?.data?.message || "Something went wrong. Please try again."
    );
      
    }
  }

  return (
    <div className='min-h-[500px] flex justify-center bg-gray-100 px-4'>
      <div className="w-full max-w-[500px] bg-white rounded-lg p-8">
      <h2 className='text-2xl font-semibold text-center text-gray-800 mb-4'>Forgot Password</h2>
      <p className='mt-[30px] text-gray-500 text-center'>Enter your registered email to receive a password reset link.</p>
      <form className='mt-[10px]' onSubmit={handlingSubmit}>
        <input 
        
        type="email"
        placeholder='please enter your email'
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
        required
        className='w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none '
        />
        

        <button type='submit' className='mt-3 text-blue-600'>Send reset link</button>
        
      </form>
    </div>
     </div>
  )
}

export default ForgotPassword