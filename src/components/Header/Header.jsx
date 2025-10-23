import React, { useState } from "react";
import "./Header.scss";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="navbar">
      <nav className="custom-nav">
        <div className="custom-brand-menu">
      <div className="navbar__brand">UzOPay</div>
<div>
<button
        className="navbar__toggle"
        aria-label="Toggle menu"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="bar" />
        <span className="bar" />
        <span className="bar" />
      </button>
      </div>
      <ul className={`navbar__links ${isOpen ? "active" : ""}`}>
        <li><a className="active" href="#">Home</a></li>
        <li className="dropdown">
          <a href="#">AI Banking ▾</a>
          <ul className="dropdown-menu">
            <li><a href="#">Smart Transfers</a></li>
            <li><a href="#">Auto Pay</a></li>
            <li><a href="#">Insights</a></li>
          </ul>
        </li>
        <li><a href="#">Payments</a></li>
        <li><a href="#">Payouts</a></li>
        <li><a href="#">Payroll</a></li>
        <li><a href="#">Contact Us</a></li>
      </ul>
      </div>
      </nav>
      </header>
  );
};

export default Navbar;