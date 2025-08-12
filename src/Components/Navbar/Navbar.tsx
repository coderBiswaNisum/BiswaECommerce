import React from 'react'
import logoImg from '../../assets/react.svg'
import { FaRegUserCircle } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import { RiStore2Line } from "react-icons/ri";
import { CiSearch } from "react-icons/ci";
import { CiMenuKebab } from "react-icons/ci";

import './Navbar.css'
import '../../vite-env.d.ts'


function Navbar() {
  return (
   <div>
    <ul style={{display:'flex',justifyContent:'space-around', alignItems:'center', padding:'10px',backgroundColor:'#eaf5ffff',margin:'auto',paddingTop:'1rem',paddingBottom:'1rem'}}>
      <li><img src={logoImg}  style={{height: '40px'}}/></li>
      <li style={{flexBasis:'40%'}}><input type="search" placeholder=' 🔍︎ Search for products, brands and more'/></li>
      <li><FaRegUserCircle />Login</li>
      <li><IoCartOutline />Cart</li>
      <li><RiStore2Line />Become a Seller</li>  
      <li><CiMenuKebab /></li>    
    </ul>
   </div>
  )
}

export default Navbar
