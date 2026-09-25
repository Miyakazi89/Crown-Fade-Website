import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-grid">

        <div>
          <div className="footer-logo">
            <span>♛</span>
            <div>
              <strong>CROWN</strong>
              <small>& FADE</small>
            </div>
          </div>

          <p className="footer-description">
            Precision cuts. Classic style. Modern confidence.
          </p>
        </div>

        <div>
          <h3>Explore</h3>
          <Link to="/">Home</Link>
          <Link to="/services">Services</Link>
          <Link to="/about">About Us</Link>
          <Link to="/booking">Book Appointment</Link>
        </div>

        <div>
          <h3>Visit Us</h3>
          <p>143 Sir Lowry</p>
          <p>Foreshore, Cape Town,8001</p>
          <p>South Africa</p>
        </div>

        <div>
          <h3>Opening Hours</h3>
          <p>Mon – Fri: 09:00 – 18:00</p>
          <p>Saturday: 08:00 – 16:00</p>
          <p>Sunday: 10:00 – 14:00</p>
        </div>

      </div>

      <div className="footer-bottom">
        <span>© 2026 Crown & Fade Barbers. All rights reserved.</span>

        <Link to="/terms">
          Terms & Conditions
        </Link>
      </div>
    </footer>
  );
};

export default Footer;