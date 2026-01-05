import React, { useState } from 'react'

import useGetAllusers from '../hooks/useGetAllusers'
import { useSelector } from 'react-redux';
import { MdModeEdit } from "react-icons/md";
import ChangeUserRole from './ChangeUserRole';

const AllUsers = () => {
  const {allUser} = useSelector(Store=>Store.auth)
  const [selectedUser , setSelectedUser]=useState(null);

  useGetAllusers();

  const handleEditClick = (user) => {
    setSelectedUser(user); // Set selected user when edit button is clicked
  };

  
  return (
    <div className='bg-white pb-4'>
      <table className='w-full border-collapse '>
        <thead>
          <tr className='bg-black text-white'>
            <th className='border px-4 py-2'>Sr.</th>
            <th className='border px-4 py-2'>Name</th>
            <th className='border px-4 py-2'>Email</th>
            <th className='border px-4 py-2'>Role</th>
            <th className='border px-4 py-2'>Created Date</th>
            <th className='border px-4 py-2'>Action</th>
        
          </tr>
        </thead>
        <tbody className=''>
          {
            Array.isArray(allUser) && allUser.map((user, index) => {
              return (
                   <tr key={user._id} className='text-center even:bg-gray-100 odd:bg-white'>
                  <td className='border px-4 py-2'>{index+1}</td>
                  <td className='border px-4 py-2'>{user?.fullname}</td>
                  <td className='border px-4 py-2'>{user?.email}</td>
                  <td className='border px-4 py-2'>{user?.role}</td>
                  <td className='border px-4 py-2'>{user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}</td>
                  <td><button onClick={()=>handleEditClick(user)} className='bg-green-100 p-2 rounded-full cursor-pointer hover:bg-green-500 hover:text-white'><MdModeEdit/></button></td>
                </tr>
              )
            })
          }
           
          

        </tbody>
      </table>
        {/* Pass selected user to ChangeUserRole */}
        {
          selectedUser&&<ChangeUserRole user={selectedUser} onClose={()=>setSelectedUser(null)}/>
        }
      
    </div>
  )
}

export default AllUsers