// src/layouts/PublicLayout.js
import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const PublicLayout = ({ children }) => {
  const [navHeight, setNavHeight] = useState(0);

  useEffect(() => {
    const navbar = document.querySelector(".navbar");
    if (navbar) {
      setNavHeight(navbar.offsetHeight);
    }

    // Update height on resize (in case of responsive navbar)
    const handleResize = () => {
      const navbar = document.querySelector(".navbar");
      if (navbar) {
        setNavHeight(navbar.offsetHeight);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <Navbar />
      {/* Dynamically set padding to match navbar height */}
      <main style={{ paddingTop: `${navHeight}px` }}>{children}</main>
      <Footer />
    </>
  );
};

export default PublicLayout;
