import React from "react";
import "./Hero.scss";
import heroImg from "../../img/Hero-banner.png";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero__content">
        <div className="hero__badge neon-text">Pay Smart. Pay Fast</div>

        <h1 className="hero__title">
          End-to-End <span>Payout & Payroll</span> Solutions for Digital Era.
        </h1>

        <p className="hero__subtitle">
          Optimize transactions and payouts with our secure, efficient payment
          gateway solution, ensuring smooth operations.
        </p>

        <div className="hero__buttons">
          <button className="btn btn--outline">Reach out  <span className="arrow">&#129174;</span></button>
          <button className="btn btn--primary">Get Started <span className="arrow">&#129174;</span></button>
        </div>
      </div>
      <div className="hero__image">
        <img className="visible-xs" src={heroImg} alt="AI robot illustration" />
        <div className="hero__tag neon-text hero__tag--payout">Payout process</div>
        <div className="hero__tag neon-text hero__tag--transaction">Transactions</div>
        <div className="hero__tag neon-text hero__tag--sales">Sales Product Screening</div>
      </div>
    </section>
  );
};

export default Hero;