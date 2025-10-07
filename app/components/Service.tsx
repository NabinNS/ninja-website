export default function Service() {
  return (
    <section className="services" id="services">
      <div className="container">
        <h2 className="section-title">Our Services</h2>
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">
              <i className="bx bx-code-alt"></i>
            </div>
            <h3>Web Development</h3>
            <p>
              Responsive, SEO-friendly websites and web apps designed to engage
              users and drive results.
            </p>
          </div>

          <div className="service-card">
            <div className="service-icon">
              <i className="bx bx-laptop"></i>
            </div>
            <h3>Software Development</h3>
            <p>
              Custom software solutions that streamline operations, boost
              efficiency, and scale with your business.
            </p>
          </div>

          <div className="service-card">
            <div className="service-icon">
              <i className="bx bx-mobile-alt"></i>
            </div>
            <h3>Mobile Apps</h3>
            <p>
              Intuitive iOS and Android apps that enhance user engagement and
              grow your business on the go.
            </p>
          </div>

          <div className="service-card">
            <div className="service-icon">
              <i className="bx bx-shield"></i>
            </div>
            <h3>Cybersecurity</h3>
            <p>
              End-to-end protection for your data and systems with advanced
              security and 24/7 monitoring.
            </p>
          </div>

          <div className="service-card">
            <div className="service-icon">
              <i className="bx bx-cloud"></i>
            </div>
            <h3>Cloud Solutions</h3>
            <p>
              Scalable cloud services that cut costs, improve security, and
              future-proof your business.
            </p>
          </div>

          <div className="service-card">
            <div className="service-icon">
              <i className="bx bx-rocket"></i>
            </div>
            <h3>IT Consultation</h3>
            <p>
              Expert strategies to modernize operations and keep you ahead in
              today’s digital landscape.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
