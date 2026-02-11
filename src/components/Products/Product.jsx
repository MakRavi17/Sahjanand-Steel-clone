import "./product.css";
import pro01 from "../../assets/ProductsImage/pro01.jpeg";
import pro02 from "../../assets/ProductsImage/pro02.jpeg";
import pro03 from "../../assets/ProductsImage/pro03.jpeg";
import pro04 from "../../assets/ProductsImage/pro04.jpeg";
import pro05 from "../../assets/ProductsImage/pro05.jpg";
import pro06 from "../../assets/ProductsImage/pro06.jpg";
import pro07 from "../../assets/ProductsImage/pro07.jpeg";
import pro08 from "../../assets/ProductsImage/pro08.jpg";
import pro09 from "../../assets/ProductsImage/pro09.jpeg";

const products = [
  {
    title: "Custom Stair Frame",
    description:
      "Steel frame with glass on top. Elegant Stair Case with sturdy steel frame and premium glass top. Available in various sizes and finishes.",
    image: pro01,
  },
  {
    title: "Kitchen Platform",
    description:
      "Steel base with premium upholstery. Comfortable kitchen platform with steel frame, with sink and ergonomic design for all-day comfort.",
    image: pro02,
  },
  {
    title: "Modular Kitchen Setup",
    description:
      "Steel frame with finish. Durable kitchen setup with steel framework and modern finish. Customizable storage solutions.",
    image: pro03,
  },
  {
    title: "Decorative Steel Frame",
    description:
      "Heavy-duty steel with powder coating. Steel frame with decorative patterns. Weather-resistant coating and professional installation included.",
    image: pro04,
  },
  {
    title: "Modern Steel Gate",
    description:
      "Steel frame with Movable doors. Movable doors with steel frame and smooth sliding. Multiple designs available.Get Quote",
    image: pro05,
  },
  {
    title: "Steel Bed Frame",
    description:
      "Reinforced steel with upholstered headboard.Sturdy bed frame with steel construction and comfortable upholstered headboard. Available in all sizes.",
    image: pro06,
  },
  {
    title: "Stainless Utility Jhula",
    description:
      "Commercial-grade stainless jhula. Heavy-duty utility jhula suitable for kitchens and workshops, built for longevity and hygiene.",
    image: pro07,
  },
  {
    title: "Dining Table",
    description:
      "Steel frame with wood/veneer top. Stylish dining table combining steel strength with warm wooden finishes. Custom sizes available.",
    image: pro08,
  },
  {
    title: "Custom Counter",
    description:
      "Custom fabrication. Bespoke fabrication and installation for special projects and site-specific requirements.",
    image: pro09,
  },
];

const Product = () => {
  return (
    <section className="products" id="products">
      <div className="products__header">
        <h1 className="products__title">Our Product Gallery</h1>
        <p className="products__subtitle">
          Explore our range of premium steel's furniture products, each crafted
          with precision and attention to detail.
        </p>
        <button className="products__download-btn" >
          <span>📥</span> Download Full Catalog (PDF)
        </button>
      </div>

      <div className="products__grid">
        {products.map((product, index) => (
          <article className="product-card" key={index}>
            <div className="product-card__image" aria-hidden="true">
              {product.image ? (
                <img src={product.image} alt={product.title} />
              ) : (
                <span>Product Image</span>
              )}
            </div>
            <div className="product-card__content">
              <h3 className="product-card__title">{product.title}</h3>
              <p className="product-card__description">{product.description}</p>
            </div>
            <div className="product-card__actions">
              <button
                className="product-card__btn product-card__btn--primary"
              >
                Get Quote
              </button>
              <button
                className="product-card__btn product-card__btn--secondary"
              >
                View Details
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Product;
