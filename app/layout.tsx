import type { Metadata } from "next";
import "./globals.css";
import "./custom.css";
import Navbar from "./components/Navbar";

export const metadata: Metadata = {
  title: "Ninja Infosys",
  description: "Professional IT services and solutions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css"
          rel="stylesheet"
        />
      </head>
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
