import React from "react";
import "./PrimaryCarousel.scss";
import autopayImg from "../../img/autopay.png";
import bankingImg from "../../img/banking.png";
import payoutsImg from "../../img/payouts.png";
import bulkpaymentImg from "../../img/bulkpayment.png";
const services = [
  {
    title: "UPI Autopay",
    description: "Automate your payments with UPI Autopay, ensuring timely transactions without manual effort.",
    icon: autopayImg,
  },
  {
    title: "API Banking",
    description: "Integrate financial services seamlessly into your applications with our robust API banking solutions.",
    icon: bankingImg,
  },
  {
    title: "Payouts",
    description: "Deliver payouts swiftly and securely, ensuring timely disbursement to employees, partners, or clients.",
    icon: payoutsImg,
  },
  {
    title: "Bulk Payments",
    description: "Process multiple payments at once, saving time and reducing errors with bulk payment options.",
    icon: bulkpaymentImg,
  },
];

const PrimaryCarousel = () => {
  return (
    <section className="payment-processing">
      <div className="section-header">
        <h2><span>Redefining</span> Payment Processing for You</h2>
      </div>

      <div className="cards">
        {services.map((item, idx) => (
          <div className="card" key={idx}>
            <img src={item.icon} alt={item.title} className="icon" />
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <div className="arrow">→</div>
          </div>
        ))}
      </div>

      {/* Optional carousel dots */}
      <div className="carousel-dots">
        <span className="dot arrow arrow-left active">&#129174;</span>
        <span className="dot arrow">&#x1F896;</span>
      </div>
    </section>
  );
};

export default PrimaryCarousel;