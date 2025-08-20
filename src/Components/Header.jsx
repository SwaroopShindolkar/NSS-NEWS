import React from "react";
import "./Header.css";
import { Link } from "react-router-dom";
const Header = () => {
  return (
    <div className="container">
      <h1 className="text-news">NSS NEWS</h1>
      <nav className="nav">
        <Link to="/" className="nav-home">
          Home
        </Link>
        <Link to="/about" className="nav-about">
          About
        </Link>
        <Link to="/contact" className="nav-contact">
          Contact
        </Link>
      </nav>
    </div>
  );
};

export default Header;
