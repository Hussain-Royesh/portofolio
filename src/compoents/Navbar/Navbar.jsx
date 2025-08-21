import React from 'react'
import './Navbar.css'
import { FaFacebook, FaLinkedin, FaTwitter, FaInstagram } from "react-icons/fa";
import { Link } from 'react-router-dom';
import Projects from '../Projects/Projects';

const Components = () => {
  return (
  <div className="Navbar">
  <nav>
    {/* Social media left */}
    <div className="socialmedia">
      <a href="https://facebook.com" target="_blank" rel="noreferrer">
        <FaFacebook />
      </a>
      <a href="https://linkedin.com" target="_blank" rel="noreferrer">
        <FaLinkedin />
      </a>
      <a href="https://twitter.com" target="_blank" rel="noreferrer">
        <FaTwitter />
      </a>
      <a href="https://instagram.com" target="_blank" rel="noreferrer">
        <FaInstagram />
      </a>
    </div>

    {/* Menu right */}
    <ul className="menu">

      <li> <Link to={'home'}>Home</Link></li>
      <li>  <Link to={'Projects'}>Projects</Link> </li>
      <li><Link to={'contact'}>Contact me</Link></li>
    </ul>
  </nav>
</div>


  )
}

export default Components
