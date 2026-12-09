
import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer" id="about">

      <div className="footer-main">

        <div className="footer-brand-block">
          <a className="footer-brand" href="#home">
            omni<span>store</span><b>.</b>
          </a>

          <p>
            Everyday essentials.
            <br />
            A little more intentional.
          </p>

          <div className="footer-socials">
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://www.pinterest.com/" target="_blank" rel="noreferrer">Pinterest</a>
          </div>
        </div>

        <div className="footer-links">

          <div>
            <strong>Explore</strong>
            <a href="#home">Home</a>
            <a href="#shop">Shop all</a>
            <a href="#shop">New arrivals</a>
            <a href="#shop">Best sellers</a>
          </div>

          <div>
            <strong>Customer Care</strong>
            <a href="mailto:support@omnistore.example">Contact us</a>
            <a href="#about">FAQs</a>
            <a href="#about">Shipping information</a>
            <a href="#about">Returns policy</a>
          </div>

          <div>
            <strong>Our World</strong>
            <a href="#about">Our philosophy</a>
            <a href="#about">About OmniStore</a>
            <a href="#about">Privacy policy</a>
          </div>

        </div>

        <div className="footer-signoff">
          <span>GOOD THINGS TAKE</span>
          <strong>GOOD TASTE.</strong>
          <small>© {new Date().getFullYear()} OmniStore</small>
        </div>

      </div>

      <div className="footer-bottom">
        <span>Thoughtfully curated. Happily yours.</span>
        <span>India · INR ₹</span>
      </div>

    </footer>
  );
}

export default Footer;
