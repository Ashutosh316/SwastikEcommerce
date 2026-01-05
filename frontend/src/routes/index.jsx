import {createBrowserRouter} from 'react-router-dom'
import App from '../App';
import { children } from 'react';
import Home from '../pages/Home';
import Login from '../pages/Login';
import ForgotPassword from '../pages/ForgotPassword';
import SignUp from '../pages/SignUp';
import AdminPanel from '../pages/AdminPanel';
import AllProduct from '../pages/AllProduct';
import AllUsers from '../pages/AllUsers';
import CategoryProduct from '../components/CategoryProduct';
import Product from '../components/Product';
import Cart from '../components/Cart';
import SearchInput from '../components/SearchInput';
import ProtectedRoute from '../pages/ProtectedRoute';
import ResetPassword from '../pages/ResetPassword';

const router = createBrowserRouter([
    {
      path: "/",
      element:  <App/>,

      
       children :[{
        path:"/",
        element:<Home/>
       },

       {
        path:"/login",
        element:<Login/>
       },

       {
        path:"/forgot-password",
        element:<ForgotPassword/>
       },

       {
        path: "/reset-password/:token",
        element:<ResetPassword/>
       },

       {
        path:"/sign-up",
        element:<SignUp/>
       },

       {
        path: "/product-category", // Ensure this matches your CategoryProduct component
        element: <CategoryProduct />
      },

       {
        path:"/product/:id",
        element:<Product/>
       },

       {
        path:"/cart",
        element:<Cart/>
       },

       {
        path:"/search",
        element:<SearchInput/>
       },


       //admin panel
       {
        path:'/admin-panel',
        element:<ProtectedRoute><AdminPanel/></ProtectedRoute>,  

        children:[
          {
            path:'all-users',
            element:<ProtectedRoute><AllUsers/></ProtectedRoute> 
          },

          {
            path:'all-products',
            element:<ProtectedRoute><AllProduct/></ProtectedRoute>
          },

        ]
       }
      
      
      ]
      
      
    },
   
  ]);


  export default router