import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer-main">
      <div className="footer-container">
        <div className="footer-left-container">
          <h2>Grovix</h2>
          <p>
            Connecting exceptional talent with innovative companies. Your trusted partner in strategic recruitment.
          </p>
          <p>hello@grovix.com</p>
          <p> +1 (555) 123-4567</p>
          <p> New York, NY</p>
        </div>

        <div className="footer-right-container">
          <div className="footer-column">
            <h4>For Companies</h4>
            <ul>
              <li>Post a Job</li>
              <li>Executive Search</li>
              <li>Bulk Hiring</li>
              <li>Pricing</li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>For Candidates</h4>
            <ul>
              <li>Browse Jobs</li>
              <li>Career Advice</li>
              <li>Resume Tips</li>
              <li>Success Stories</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p> ©2024 Grovix. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;