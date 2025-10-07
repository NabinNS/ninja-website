"use client";

export default function ContactUs() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <section className="contact" id="contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <div className="contact-content">
          <div className="contact-info">
            <h3>Let's Start Your Digital Journey</h3>
            <p className="contact-item-value mb-5">
              Ready to go digital, work smarter, and unlock new opportunities?
              Let’s make it happen together.
            </p>

            <div className="contact-item">
              <div className="contact-icon">
                <i className="bx bx-envelope"></i>
              </div>
              <div>
                <p className="contact-item-title">Email</p>
                <p className="contact-item-value">
                  technical.ninjainfosys@gmail.com
                </p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <i className="bx bx-phone"></i>
              </div>
              <div>
                <p className="contact-item-title">Phone</p>
                <p className="contact-item-value">01-5922361</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <i className="bx bx-map"></i>
              </div>
              <div>
                <p className="contact-item-title">Address</p>
                <p className="contact-item-value">Anamnagar,Kathmandu, Nepal</p>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <input type="text" name="name" placeholder="Your Name" required />
            </div>
            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                required
              />
            </div>
            <div className="form-group">
              <textarea
                name="message"
                rows={5}
                placeholder="Your Message"
                required
              ></textarea>
            </div>
            <button type="submit" className="submit-btn">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
