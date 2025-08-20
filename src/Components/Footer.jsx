
import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <p>
        Follow us on Instagram for updates and behind-the-scenes moments!{" "}
        <a 
          href="https://www.instagram.com/nss_djsanghvi" 
          target="_blank" 
          rel="noopener noreferrer"
        >
          @nss_djsanghvi
        </a>
      </p>
      <p>Empowering students, transforming society, and making a difference every day 🌱✨</p>
      <p>&copy; {new Date().getFullYear()} DJS NSS. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
