import React from "react";
import heroBackground from "../../assets/images/hero-background-BPUkjrRL.jpg";
import "./HeroSection.css";

const HeroSection = () => {
  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${heroBackground})` }}
    >
      <div className="hero-overlay" />
      <div className="hero-content">
        <h1>
          Premium Steel's Custom
          <br />
          Furniture
        </h1>
        <p className="hero-subtitle">Crafted with Excellence</p>
        <p className="hero-text">
          Transform your space with our expertly crafted steel furniture,
          modular kitchens, and custom steel solutions. Quality guaranteed,
          delivered on time.
        </p>

        <div className="hero-actions">
          <a className="btn btn-primary" href="/products">
            View Our Products
          </a>
          <a className="btn btn-outline" href="/contact">
            Contact Us Today
          </a>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <span className="stat-value">500+</span>
            <span className="stat-label">Happy Customers</span>
          </div>
          <div className="stat">
            <span className="stat-value">100%</span>
            <span className="stat-label">Quality Guarantee</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
