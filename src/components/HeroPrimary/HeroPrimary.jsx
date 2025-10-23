import React from "react";
import "./HeroPrimary.scss";
import heroImage from "../../img/hero-primary.png";

const HeroPrimary = () => {
  return (
    <section className="hero-primary">
      <div className="hero-content hero-content-animate">
      <div class="hero__badge neon-text">Reliable, and Efficient</div>
        <h2 className="hero-title">Simplify the Payment Process</h2>
        <p className="hero-description">
          Experience seamless payments with our intuitive platform.
        </p>
      </div>
      <div className="hero-image-container">
        <img src={heroImage} alt="Hero" className="hero-image" />
      </div>
    </section>
  );
};

export default HeroPrimary;