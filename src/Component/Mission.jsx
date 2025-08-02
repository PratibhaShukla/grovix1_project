import React from 'react';
import './Mission.css';

function Mission() {
  return (
    <div className='services-container'>
      <h2 className='Services-heading'>Our Services</h2>
      <p className='Services-title'>
        Comprehensive recruitment solutions tailored to your business needs
      </p>

      <div className='Services-main'>

        <div className='Services-main-container'>
          <h3>Executive Search</h3>
          <p>
            Find top-tier executives and leadership talent for critical positions in your organization.
          </p>
        </div>

        <div className='Services-main-container'>
          <h3>Corporate Recruitment</h3>
          <p>
            Scale your team with qualified professionals across all departments and skill levels.
          </p>
        </div>

        <div className='Services-main-container'>
          <h3>Specialized Roles</h3>
          <p>
            Expert placement for niche positions requiring specific skills and industry knowledge.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Mission;
