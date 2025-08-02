import React from "react";
import "./Works.css";

function Works() {
  return (
    <div className="works-container">
      <h2 className="works-title">How It Works</h2>
      <p className="works-subtitle">
        Our streamlined process ensures perfect matches between candidates and companies
      </p>

      <div className="works-sections">
        <div className="works-box">
          <h3>Partner with Us</h3>
          <p>
            Companies partner with Grovix to access our extensive network of pre-vetted candidates. 
            We understand your unique requirements and culture.
          </p>
        </div>
        <div className="works-box">
          <h3>Strategic Matching</h3>
          <p>
            Our expert recruiters use advanced matching algorithms and personal insights to identify 
            the perfect candidates for your specific needs.
          </p>
        </div>
        <div className="works-box">
          <h3>Successful Placement</h3>
          <p>
            We facilitate the entire hiring process, from initial interviews to final placement, 
            ensuring long-term success for both parties.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Works;