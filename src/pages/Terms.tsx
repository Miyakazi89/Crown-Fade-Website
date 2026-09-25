const Terms = () => {
  return (
    <main className="terms-page">
      <section className="terms-header">
        <h1>Terms & Conditions</h1>
        <p>
          Please read these terms carefully before booking an appointment
          with Crown & Fade Barbers.
        </p>
      </section>

      <section className="terms-content">
        <div className="terms-card">
          <h2>Appointments</h2>
          <p>
            Appointments should be booked in advance through our website.
            Walk-ins are welcome but are subject to availability.
          </p>
        </div>

        <div className="terms-card">
          <h2>Cancellation Policy</h2>
          <p>
            Please provide at least 24 hours notice if you need to cancel
            or reschedule your appointment.
          </p>
        </div>

        <div className="terms-card">
          <h2>Late Arrivals</h2>
          <p>
            Customers arriving more than 15 minutes late may need to
            reschedule their appointment to avoid disrupting other bookings.
          </p>
        </div>

        <div className="terms-card">
          <h2>Payments</h2>
          <p>
            Payments can be made by cash, debit card, or credit card.
            Prices are subject to change without prior notice.
          </p>
        </div>

        <div className="terms-card">
          <h2>Health & Safety</h2>
          <p>
            Crown & Fade maintains strict hygiene standards. Customers
            should inform staff of any allergies or skin conditions that
            may affect services.
          </p>
        </div>

        <div className="terms-card">
          <h2>Privacy</h2>
          <p>
            Customer information collected during bookings is used only
            for appointment management and communication purposes.
          </p>
        </div>
      </section>
    </main>
  );
};

export default Terms;