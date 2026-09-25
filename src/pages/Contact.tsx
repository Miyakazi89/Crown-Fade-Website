const Contact = () => {
  return (
    <main className="contact-page">
      <section className="contact-hero">
        <h1>Get In Touch</h1>
        <p>
          Ready for your next fresh cut? Contact Crown & Fade Barbers
          and let us help you look your best.
        </p>
      </section>

      <section className="contact-wrapper">
        <div className="contact-info">
          <h2>Visit Our Shop</h2>

          <div className="info-card">
            <span>📍</span>
            <div>
              <h3>Location</h3>
              <p>143 Sir Lowry, Foreshore, Cape Town, 8001</p>
            </div>
          </div>

          <div className="info-card">
            <span>📞</span>
            <div>
              <h3>Phone</h3>
              <p>+27 71 234 5678</p>
            </div>
          </div>

          <div className="info-card">
            <span>✉️</span>
            <div>
              <h3>Email</h3>
              <p>info@crownfade.co.za</p>
            </div>
          </div>

          <div className="info-card">
            <span>🕒</span>
            <div>
              <h3>Opening Hours</h3>
              <p>Mon - Fri: 09:00 - 18:00</p>
              <p>Sat: 08:00 - 16:00</p>
              <p>Sun: 10:00 - 14:00</p>
            </div>
          </div>
        </div>

        <div className="contact-form-card">
          <h2>Send a Message</h2>

          <form className="contact-form">
            <input type="text" placeholder="Your Full Name" />
            <input type="email" placeholder="Email Address" />
            <input type="tel" placeholder="Phone Number" />

            <textarea
              rows={6}
              placeholder="Tell us how we can help..."
            ></textarea>

            <button type="submit">
              Send Message
            </button>
          </form>
        </div>
      </section>
    </main>
  );
};

export default Contact;