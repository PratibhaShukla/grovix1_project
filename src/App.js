import logo from './logo.svg';
import './App.css';
import React from "react";
import {BrowserRouter,Routes,Route} from "react-router-dom";
import  Navbar from './Component/Navbar.jsx';
import Footer from './Component/Footer.jsx';
import Home from './Pages/Home'; 
import About from './Pages/About.jsx';
import Services from './Pages/Services';
import Contact from './Pages/Contact';






function App(){

  return(
   <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />   
        <Route path="/about" element={<About />} /> 
         <Route path="/services" element={<Services/>} />  
          <Route path="/contact" element={<Contact />} />   

      </Routes>
      <Footer/>
    </BrowserRouter>
  

  
  
);
}
export default App;