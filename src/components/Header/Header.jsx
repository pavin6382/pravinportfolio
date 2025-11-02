import React from 'react'
import './Header.css'
import CTA from './CTA'
import ME from '../../assets/pravin.png'
import HeaderSocial from './HeaderSocial'

const Header = () => {
  return (
    <header id="Header">
      <div className="container header__container">
        <h3 >HELLO <h3 className='h1'> I'm</h3></h3>
        <h1>PRAV<h1 className='h1'>IN</h1></h1>
        <h5 className="text-light"> Python Fullstack Developer</h5>
        <CTA/>
        <HeaderSocial/>
         <a href="#Contact" className='scroll__down'> Scroll Down</a>
        <div className='hlo'>
          <div className="me">
            <img className='hi' src={ME} alt="me" />
            </div>

         

        </div>

      </div>
    </header>
  )
}

export default Header