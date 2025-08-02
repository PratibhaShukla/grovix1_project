
import React from "react";
import {Link} from 'react-router-dom';
import "./Navbar.css";

function Navbar(){
    return(
    
    <nav className="navbar-container">

        <div className="grovix-logo">Grovix</div>

        <ul className="main-container">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/contact">Contact</Link></li>
        </ul>

        <div className="nav-button">
        <button className="companies-button">For Companies</button>
        <button className="jobs-button">Find Jobs</button>

        </div>




    </nav>
);

}
export default Navbar;