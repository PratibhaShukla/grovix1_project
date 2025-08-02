import React from 'react';
import './Story.css';
import missionImg from '../assets/mission-img.png';

function Story() {
  return (
    <div className="story-section">
      <div className="story-left">
        <h2>Our Mission</h2>
        <p>
          To bridge the gap between exceptional talent and innovative companies
          by providing personalized, strategic recruitment solutions that drive
          mutual success and growth.
        </p>
        <p>
          We believe that the right match between candidate and company creates
          lasting value, fostering environments where both individuals and
          organizations can thrive.
        </p>
      </div>

      <div className="story-right">
        <img src=
        {missionImg} alt="Our Mission Visual" />
        
      </div>
     
    </div>
  
  );
}

export default Story;