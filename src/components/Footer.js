import React from "react";
import "../Footer.css";
export default function Footer() {
  return (
    <footer className="footer">
      <strong>Pizzería Paolo</strong>
      <span>Un buen momento empieza con una pizza.</span>
      <span>Desarrollado por Pablo Panguinao DevOP</span>
      <a
        href="https://unsplash.com/license"
        target="_blank"
        rel="noopener noreferrer"
      >
        Fotografías ilustrativas de Unsplash
      </a>
      <small>
        Proyecto de portafolio · © {new Date().getFullYear()} Pizzería Paolo
      </small>
    </footer>
  );
}
