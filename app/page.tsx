import Service from "./components/Service";
import ProductsSection from "./components/ProductsSection";
import OurClients from "./components/OurClients";
import ContactUs from "./components/ContactUs";
import Footer from "./components/Footer";
import Link from "next/link";
export default function Home() {
  return (
    <>
      <section className="hero" id="home">
        <div className="hero-content">
          <h1>Ninja Infosys</h1>
          <p>
            Transforming businesses through cutting-edge technology and
            exceptional service. We deliver scalable solutions that drive growth
            and success.
          </p>
          <div className="flex justify-center items-center gap-x-4">
            <Link href="#contact" className="cta-button">
              Get Started
            </Link>
            <Link href="#contact" className="cta-button">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <div className="container">
          <h2 className="section-title">About Ninja Infosys</h2>
          <div className="about-grid">
            <div className="about-text">
              <h3>Leading the Digital Revolution</h3>
              <p>
                For more than 15 years, Ninja Infosys has been delivering
                innovative digital solutions that help organizations modernize
                and operate more efficiently. Our experience spans large-scale
                projects where reliability, security, and scalability are
                essential, and we take pride in being a trusted partner in
                driving long-term digital growth.
              </p>
              <p>
                Our team of expert developers, designers, and consultants work
                collaboratively to create tailored solutions that meet your
                unique organizational needs and objectives.
              </p>
              <Link href="/aboutus" className="know-more-btn">
                Learn More
              </Link>
            </div>
            <div className="stats">
              <div className="stat-item">
                <div className="stat-number">500+</div>
                <div className="stat-label">Projects Completed</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">200+</div>
                <div className="stat-label">Happy Clients</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">50+</div>
                <div className="stat-label">Team Members</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">10+</div>
                <div className="stat-label">Years Experience</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Service />
      <ProductsSection />
      <OurClients />
      <ContactUs />
      <Footer />
    </>
  );
}
