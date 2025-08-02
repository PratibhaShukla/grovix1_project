import React from 'react';
import './Conect.css';
import conectImg from '../assets/conect-img.png';


function Conect(){
    return(
   
   
<div className='container-update'>
    
    <div className='middle-container'>
        
        <h1>Connect Talent With </h1> 
         <span className='word-color'>Opportunity</span> 
            
             
            
           

        

        
            <p className='middle-para'>Grovix bridges the gap between exceptional candidates <br/> and forward-thinking companies. We specialize in <br/>strategic recruitment that drives growth and success.</p>

            <div className='button-conect'>
                <button className='hire-button'>Find Your Next Hire</button>
                <button className='explore-button'>Explore Opportunities</button>


            </div>

            <div className='info-down'>
                <span>500+ Companies Trust Us </span>
                <span>10,000+ Successful Placements</span>
            </div>

             </div>
            

            <div className='conect-right'>
                <img src={conectImg} alt='Matching With Grovix'/>
            </div>

           
        




      </div> 


    
    
    
 
    
);
}
export default Conect;