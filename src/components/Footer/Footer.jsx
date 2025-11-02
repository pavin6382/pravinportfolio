import React from "react";
import { FiLinkedin } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { IoLogoWhatsapp } from "react-icons/io";
import "./Footer.css";

const Footer = () => {
  return (
  
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section about">
          <h3>About Me</h3>
          <p>
            I’m a passionate developer creating clean, responsive, and dynamic websites.
            Dedicated to crafting elegant and functional digital experiences.
          </p>
        </div>

        <div className="footer-section links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#About">About</a></li>
            <li><a href="#Experience">Skills</a></li>
            <li><a href="#Services">Certificates</a></li>
            <li><a href="#Contact">Contac Us</a></li>
          </ul>
        </div>

        <div className="footer-section contact">
          <h3>Contact</h3>
          <ul>
            <li>Email: <a href="mailto:pravin30028@gmail.com">pravin30028@gmail.com</a></li>
            <li>Phone: +91 63827 75813</li>
            <li>Location: Trichy, India</li>
          </ul>

          {/* Icons placed right below Contact */}
          <div className="Footer__icons">
            <a href="https://www.linkedin.com/in/pravin-raj-m-4ab91b290/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
            <a href="https://github.com/pavin6382" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>
            <a href="https://www.instagram.com/uni_verse_of_hope/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></a>
            <a href="https://wa.me/916382775813?text=Hello%20Pravin%2C%20I%20saw%20your%20portfolio" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><IoLogoWhatsapp /></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Pravin Portfolio. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
