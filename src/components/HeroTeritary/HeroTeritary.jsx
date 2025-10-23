import React from "react";
import "./HeroTeritary.scss";
import hexImage from "../../img/Hexagons.png";


const HeroTeritary = () => {
  return (
    <section className="hero-teritary">
      <div className="hero-content">
        <h2 className="hero-title">Streamlined for Payout Ease and Efficiency</h2>
        <div className="hero-text">
          
            <h3>Comprehensive Documentation</h3>
            <p>
            Access clear, detailed documentation that simplifies integration and accelerates your payout setup.
          </p>
            <h3>Quick Start SDKs</h3>
            <p>
            Leverage our ready-to-use SDKs for various programming languages, enabling quick and smooth payout implementation.
          </p>
         
            <h3>Sandbox Environment</h3>
            <p>
            Test and refine your payout integration in a secure sandbox environment before going live, ensuring a seamless launch.
          </p>
        </div>
        <button className="btn btn--primary">Get Started <span className="arrow">&#129174;</span></button>
      </div>
      <div className="hero-image">
        <img src={hexImage} alt="Feature illustrations" />
      </div>
    </section>
  );
};

export default HeroTeritary;