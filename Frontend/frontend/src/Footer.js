import React from "react";
import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-columns">
        {/* Explore */}
        <div className="footer-section">
          <h3>Explore</h3>
          <p>Home</p>
          <p>Questions</p>
          <p>Articles</p>
          <p>Tutorials</p>
        </div>

        {/* Support */}
        <div className="footer-section">
          <h3>Support</h3>
          <p>FAQs</p>
          <p>Help</p>
          <p>Contact Us</p>
        </div>

        {/* Stay Connected */}
        <div className="footer-section">
          <h3>Stay Connected</h3>
          <div className="social-icons">
            <FaFacebook className="icon" />
            <FaTwitter className="icon" />
            <FaInstagram className="icon" />
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <h2>DEV@Deakin</h2>
        <p>Privacy Policy | Terms | Code of Conduct</p>
      </div>
    </footer>
  );
}

export default Footer;
