import React from 'react';
import './Values.css';

function Values(){
    return(
    <div className='values-main-container'>
        <h2>Our Values</h2>
        <p className='subtitle'>The principles that guide everything we do</p>

        <div className='value-box'>
            <div className='value-item'>
                <h4>People First</h4>
                <p>Every decision we make prioritizes the well-being and success of the people we serve.</p>
            </div>

             <div className='value-item'>
                <h4>Excellence</h4>
                <p>We strive for excellence in every interaction, placement, and partnership we create.</p>


             </div>

             <div className='value-item'>
                <h4>Innovation</h4>

                <p>We continuously evolve our methods to stay ahead of industry trends and needs.</p>


             </div>

                  <div className='value-item'>
                <h4>Integrity</h4>

                <p>Transparency, honesty, and ethical practices form the foundation of our business.</p>


             </div>



        </div>
    
    
    </div>
    

);
}
export default Values;