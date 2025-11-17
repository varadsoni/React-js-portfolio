import React from "react";

export default function Navbar() {
  return (
    <nav className="nav-bar">
      <div className="brand">Varad Soni</div>
      <div className="nav-links">
        <a href="#about" className="nav-link">About</a>
        <a href="#courses" className="nav-link">Courses</a>
        <a href="#contact" className="nav-link primary">Contact</a>
      </div>
    </nav>
  );
}