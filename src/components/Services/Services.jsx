import React from 'react'
import cert1 from '../../assets/Certificates/cert1.png'
import cert2 from '../../assets/Certificates/cert2.png'
import cert3 from '../../assets/Certificates/cert3.png'
import cert4 from '../../assets/Certificates/cert4.png'
import './Services.css'
const Services = () => {
  return (
    <section id='Services'>
      
      <h2>My<h4 className='h1'>   Certificates</h4></h2>

    <div className="main">
      <div className="Container Cert__container">
          <img src={cert1} alt="image" className='image'/>
        <article className="layer">
          <h3>FULL STACK</h3>
          <p>I have successfully completed a one-month training program at Novitech, where I gained valuable knowledge and hands-on experience in the field of software development. This training helped me strengthen my technical skills, improve my problem-solving ability, and understand industry practices better.</p>
          
        </article>
      </div>

      <div className="Container Cert__container">
          <img src={cert2} alt="image" className='image2'/>
        <article className="layer">
          <h3>ORACLE</h3>
          <p>I have successfully completed the Oracle Foundation Certification, which provided me with strong fundamentals in databases, SQL, and programming concepts.</p>
        </article>
      </div>

      <div className="Container Cert__container">
          <img src={cert3} alt="image" className='image'/>
        <article className="layer">
          <h3>GOOGLE CLOUD COMPUTING</h3>
          <p>I have completed a Google Computing training program through the Naan Mudhalvan scheme, where I gained knowledge of cloud computing concepts, Google Cloud services, and their practical applications.</p>
        </article>
      </div>

      <div className="Container Cert__container">
          <img src={cert4} alt="image" className='image'/>
        <article className="layer">
          <h3>REACT</h3>
          <p>I have successfully completed a 5-day intensive training program in React, where I learned the fundamentals of component-based architecture, state management, and props. During the training, I also gained hands-on experience in building responsive and interactive user interfaces, which further strengthened my front-end development skills.</p>
        </article>
      </div>
     </div> 
    </section>
  )
}

export default Services