const About = () => {
  return (
    <main className="about-page">
      <section className="about-hero">
        <h1>About Crown & Fade</h1>
        <p>
          At Crown & Fade, we believe every client deserves to look and feel
          their best. Our barbers combine traditional craftsmanship with modern
          grooming techniques to deliver exceptional results.
        </p>
      </section>

      <section className="about-content">
        <div className="about-card">
          <h2>Our Mission</h2>
          <p>
            To provide premium barbering services in a welcoming environment
            where every client leaves looking sharp and feeling confident.
          </p>
        </div>

        <div className="about-card">
          <h2>Why Choose Us?</h2>
          <ul>
            <li>✓ Skilled and experienced barbers</li>
            <li>✓ Modern and classic haircut styles</li>
            <li>✓ Quality grooming products</li>
            <li>✓ Friendly and professional service</li>
            <li>✓ Clean and comfortable atmosphere</li>
          </ul>
        </div>

        <div className="about-card">
          <h2>Our Story</h2>
          <p>
            Founded with a passion for excellence, Crown & Fade has grown into
            a trusted grooming destination. We take pride in helping our
            community look their best through quality cuts, beard grooming, and
            personalized service.
          </p>
        </div>
      </section>
    </main>
  );
};

export default About;