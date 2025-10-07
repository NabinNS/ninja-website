"use client";
import Image from "next/image";

export default function OurClients() {
  const clients = [
    {
      name: "Client 1",
      logo: "/ninjainfosys-logo.png",
      alt: "Client 1 Logo",
    },
    {
      name: "Client 2",
      logo: "/ninjainfosys-logo.png",
      alt: "Client 2 Logo",
    },
    {
      name: "Client 3",
      logo: "/ninjainfosys-logo.png",
      alt: "Client 3 Logo",
    },
    {
      name: "Client 4",
      logo: "/ninjainfosys-logo.png",
      alt: "Client 4 Logo",
    },
    {
      name: "Client 5",
      logo: "/ninjainfosys-logo.png",
      alt: "Client 5 Logo",
    },
    {
      name: "Client 6",
      logo: "/ninjainfosys-logo.png",
      alt: "Client 6 Logo",
    },
    {
      name: "Client 7",
      logo: "/ninjainfosys-logo.png",
      alt: "Client 7 Logo",
    },
    {
      name: "Client 8",
      logo: "/ninjainfosys-logo.png",
      alt: "Client 8 Logo",
    },
  ];

  return (
    <section className="our-clients" id="clients">
      <h2 className="our-clients-title">Our Clients</h2>
      <div className="clients-container">
        <div className="clients-track">
          {/* First set of logos */}
          {clients.map((client, index) => (
            <div key={`first-${index}`} className="client-logo">
              <Image
                src={client.logo}
                alt={client.alt}
                width={100}
                height={100}
                className="logo-image"
              />
            </div>
          ))}
          {/* Duplicate set for seamless loop */}
          {clients.map((client, index) => (
            <div key={`second-${index}`} className="client-logo">
              <Image
                src={client.logo}
                alt={client.alt}
                width={100}
                height={100}
                className="logo-image"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
