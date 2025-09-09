import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'
import './Footer.css'; 

const Footer = () => {
  return (
    <div className='footer'>
        <div className="content">
            <div className="footer-content-left">
                <img src={assets.logo} alt="" />
            </div>
            <div className="footer-content-center">
                <h3>Company</h3>
                <ul>
                    <li>Home</li>
                    <li>About Us</li>
                    <li>Career</li>
                </ul>
            </div>
            <div className="footer-content-right">
                <img src={assets.facebook_icon} alt="face" />
                <img src={assets.twitter_icon} alt="" />
                <img src={assets.linkedin_icon} alt="" />
            </div>
        </div>
        <hr style={{"height":"5px","margin":"0px"}}/>
        <p style={{"textAlign":"center","marginTop":"0px"}}>Copyright © 2000-2025. IGP.com. All rights reserved</p>
    </div>
  )
}

export default Footer