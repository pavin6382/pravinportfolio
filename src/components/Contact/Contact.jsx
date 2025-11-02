import React from 'react'

import { HiMail } from "react-icons/hi";
import { MdPhoneInTalk } from "react-icons/md";
import { useRef, useState, useEffect } from 'react';
import emailjs from 'emailjs-com';
import './Contact.css'
const Contact = () => {
  const form=useRef();
  const [isSending, setIsSending] = useState(false);
  const [statusMsg, setStatusMsg] = useState(null); // {type: 'success'|'error', text: string}

  useEffect(() => {
    // initialize EmailJS with public key (replace with your public key if different)
    try {
      emailjs.init('PIOyOX3C_WlxR3Urp');
    } catch (e) {
      // ignore init errors in dev environment
      // console.warn('EmailJS init failed', e);
    }
  }, []);


   const sendEmail = (e) => {
    e.preventDefault();
    const formEl = form.current;
    if (!formEl) return;

    // basic validation
    const data = new FormData(formEl);
    const name = (data.get('name') || '').toString().trim();
    const email = (data.get('email') || '').toString().trim();
    const message = (data.get('message') || '').toString().trim();

    if (!name || !email || !message) {
      setStatusMsg({ type: 'error', text: 'Please fill in your name, email and message.' });
      return;
    }

    setIsSending(true);
    setStatusMsg(null);

    emailjs
      .sendForm('service_s1iwnde', 'template_e7ukto8', formEl)
      .then(() => {
        setStatusMsg({ type: 'success', text: 'Message sent — thank you!' });
        try {
          formEl.reset();
        } catch (err) {}
      })
      .catch((error) => {
        console.error('Email send failed', error);
        setStatusMsg({ type: 'error', text: 'Failed to send message — please try again later.' });
      })
      .finally(() => setIsSending(false));
  };
  return (
    <div className='contacth'>

      <h2 className='heading2'>Contact <h4 className='h1'> _Me</h4></h2>

    <section id='Contact' className='Contact__container'>
      <div className="Contact-text">
        <h5>HELLO</h5>
        <p>Hey! Thanks for visiting my portfolio. If you have any ideas, questions, or just feel like saying hi, don’t hesitate to reach out. I’d love to connect and chat with you. Drop me a message anytime!</p>
        <div className="Contact-list">
       <li><i className="box__send"><HiMail /></i><a href="mailto:pravin30028@gmail.com" target='_blank'>pravin30028@gmail.com</a> </li>
       <li><i className="box__phone"><MdPhoneInTalk /></i><a href="https://wa.me/916382775813?text=Hello%20Pravin%2C%20I%20saw%20your%20portfolio" target='_blank'>6382775813</a></li>
       </div>
       

      </div>
      <div className="Contact__form">
        <form ref={form} onSubmit={sendEmail}>
          <input type="text" name='name' placeholder='Enter Your Name '/>
          <input type="email" name='email' placeholder='Enter Your Email'/>
          <input type="text" name='subject' placeholder='Enter Your subject'/>

          <textarea name="message" id="" color='40' rows="10"  placeholder='Enter Your Message'></textarea>
       
          <input type="submit" disabled={isSending} className='Send' value={isSending ? 'Sending...' : 'Send'} />
          {statusMsg && (
            <p className={statusMsg.type === 'success' ? 'contact-success' : 'contact-error'}>
              {statusMsg.text}
            </p>
          )}

        </form>
      </div>
    </section>
    {/* <div className="box"></div> */}
    </div>
  )
}

export default Contact