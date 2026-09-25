import { useState } from "react";

const Booking = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("Classic Haircut");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [showModal, setShowModal] = useState(false);

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();

    if (!date || !time) {
      alert("Please select a date and time.");
      return;
    }

    setShowModal(true);
  };

  const formatDateForGoogle = (d: Date) => {
    return d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  };

  const addToGoogleCalendar = () => {
    const start = new Date(`${date}T${time}`);

    const end = new Date(start);
    end.setHours(end.getHours() + 1);

    const url =
      `https://calendar.google.com/calendar/render?action=TEMPLATE` +
      `&text=${encodeURIComponent(`Crown & Fade - ${service}`)}` +
      `&dates=${formatDateForGoogle(start)}/${formatDateForGoogle(end)}` +
      `&details=${encodeURIComponent(
        `${service} appointment for ${name}`
      )}` +
      `&location=${encodeURIComponent(
        "Crown & Fade Barbers"
      )}`;

    window.open(url, "_blank");
  };

  const downloadICS = () => {
    const start = new Date(`${date}T${time}`);

    const end = new Date(start);
    end.setHours(end.getHours() + 1);

    const formatICS = (d: Date) => {
      return d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    };

    const icsContent = `
BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
SUMMARY:Crown & Fade - ${service}
DESCRIPTION:${service} appointment for ${name}
LOCATION:Crown & Fade Barbers
DTSTART:${formatICS(start)}
DTEND:${formatICS(end)}
END:VEVENT
END:VCALENDAR
`;

    const blob = new Blob([icsContent], {
      type: "text/calendar;charset=utf-8",
    });

    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);
    link.download = "appointment.ics";
    link.click();
  };

  return (
    <main className="booking-page">
      <section className="booking-header">
        <h1>Book Your Appointment</h1>
        <p>
          Reserve your spot at Crown & Fade and enjoy
          a premium grooming experience.
        </p>
      </section>

      <section className="booking-container">
        <form onSubmit={handleBooking} className="booking-form">
          <h2>Appointment Details</h2>

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="tel"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <select
            value={service}
            onChange={(e) => setService(e.target.value)}
          >
            <option>Classic Haircut</option>
            <option>Beard Grooming</option>
            <option>Haircut & Beard Combo</option>
            <option>Kids Haircut</option>
            <option>Hot Towel Shave</option>
            <option>VIP Experience</option>
          </select>

          <div className="date-time">
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />

            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
          </div>

          <button type="submit" className="booking-btn">
            Confirm Booking
          </button>
        </form>

        <div className="booking-info">
          <h2>Why Choose Crown & Fade?</h2>

          <div className="booking-feature">
            ✂️ Skilled Professional Barbers
          </div>

          <div className="booking-feature">
            👑 Premium Barber Experience
          </div>

          <div className="booking-feature">
            ⏰ Convenient Scheduling
          </div>

          <div className="booking-feature">
            ⭐ Outstanding Customer Service
          </div>
        </div>
      </section>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <button
              className="close-btn"
              onClick={() => setShowModal(false)}
            >
              ×
            </button>

            <h2>Appointment Confirmed!</h2>

            <p>
              Thank you for booking with Crown & Fade.
            </p>

            <div className="calendar-buttons">
              <button onClick={addToGoogleCalendar}>
                Google Calendar
              </button>

              <button onClick={downloadICS}>
                Apple / Outlook Calendar
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default Booking;