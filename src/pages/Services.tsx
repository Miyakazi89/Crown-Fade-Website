const Services = () => {
  return (
    <main className="about-page">
      <section className="about-hero">
        <h1>Our Services</h1>
        <p>
          Professional grooming services designed to keep you looking sharp,
          confident, and stylish.
        </p>
      </section>

      <section className="about-content">
        <div className="about-card">
          <h2>Classic Haircut</h2>
          <span className="service-price">R120</span>
          <p>
            A clean, modern haircut tailored to your style and face shape.
          </p>
        </div>

        <div className="about-card">
          <h2>Beard Grooming</h2>
          <span className="service-price">R80</span>
          <p>
            Professional beard trimming, shaping and styling.
          </p>
        </div>

        <div className="about-card">
          <h2>Haircut & Beard Combo</h2>
          <span className="service-price">R180</span>
          <p>
            Complete grooming package for a fresh and polished look.
          </p>
        </div>

        <div className="about-card">
          <h2>Kids Haircut</h2>
          <span className="service-price">R90</span>
          <p>
            Stylish and comfortable haircuts for young gentlemen.
          </p>
        </div>

        <div className="about-card">
          <h2>Hot Towel Shave</h2>
          <span className="service-price">R100</span>
          <p>
            Traditional hot towel shave for a smooth and refreshing finish.
          </p>
        </div>

        <div className="about-card">
          <h2>VIP Experience</h2>
          <span className="service-price">R250</span>
          <p>
            Haircut, beard grooming, hot towel treatment and premium styling.
          </p>
        </div>
      </section>
    </main>
  );
};

export default Services;