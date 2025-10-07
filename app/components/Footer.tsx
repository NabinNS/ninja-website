"use client";
import Image from "next/image";

export default function Footer() {
  const frameworks = [
    {
      name: "Laravel",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg",
      alt: "Laravel Framework",
    },
    {
      name: "React",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
      alt: "React Framework",
    },
    {
      name: "Vue",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vuejs/vuejs-original.svg",
      alt: "Vue Framework",
    },
    {
      name: "MySQL",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",
      alt: "MySQL Database",
    },
    {
      name: "Next.js",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg",
      alt: "Next.js Framework",
    },
    {
      name: "Nest.js",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nestjs/nestjs-original.svg",
      alt: "Nest.js Framework",
    },
    {
      name: "Go",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/go/go-original.svg",
      alt: "Go Language",
    },
    {
      name: "Rust",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/rust/rust-original.svg",
      alt: "Rust Language",
    },
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-info">
            <div className="footer-logo">
              <Image
                src="/ninjainfosys-logo.png"
                alt="Ninja Infosys"
                width={150}
                height={50}
                className="company-logo"
              />
            </div>
          </div>

          <div className="frameworks-section">
            <h3 className="frameworks-title">Technologies We Work With</h3>
            <div className="frameworks-list">
              {frameworks.map((framework, index) => (
                <div key={index} className="framework-item">
                  <div className="framework-logo">
                    <Image
                      src={framework.logo}
                      alt={framework.alt}
                      width={40}
                      height={40}
                      className="framework-image"
                    />
                  </div>
                  <span className="framework-name">{framework.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-copyright">
            <p>&copy; 2025 Ninja Infosys. All rights reserved.</p>
          </div>
          <div className="footer-links">
            <a href="#privacy" className="footer-link">
              Privacy Policy
            </a>
            <a href="#terms" className="footer-link">
              Terms of Service
            </a>
            <a href="#contact" className="footer-link">
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
