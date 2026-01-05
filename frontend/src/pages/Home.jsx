import React, { useEffect, useSyncExternalStore } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import CategoryList from '../components/CategoryList'
import BannerProduct from '../components/BannerProduct'
import HorizontalCardProduct from './HorizontalCardProduct'
import VerticalCardProduct from './VerticalCardProduct'


const Home = () => {
  const {user}= useSelector(store=>store.auth)
 
  const navigate = useNavigate();

  


  
// const categories = [
//   'Mouse',
//   'camera',
//   'cricket',
//   'earphones',
//   'mobiles',
//   'printers',
//   'processor',
//   'refrigerator',
//   'speakers',
//   'televisions',
//   'trimmers',
//   'watches',
 
// ];

  useEffect(()=>{
    if(user?.role === 'admin'){
      navigate('/admin-panel');
    }

  },[])
  return (
    <div>
      <CategoryList/>
      <BannerProduct/>
      <HorizontalCardProduct category={"airpodes"} heading={"Top's Airpodes"}/>
      <HorizontalCardProduct category={"watches"} heading={"Popular's Watches"}/>

      <VerticalCardProduct category={"mobiles"} heading={"Mobiles"}/>
      <VerticalCardProduct category={"Mouse"} heading={"Mouse"}/>
      <VerticalCardProduct category={"televisions"} heading={"Televisions"}/>
      <VerticalCardProduct category={"camera"} heading={"Camera & Photography"}/>
      {/* <VerticalCardProduct category={"earphones"} heading={"Wired Earphones"}/> */}
      <VerticalCardProduct category={"speakers"} heading={"Bluetooth Speakers"}/>
      <VerticalCardProduct category={"refrigerator"} heading={"Refrigerator"}/>
      <VerticalCardProduct category={"trimmers"} heading={"Trimmers"}/>
    </div>
  )
}

export default Home