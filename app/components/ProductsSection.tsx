"use client";
import Image from "next/image";

export default function ProductsSection() {
  const products = [
    {
      name: "Digital Epalika",
      description:
        "Comprehensive e-governance platform for municipalities, enabling digital citizen services and administrative efficiency.",
      image: "/digital-epalika.png",

      link: "#digital-epalika",
    },
    {
      name: "ICMS",
      description:
        "Integrated Content Management System designed for seamless information flow and document management across organizations.",
      image: "/icms.png",
      link: "#icms",
    },
    {
      name: "News Portal",
      description:
        "News Portal designed for seamless information flow and document management across organizations.",
      image: "/news-portal.png",
      link: "#news-portal",
    },
  ];

  return (
    <>
      <section className="about" id="about">
        <div className="container">
          <h2 className="section-title">Our Products</h2>
          <div className="products-grid">
            {products.map((product, index) => (
              <div key={index} className="product-card">
                <div className="product-image-container">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={300}
                    height={200}
                    className="product-image"
                  />
                </div>
                <div className="product-content">
                  <h3 className="product-title">{product.name}</h3>
                  <p className="product-description">{product.description}</p>

                  <div className="product-actions">
                    <a href={product.link} className="know-more-btn">
                      Know More
                    </a>
                    <a href="#contact" className="contact-btn">
                      Contact Us
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
