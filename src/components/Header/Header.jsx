import React from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/images/sahjanandsteels-LOGO.png";
import "./Header.css";

const Header = () => {
  return (
    <header className="header">
      <Link to="/" className="header-logo-link">
        <div className="header-logo">
          <img src={logo} alt="Sahjanand Steel" className="logo" />
        </div>
      </Link>

      <nav className="header-nav">
        <Link to="/" className="nav-link">
          Home
        </Link>
        <Link to="/services" className="nav-link">
          Services
        </Link>
        <Link to="/products" className="nav-link">
          Products
        </Link>
        <Link to="/contact" className="nav-link">
          Contact
        </Link>
      </nav>

      <div className="header-right">
        <div className="phone-number">
          <a href="tel:+919924047013" className="nav-link">📞 +91 99240 47013</a>
        </div>
        <Link to="/contact" className="quote-btn">
          Get Quote
        </Link>
      </div>
    </header>
  );
};

export default Header;
