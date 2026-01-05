import React from 'react'
import './Footer.css'
import youtube_icon from '../../Assets/youtube_icon.png'
import instagram_icon from '../../Assets/instagram_icon.png'
import twitter_icon from '../../Assets/twitter_icon.png'
import facebook_icon from '../../Assets/facebook_icon.png'
const Footer = () => {
  return (
    <div className="footer">
      <div className="footer-icons">
        <img src={youtube_icon} alt="youtube_icon" />
        <img src={instagram_icon} alt="instagram_icon" />
        <img src={twitter_icon} alt="twitter_icon" />
        <img src={facebook_icon} alt="facebook_icon" />
      </div>
      <ul>
        <li>Audio Description</li>
        <li>Help Center</li>
        <li>Gift Cards</li>
        <li>Media Center</li>
        <li>Investor Relations</li>
        <li>Jobs</li>
        <li>Terms Of Use</li>
        <li>Privacy</li>
        <li>Legal Notice</li>
        <li>Cookie Preferences</li>
        <li>Corporate Information</li>
        <li>Contact Us</li>
      </ul>
      <p className='copyright-text'>@ 2025 AURA, Inc. </p>
    </div>
  )
}

export default Footer
