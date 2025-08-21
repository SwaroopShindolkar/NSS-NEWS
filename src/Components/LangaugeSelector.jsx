import React from "react";
import { useTranslation } from "react-i18next";
import "./LanguageSelector.css"

const LanguageSelector = () => {
  const { i18n } = useTranslation();

  const handleChange = (event) => {
    i18n.changeLanguage(event.target.value);
  };

  return (
    <select
      onChange={handleChange}
      value={i18n.language}
      className="dropdown"
    >
      <option value="en">English</option>
      <option value="hi">हिन्दी</option>
      <option value="mr">मराठी</option>
      <option value="gu">ગુજરાતી</option>
    </select>
  );
};

export default LanguageSelector;
