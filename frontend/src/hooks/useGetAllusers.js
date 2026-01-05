import React, { useEffect } from 'react'
import { setAllUser } from '../redux/authSlice';
import { useDispatch } from 'react-redux'
import axios from 'axios'

const useGetAllusers = () => {
  const  dispatch = useDispatch();

  useEffect(() => {


    const getAllUsers = async () => { // Function ko useEffect ke andar define karo
      try {
        const res = await axios.get('http://localhost:5000/api/allUsers', {
          withCredentials: true
        });

        if (res.data.success) {
          dispatch(setAllUser(res.data.users)); // Redux me users ko dispatch kar rahe hain
          console.log(res.data.users); // Console me users ko print kar rahe hain
        }

      } catch (error) {
        console.log(error); // Error ko handle kar rahe hain
      }
    };

    getAllUsers();

    },[])
}

export default useGetAllusers