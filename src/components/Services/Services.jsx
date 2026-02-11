import "./Services.css";
import ser01 from "../../assets/ServicesImage/ser01.jpeg";
import ser02 from "../../assets/ServicesImage/ser02.jpeg";
import ser03 from "../../assets/ServicesImage/ser03.jpeg";

const services = [
  {
    title: "Custom Stainless Jali",
    text: "Durable stainless jali with storage cabinets and drawers—ideal for kitchens and commercial food prep areas.",
    image: ser01,
    features: [
      "Stainless Steel Grade 304",
      "Custom sizes",
      "Integrated storage",
      "Easy to clean",
    ],
  },
  {
    title: "Decorative Water Taps",
    text: "Elegant water taps with intricate designs—perfect for enhancing the aesthetics of any kitchen or bathroom.",
    image: ser02,
    features: [
      "High durability",
      "Corrosion resistant",
      "Custom designs",
      "Easy installation",
    ],
  },
  {
    title: "Entrance Gate with Jali Work",
    text: "Ornamental entrance gate featuring jali patterns and reinforced frame for both security and aesthetics.",
    image: ser03,
    features: [
      "Reinforced frame",
      "Custom jali design",
      "Powder coating",
      "Professional installation",
    ],
  },
  {
    title: "Custom Steel Furniture",
    text: "Bespoke steel furniture designed to your specifications. From dining sets to office furniture, we create pieces that perfectly fit your space and style.",
    features: [
      "Custom Designs",
      "Premium Materials",
      "Expert Craftsmanship",
      "Space Optimization",
    ],
  },
  {
    title: "Modular Kitchen Steel Furniture",
    text: "Complete modular kitchen solutions with steel framework, custom cabinets, and modern fittings. Designed for functionality and aesthetic appeal.",
    features: [
      "SComplete Installation",
      "Modern Designst",
      "Quality Hardware",
      "Warranty Included",
    ],
  },
  {
    title: "Steel Gates",
    text: "Heavy-duty steel gates, railings, and custom fabrication work. Security combined with elegant design for residential and commercial properties.",
    features: [
      "Security Focused",
      "Decorative Options",
      "Weather Resistant",
      "Professional Installation",
    ],
  },
];

const Services = () => {
  return (
    <section className="services" id="services">
      <div className="services__header">
        <h2 className="services__kicker">Our Core Services</h2>
        <p className="services__subtitle">
          From concept to completion, we provide comprehensive steel furniture
          solutions tailored to meet your unique requirements and exceed your
          expectations we prepare items like Railing, Jula, Hichka, Table,
          Chair, Dining Table, Jali, Darvaja, Fast Food Counter and many more.
        </p>
      </div>

      <div className="services__grid">
        {services.map((service) => (
          <article className="service-card" key={service.title}>
            <div className="service-card__image" aria-hidden="true">
              {service.image ? (
                <img src={service.image} alt={service.title} />
              ) : (
                <span>Image</span>
              )}
            </div>
            <div className="service-card__body">
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <ul className="service-card__features">
                {service.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Services;
