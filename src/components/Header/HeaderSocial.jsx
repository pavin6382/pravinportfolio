import React from 'react'
import { FiLinkedin } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { IoLogoWhatsapp } from "react-icons/io";
import './Header.css'
const HeaderSocial = () => {
  return (
    <div className="headerSocial">
        <a href="https://www.linkedin.com/in/pravin-raj-m-4ab91b290/" rel="noopener noreferrer" target='_blank' ><FiLinkedin /></a>
        <a href="https://github.com/pavin6382" rel="noopener noreferrer"  target='_blank' ><FaGithub /></a>
        <a href="https://www.instagram.com/uni_verse_of_hope/" rel="noopener noreferrer"  target='_blank' ><FaInstagram /></a>
        <a href="https://wa.me/916382775813?text=Hello%20Pravin%2C%20I%20saw%20your%20portfolio" target='_blank' rel="noopener noreferrer" >
        <IoLogoWhatsapp /> 
        </a>
    </div>
  )
}

export default HeaderSocial