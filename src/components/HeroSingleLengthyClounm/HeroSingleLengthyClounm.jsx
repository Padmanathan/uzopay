import React from "react";
import "./HeroSingleLengthyClounm.scss";
import paymentImg from "../../img/payment.png";
import flexiImg from "../../img/flexible-solution.png";
import processImg from "../../img/faster-process.png";
import apiImg from "../../img/api-integration.png";
const cards = [
  {
    title: "Optimize customer journeys",
    description: "Streamlined transactions enhancing efficiency and customer satisfaction.",
    buttonText: "Explore",
    icon: paymentImg, // Replace with real icons/images as needed
    iconAlt: "Payment method"
  },
  {
    title: "Faster Processing Time",
    description: "Quick and efficient payment processing for a seamless user experience.",
    buttonText: "Learn more",
    icon: processImg,
    iconAlt: "Faster Processing"
  },
  {
    title: "Flexible Solutions",
    description: "Customizable options to meet the unique needs of your business.",
    buttonText: "Explore more",
    icon: flexiImg,
    iconAlt: "Flexible Processing"
  },
  {
    title: "Effortless Integration",
    description: "Simple API integration with your existing systems and platforms.",
    buttonText: "Learn more",
    icon: apiImg,
    iconAlt: "Effortless Processing"
  },
];


const HeroSingleLengthyClounm = () => {
  return (
    <section className="reasons-section">
      <div className="section-title">
        <span className="subtitle">Reasons to Partner</span>
        <h2>Exceptional Support for Your <br/> Success</h2>
      </div>
      <div className="cards-container">
        {cards.map((card, idx) => (
          <article className={`reason-card ${idx % 2 === 0 ? "single-column" : "double-column"}`} key={idx}>
            <img src={card.icon} className="icon" alt={card.iconAlt}/>
            <h3 dangerouslySetInnerHTML={{ __html: card.title }} />
            <p>{card.description}</p>
            <button className="card-btn">{card.buttonText} →</button>
          </article>
        ))}
      </div>
    </section>
  );
};

export default HeroSingleLengthyClounm;