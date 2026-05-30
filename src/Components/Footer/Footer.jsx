import React from "react";
import "./Footer.css";
import { FaFacebookF, FaTwitter, FaYoutube, FaInstagram } from "react-icons/fa";
function Footer() {
  return (
    <footer className="footer">
      <div className="footerContainer">

      

        <div className="footerGrid">

          <div className="col">
            <span>Audio Description</span>
            <span>Investor Relations</span>
            <span>Legal Notices</span>
          </div>

          <div className="col">
            <span>Help Centre</span>
            <span>Jobs</span>
            <span>Cookie Preferences</span>
          </div>

          <div className="col">
            <span>Gift Cards</span>
            <span>Terms of Use</span>
            <span>Corporate Information</span>
          </div>

          <div className="col">
            <span>Media Center</span>
          </div>

        </div>
<div className="socialIcons">
  <FaFacebookF />
  <FaTwitter />
  <FaYoutube />
  <FaInstagram />
</div>
        <p className="footerBottom">
          © 1997–2026 Netflix Clone, Inc.
        </p>

      </div>
    </footer>
  );
}

export default Footer;