import React from "react";
import "./Header.css";
import { Link } from "react-router-dom";
import LanguageSelector from "./LangaugeSelector";
import { useTranslation } from "react-i18next";

const Header = () => {
  const { t } = useTranslation(); 

  return (
    <div className="container">
      <h1 className="text-news">{t("welcome")}</h1> 
      <nav className="nav">
        <LanguageSelector />
        <Link to="/" className="nav-home">
          {t("latestNews")}
        </Link>
        <Link to="/about" className="nav-about">
          {t("about")}
        </Link>
        <Link to="/contact" className="nav-contact">
          {t("contact")}
        </Link>
      </nav>
    </div>
  );
};

export default Header;
