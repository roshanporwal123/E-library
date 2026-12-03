import "./ContactMap.css";

const LIBRARY = {
  address: "Central Library, College Road, Indore, Madhya Pradesh 452001",
  phone: "+91 98765 43210",
  email: "library@example.com",
  timings: [
    { day: "Mon - Fri", time: "8:00 AM - 8:00 PM" },
    { day: "Saturday", time: "9:00 AM - 7:00 PM" },
    { day: "Sunday", time: "Closed" },
  ],
};

const ContactMap = () => {
  const query = encodeURIComponent(LIBRARY.address);
  const mapSrc = `https://maps.google.com/maps?q=${query}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${query}`;

  return (
    <section className="contact-section">
      <h2 className="contact-title">Contact & Location</h2>

      <div className="contact-grid">
        <div className="contact-info">
          <div className="contact-card">
            <span className="contact-icon">📍</span>
            <div>
              <h4>Address</h4>
              <p>{LIBRARY.address}</p>
            </div>
          </div>

          <div className="contact-card">
            <span className="contact-icon">📞</span>
            <div>
              <h4>Phone</h4>
              <a href={`tel:${LIBRARY.phone.replace(/\s/g, "")}`}>
                {LIBRARY.phone}
              </a>
            </div>
          </div>

          <div className="contact-card">
            <span className="contact-icon">✉️</span>
            <div>
              <h4>Email</h4>
              <a href={`mailto:${LIBRARY.email}`}>{LIBRARY.email}</a>
            </div>
          </div>

          <div className="contact-card">
            <span className="contact-icon">🕒</span>
            <div>
              <h4>Timings</h4>
              {LIBRARY.timings.map((t) => (
                <p key={t.day} className="timing-row">
                  <strong>{t.day}:</strong> {t.time}
                </p>
              ))}
            </div>
          </div>

          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="directions-btn"
          >
            Get Directions →
          </a>
        </div>

        <div className="map-wrapper">
          <iframe
            title="Library Location"
            src={mapSrc}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default ContactMap;