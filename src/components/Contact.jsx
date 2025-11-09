import React from 'react'
import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { IoIosMail } from "react-icons/io";
import { FaGithub } from "react-icons/fa6";







const Contact = () => {
  return (
    <>
      <div className='container contact' id='contact'>
        <h3 className='text-center m-2 p-2'>Contact Me</h3>
        <div className="contact-icons">
          <a href="https://www.instagram.com/anku_sh_8816/" className="items">
            < FaInstagram className='icon'/>
          </a>
          <a href="#" className="items">
            < FaFacebook className='icon' />
          </a>

          <a href="https://www.linkedin.com/in/ankushgupta8816/" className="items">
            < FaLinkedin className='icon' />
          </a>
          <a href="mailto:ankushar143@gmail.com" className="items">< IoIosMail className='icon' />
          </a>
          <a href="https://github.com/Ankush8816" className="items">< FaGithub className='icon' />
          </a>
        </div>
      </div>
    </>

  )
}

export default Contact
