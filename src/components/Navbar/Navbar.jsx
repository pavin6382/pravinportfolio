import React from 'react'
import './Navbar.css'
import { ImHome } from "react-icons/im";
import { FaUserAlt } from "react-icons/fa";
import { IoBook } from "react-icons/io5";
import { RiServiceFill } from "react-icons/ri";
import { FaPhone } from "react-icons/fa6";
import { useState } from 'react';

const Navbar = ({ onNavClick }) => {
  const [activeNav,setActiveNav]=useState('#')
  
  return (
    <nav>
      <a href="#" onClick={()=> {setActiveNav('#'); onNavClick();}} className={activeNav === '#' ? 'active' :''}><ImHome /></a>
      <a href="#About" onClick={()=> {setActiveNav('#About'); onNavClick();}} className={activeNav === '#About' ? 'active' :''} ><FaUserAlt /></a>
      <a href="#Experience" onClick={()=> {setActiveNav('#Experience'); onNavClick();}} className={activeNav === '#Experience' ? 'active' :''}><IoBook /></a>
      <a href="#Services" onClick={()=>{setActiveNav('#Services'); onNavClick();}} className={activeNav === '#Services'?  'active' :''} ><RiServiceFill /></a>
      <a href="#Contact" onClick={()=> {setActiveNav('#Contact'); onNavClick();}} className={activeNav === '#Contact' ? 'active' :''}><FaPhone /></a>



      </nav>
  )
}

export default Navbar