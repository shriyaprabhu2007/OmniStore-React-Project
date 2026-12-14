import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer" id="about">
      <div className="footer-main">
        <div className="footer-brand-block"><a className="footer-brand" href="/">omni<span>store</span><b>.</b></a><p>Everyday essentials.<br />A little more intentional.</p></div>
        <div className="footer-links"><div><strong>Explore</strong><a href="#shop">Shop all</a><a href="#shop">New arrivals</a><a href="#shop">Best sellers</a></div><div><strong>Our world</strong><a href="#about">Our philosophy</a><a href="#about">Contact</a><a href="#about">FAQs</a></div></div>
        <div className="footer-signoff"><span>GOOD THINGS TAKE</span><strong>GOOD TASTE.</strong><small>© {new Date().getFullYear()} OmniStore</small></div>
      </div>
      <div className="footer-bottom"><span>Thoughtfully curated. Happily yours.</span><span>India · INR ₹</span></div>
    </footer>
  );
}

export default Footer;