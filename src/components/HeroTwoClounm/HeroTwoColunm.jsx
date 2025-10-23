import React from "react";
import "./HeroTwoColunm.scss";


const HeroTwoColunm = () => {
  return (
    <section className="hero-two-colunm">
      <div className="hero-content">
        <div>
        <h2>Let’s build the <br /> future of finance together</h2>
        </div>
        <div>
        <button className="btn btn--primary">Get Started  <span className="arrow">&#129174;</span></button>
        </div>
      </div>
      <div className="background-pattern"></div>
    </section>
  );
};

export default HeroTwoColunm;