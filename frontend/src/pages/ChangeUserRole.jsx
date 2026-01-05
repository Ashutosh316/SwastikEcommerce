import React, { useEffect, useState } from 'react'
import { IoMdClose } from "react-icons/io";
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { toast } from 'react-hot-toast';
import { setupdateUserRole } from '../redux/authSlice';


const ChangeUserRole = ({user,onClose}) => {
  // const {user} = useSelector(store=>store.auth)
  const roles = ['general', 'admin']
  const dispatch = useDispatch();
  const [selectedRole, setSelectedRole] = useState(user?.role); //user ki current value

  const updateUserRole = async () => {
    
    console.log("User Object:", user); // Debugging
    console.log("User ID:", user._id);  // Check the ID
    try {

      const res = await axios.put(`http://localhost:5000/api/user/${user._id}`, { role: selectedRole },
        { withCredentials: true })

      if (res.data.success) {
        dispatch(setupdateUserRole(res.data.user));
        toast(res.data.message)
        onClose();


      }
      console.log("User ID:", user._id);

    } catch (error) {
      console.log(error);

    }

  }

    


  return (
    <div className='fixed top-0 bottom-0 left-0 right-0 w-full h-full z-10 flex justify-between items-center bg-slate-200 bg-opacity-50'>
      <div className='mx-auto bg-white shadow-md p-4 w-full max-w-sm'>
        <button className='block ml-auto' onClick={onClose} >
          <IoMdClose />
        </button>
        <h1 className='pb-4 text-lg font-medium'>Change User Role</h1>
        <p>Name:{user?.fullname}</p>
        <p>Email:{user?.email}</p>
        <div className='flex items-center justify-between my-4'>
          <p>Role:</p>
          <select value={selectedRole} onChange={(e) => setSelectedRole(e.target.value)}>
  {roles.map(role => (
    <option key={role} value={role}>{role}</option>
  ))}
</select>
        </div>
        <button className='bg-red-600 text-white w-fit mx-auto block py-1 px-3 rounded-full' onClick={updateUserRole}>Change Role</button>
      </div>

    </div>
  )
}

export default ChangeUserRole