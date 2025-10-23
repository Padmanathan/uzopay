import './Footer.scss';
import facebookImg from "../../img/social/facebook.png";
import linkImg from "../../img/social/link.png";
import instaImg from "../../img/social/insta.png";
import scrollupImg from "../../img/ArrowUp.png";
const Footer = () => {
  return (
    <footer className="footer">
      <section className="top">
        <article className="brand">
          <h2>UzOPay</h2>
          <p>
            Our payment gateway simplifies transactions for e-commerce businesses, delivering fast and secure processing. With smooth integration, we enhance your store's payment capabilities. Optimize your checkout process and boost customer satisfaction easily.
          </p>
          <div className="social">
            <ul className='custom-inline'>
              <li><a title="facebook" href=""> <img src={facebookImg} alt="Facebook" aria-hidden="true"/></a></li>
              <li><a title="link" href=""> <img src={linkImg} alt="link" aria-hidden="true"/></a></li>
              <li><a title="insta" href=""> <img src={instaImg} alt="insta" aria-hidden="true"/></a></li>
            </ul>
           
          </div>
        </article>

        <section className="columns">
          <article className="column">
            <h4>Payment</h4>
            <ul>
              <li>Payment Gateway</li>
              <li>Payment Links</li>
              <li>Payment Methods</li>
              <li>Bulk Payment</li>
              <li>Invoice</li>
            </ul>
          </article>

          <article className="column">
            <h4>AI Banking</h4>
            <ul>
              <li>Current Account</li>
              <li>Accounting</li>
              <li>API Banking</li>
              <li>UPI Autopay</li>
              <li>Tax Payment</li>
            </ul>
          </article>

          <article className="column">
            <h4>Company</h4>
            <ul>
              <li>Cards</li>
              <li>CMS</li>
              <li>About us</li>
              <li>Contact us</li>
            </ul>
          </article>
        </section>
      </section>

      <section className="bottom">
        <span>© 2025 UzOPay</span>
        <article className="legal">
          <a href="#">Terms of Service</a>
          <a href="#">Privacy Policy</a>
        </article>
        <button
          className="scrollTop"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        ><img src={scrollupImg} />
        </button>
      </section>
    </footer>
  );
};

export default Footer;