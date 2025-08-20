import React from "react";
import "./App.css";
import Header from "./Components/Header";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import favicon from "./assets/nss.png";

function App() {
   useEffect(() => {
    const link = document.createElement("link");
    link.rel = "icon";
    link.href = favicon;
    document.head.appendChild(link);
  }, []);
  return (
   
    <Router>
      <title>NSS NEWS</title>
      

      <Header />  
      <Routes>
        <Route path="/" element={<Home />} />          
        <Route path="/about" element={<About />} />    
        <Route path="/contact" element={<Contact />} />
      </Routes>
      
    </Router>
  );
}

export default App;
