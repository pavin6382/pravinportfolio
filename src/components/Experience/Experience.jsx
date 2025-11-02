import React from 'react'
import './Experience.css'
// import { LuCircleCheckBig } from "react-icons/lu";
import { SiHtml5 } from "react-icons/si";
import { FaCss3 } from "react-icons/fa";
import { TbBrandJavascript } from "react-icons/tb";
import { FaReact } from "react-icons/fa";
import { FaBootstrap } from "react-icons/fa";import { FaPython } from "react-icons/fa";
import { TbBrandMysql } from "react-icons/tb";
import { SiMongodb } from "react-icons/si";
import { FaFlask } from "react-icons/fa6";
// import { useState,useEffect } from 'react';

const Experience = () => {
  
    // const [loaded,setLoaded]=useState(false);
    // useEffect(()=>{
    //   setLoaded(true)
    // },[]);
  

  return (
    <section id='Experience'>
     
      <h2>My <h4 className='h1'>Skills</h4></h2>

      <div className="Container Exp__container">
        <div className="Exp__frontend">
         <h3>Frontend Development</h3>
           <div className="Exp__content">
              <article className='Exp__details'>
                <SiHtml5  className='Exp__details-icons' />
              
                 <h4>HTML      </h4>
                  
                  <div className='bar' >
                    <div className='bar2' style={{"--width":"80%"}} ></div >
                  </div>
                    <span className='.spane'>80%</span>
             </article>
             <article className='Exp__details'>
               <FaCss3 className='Exp__details-icons' />
              <div>
               <h4>CSS</h4>
                <div className='bar' >
                    <div className='bar2' style={{"--width":"60%"}} ></div >
                  </div>
                    <span className='.spane'>60%</span>
              </div>
             </article> 
             <article className='Exp__details'>
               <TbBrandJavascript className='Exp__details-icons' />
              <div>
                <h4>JAVA SCRIPT</h4>
               <div className='bar' >
                    <div className='bar2' style={{"--width":"60%"}} ></div >
                  </div>
                    <span className='.spane'>60%</span>
              </div>
             </article>
             <article className='Exp__details'>
               <FaReact className='Exp__details-icons' />
              <div>
                 <h4>REACT</h4>
              <div className='bar' >
                    <div className='bar2' style={{"--width":"72%"}} ></div >
                  </div>
                    <span className='.spane'>72%</span>
              </div>
             </article>
             <article className='Exp__details'>
               <FaBootstrap className='Exp__details-icons' />
              <div>
                <h4>BOOTSTRAP</h4>
               <div className='bar' >
                    <div className='bar2' style={{"--width":"50%"}} ></div >
                  </div>
                    <span className='.spane'>50%</span>
              </div> 
             </article>
           </div>
        </div>
        <div className="Exp__backend">
            <h3>Backend Development</h3>
          <div className="Exp__content">
             <article className='Exp__details'>
               <FaPython className='Exp__details-icons' />
            <div>
              <h4>PYTHON</h4>
             <div className='bar' >
                    <div className='bar2' style={{"--width":"70%"}} ></div >
                  </div>
                    <span className='.spane'>70%</span>
            </div>
           </article>
           <article className='Exp__details'>
               <TbBrandJavascript className='Exp__details-icons' />
             <div>
              <h4>JAVA SCRIPT</h4>
              <div className='bar' >
                    <div className='bar2' style={{"--width":"60%"}} ></div >
                  </div>
                    <span className='.spane'>60%</span>
             </div>
            </article>
            <article className='Exp__details'>
               <TbBrandMysql className='Exp__details-icons' />
             <div>
                 <h4>MY SQL</h4>
                <div className='bar' >
                    <div className='bar2' style={{"--width":"60%"}} ></div >
                  </div>
                    <span className='.spane'>60%</span>
             </div>
            </article>
            <article className='Exp__details'>
               <SiMongodb className='Exp__details-icons'  />
               <div>
                 <h4>   MONGO DB</h4>
                 <div className='bar' >
                    <div className='bar2' style={{"--width":"50%"}} ></div >
                  </div>
                    <span className='.spane'>50%</span>
               </div>
           </article>
           <article className='Exp__details'>
               <FaFlask className='Exp__details-icons' />
                <div>
                  <h4>FLASK</h4>
                  <div className='bar' >
                    <div className='bar2' style={{"--width":"70%"}} ></div >
                  </div>
                    <span className='.spane'>70%</span>
               </div>
             </article>
           </div>

        </div>
      </div>

    </section>
  )
}


export default Experience