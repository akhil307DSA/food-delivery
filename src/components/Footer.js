import Link from "next/link";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer" id="main-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <span>🐼</span> Foodpanda
            </div>
            <p className="footer-desc">
              Delivering happiness to your doorstep. Fresh food from the best restaurants in your city.
            </p>
            <div className="footer-socials">
              <a href="#" className="social-link" aria-label="Twitter">𝕏</a>
              <a href="#" className="social-link" aria-label="Instagram">📷</a>
              <a href="#" className="social-link" aria-label="Facebook">📘</a>
            </div>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Quick Links</h4>
            <Link href="/" className="footer-link">Home</Link>
            <Link href="/restaurants" className="footer-link">Restaurants</Link>
            <Link href="/cart" className="footer-link">Cart</Link>
            <Link href="/track" className="footer-link">Track Order</Link>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Support</h4>
            <a href="#" className="footer-link">Help Center</a>
            <a href="#" className="footer-link">Safety</a>
            <a href="#" className="footer-link">Terms of Service</a>
            <a href="#" className="footer-link">Privacy Policy</a>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Contact</h4>
            <p className="footer-contact">📧 support@foodpanda.com</p>
            <p className="footer-contact">📞 +91 1800-FOOD-PANDA</p>
            <p className="footer-contact">📍 Bengaluru, India</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Foodpanda. All rights reserved. Built with ❤️</p>
        </div>
      </div>
    </footer>
  );
}
