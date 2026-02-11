import React from "react";
import { Link } from "react-router-dom";
import homepageImage01S from "../../assets/HomepageImage/01S.jpeg";
import homepageImage02S from "../../assets/HomepageImage/02S.jpeg";
import homepageImage03S from "../../assets/HomepageImage/03S.jpeg";
import homepageImage04S from "../../assets/HomepageImage/04S.jpeg";
import homepageImage05S from "../../assets/HomepageImage/05S.jpeg";
import homepageImage06S from "../../assets/HomepageImage/06S.jpeg";
import homepageImage07S from "../../assets/HomepageImage/07S.jpeg";
import homepageImage08S from "../../assets/HomepageImage/08S.jpeg";
import homepageImage09S from "../../assets/HomepageImage/09S.jpeg";
import "./ContentHome.css";

const whyChooseData = [
  {
    icon: "🏅",
    title: "Quality Steel",
    description:
      "Premium grade steel sourced from trusted suppliers, ensuring durability and longevity in every product we create. We use materials like 202 SS and 304 SS.",
  },
  {
    icon: "🛠️",
    title: "Custom Design",
    description:
      "Tailored solutions designed to meet your specific requirements. From concept to completion, we bring your vision to life.",
  },
  {
    icon: "⏰",
    title: "On-time Delivery",
    description:
      "Reliable project timelines with guaranteed delivery dates. We value your time and ensure prompt completion of all projects.",
  },
];

const productsData = [
  { image: homepageImage01S, title: "Custom Steel Furniture" },
  { image: homepageImage02S, title: "Modular Kitchen Steel Furniture" },
  { image: homepageImage03S, title: "Steel Gates" },
  { image: homepageImage04S, title: "Custom Stair Frame" },
  { image: homepageImage05S, title: "Kitchen Platform" },
  { image: homepageImage06S, title: "Modular Kitchen Setup" },
  { image: homepageImage07S, title: "Steel Stall" },
  { image: homepageImage08S, title: "Stylish Table" },
  { image: homepageImage09S, title: "Steel Window Protection" },
];

const ContentHome = () => {
  return (
    <>
      <section className="why-choose">
        <div className="why-choose-container">
          <h2>Why Choose Sahjanand Steels & Furniture?</h2>
          <p className="why-choose-subtitle">
            With professional experience in steel fabrication and furniture
            manufacturing, we combine traditional craftsmanship with modern
            techniques to deliver exceptional results. Our commitment to
            quality, innovation, and customer satisfaction sets us apart in the
            industry.
          </p>

          <div className="why-choose-grid">
            {whyChooseData.map((item, index) => (
              <div className="why-card" key={index}>
                <div className="why-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="products">
        <div className="products-container">
          <h2>Our Products</h2>
          <div className="products-grid">
            {productsData.map((product, index) => (
              <div className="product-card" key={index}>
                <div className="product-image">
                  <img src={product.image} alt={product.title} />
                </div>
                <h3>{product.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-container">
          <h2>Ready to Transform Your Space?</h2>
          <p>Get a free consultation and quote for your next project</p>
          <Link to="/contact" className="cta-button">
            Get Free Quote
          </Link>
        </div>
      </section>
    </>
  );
};

export default ContentHome;
