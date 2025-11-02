import React from 'react'
import './About.css'
import Me from '../../assets/mee.png'
import { PiHeadCircuitFill } from "react-icons/pi";
import { FaUsers } from "react-icons/fa";
import { IoLibrary } from "react-icons/io5";

const About = () => {
  return (
    <section id='About' >
      
      <h2 className='Abouth2'>About <h4 className='h1'>Me</h4></h2>
      <div className='container About__container'>
        <div className="About__me">

          <div className="About__me-image">
            <img src={Me} alt="About_image" className='profile' />

          </div>
        </div>
          <div className="About__content">
            <div className="About__cards">
              <a href="#Experience">
              <article className='About__card'>
                <PiHeadCircuitFill  className='About__icon'/>
                <h5>Technical</h5>
              <small>Current</small>
              </article>
              </a>
              {/* <a href=""> */}
              <article className='About__card'>
                <FaUsers   className='About__icon'/>
                <h5>Experience</h5>
              <small>Current</small>
              </article>
              {/* </a> */}
              <a href="#Services">
              <article className='About__card'>
                <IoLibrary  className='About__icon'/>
                <h5>Education</h5>
              <small>Current</small>
              </article>
              </a>
              
            </div>
              <p>Hi! I’m Pravin Raj, a passionate Web Developer from Manapparai. I enjoy building clean, responsive, and user-friendly websites using HTML, CSS, JavaScript, React.js, and Bootstrap. On the backend, I work with Python, Node.js, and MySQL to create scalable APIs and manage databases. I’m always eager to learn new technologies, and my goal is to grow into a skilled Python Full-Stack Developer.</p>
            <a href="#Contact" className='btn btn-primary'>Let's Me</a>
        </div>

      </div>
    </section>
  )
}

export default About