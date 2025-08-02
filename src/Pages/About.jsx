import React from "react";
import { Link } from "react-router-dom";
import Story from "../Component/Story";
import Grovix from "../Component/Grovix";
import Values from "../Component/Values";
import Hiring from "../Component/Hiring";
// import Footer from "../Component/Footer";

import "./About.css";


function About() {
  return (
    <div className="about-page">
      <Link to="/" className="back-home">Back to Home</Link>

      <div className="page-container">
        <h2>
          About <span className="highlight">Grovix</span>
        </h2>

        <p className="page-para-container">
          Founded with a mission to revolutionize recruitment, Grovix has become a trusted partner for<br />
          companies seeking exceptional talent and professionals pursuing meaningful careers.
        </p>

        <div className="main-page">
          <div className="info-block">
            <h3 className="page-number">2018</h3>
            <p className="page-text">Founded</p>
          </div>

          <div className="info-block">
            <h3 className="page-number">500+</h3>
            <p className="page-text">Partner Companies</p>
          </div>

          <div className="info-block">
            <h3 className="page-number">10K+</h3>
            <p className="page-text">Successful Placements</p>
          </div>
        </div>
      </div>
      <Story/>
      <Grovix/>
      <Values/>
      <Hiring/>
      {/* <Footer/> */}
     
    </div>
  );
}

export default About;
