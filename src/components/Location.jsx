
import { motion } from "framer-motion";
import { MapPin, Navigation, Home } from "lucide-react";

function Location() {
  const mapUrl =
    "https://www.google.com/maps/search/?api=1&query=Colombo%2C%20Sri%20Lanka";

  const embedUrl =
    "https://maps.google.com/maps?q=Colombo%2C%20Sri%20Lanka&output=embed";

  return (
    <section className="location-section">

      <MapPin className="location-pin" size={35} />

      <p className="section-eyebrow">
        FIND OUR CELEBRATION
      </p>

      <h2 className="section-title">
        Where to Find Us
      </h2>

      <p className="location-intro">
        We warmly welcome you to our home.
      </p>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="location-content"
      >

        <div className="location-card">
          <div className="location-card-copy">
            <Home size={35} />
            <div>
              <h3>Groom's Residence</h3>
              <p>Colombo, Sri Lanka</p>
              <p>02 December 2026 | 10.00 AM</p>
            </div>
          </div>

        </div>

        <div className="location-map">
          <iframe
            title="Homecoming Location"
            src={embedUrl}
            width="100%"
            height="350"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <a
          href={mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="directions-link"
        >
          <Navigation size={20} />
          Get Directions
        </a>

      </motion.div>

    </section>
  );
}

export default Location;
