import { useState } from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const [showOffer, setShowOffer] = useState(true);

  return (
    <>
      {showOffer && (
        <div className="offer-overlay">
          <div className="offer-modal">
            <button
              className="offer-close"
              onClick={() => setShowOffer(false)}
            >
              ×
            </button>

            <div className="offer-icon">✂️</div>

            <h2>First Visit - 15% Off</h2>

            <p>
              Welcome to Crown & Fade Barbers. Enjoy 15% off your first haircut
              when you book with us today.
            </p>

            <div className="offer-buttons">
              <Link to="/booking" className="offer-book-btn">
                Book Now
              </Link>

              <button
                className="offer-later-btn"
                onClick={() => setShowOffer(false)}
              >
                Maybe Later
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="hero">
        <div className="hero-content">
          <h1>Premium Barber Experience</h1>

          <p>
            Precision cuts. Classic style. Modern confidence.
          </p>

          <Link to="/booking" className="hero-btn">
            Book Appointment
          </Link>
        </div>
      </main>
    </>
  );
};

export default Home;