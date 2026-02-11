import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-column">
          <h3 className="footer-title">Sahjanand Steel's Furniture</h3>
          <p className="footer-text">
            Crafting premium steel furniture solutions with a good amount of
            experience. Quality, reliability, and customer satisfaction are our
            priorities.
          </p>
          <div className="footer-social">
            <a
              className="social-icon"
              href=""
              aria-label="Facebook"
            >
              f
            </a>
            <a
              className="social-icon"
              href=""
              aria-label="Instagram"
            >
              in
            </a>
            <a
              className="social-icon"
              href=""
              aria-label="LinkedIn"
            >
              ln
            </a>
          </div>
        </div>

        <div className="footer-column">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            <li>
              <Link to="/" className="footer-link">
                Home
              </Link>
            </li>
            <li>
              <Link to="/services" className="footer-link">
                Services
              </Link>
            </li>
            <li>
              <Link to="/products" className="footer-link">
                Products
              </Link>
            </li>
            <li>
              <Link to="/contact" className="footer-link">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div className="footer-column">
          <h4 className="footer-heading">Our Services</h4>
          <ul className="footer-links">
            <li>Custom Steel Furniture</li>
            <li>Modular Steel Kitchen</li>
            <li>Steel Gates</li>
            <li>Interior Steel Design</li>
            <li>Installation Services</li>
          </ul>
        </div>

        <div className="footer-column">
          <h4 className="footer-heading">Contact Info</h4>
          <ul className="footer-contact">
            <li>
              <span className="contact-icon">📍</span>
              G F, Rudveda Life Line, 17, Anand - Sojitra Rd
              <br />
              opp. Meldi Mata Mandir, At. Valasan, Anand
              <br />
              Gujarat, 388325
            </li>
            <li>
              <span className="contact-icon">📞</span> +91 99240 47013
            </li>
            <li>
              <span className="contact-icon">✉️</span>{" "}
              sahjanandsteel77@gmail.com
            </li>
            <li>
              <span className="contact-icon">🕒</span> Mon-Sat: 9AM-7PM
              <br />
              Sunday: 10AM-5PM
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Sahjanand Steel&apos;s Furniture. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
