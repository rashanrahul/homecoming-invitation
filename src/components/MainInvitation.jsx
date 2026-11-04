import { motion } from "framer-motion";
import Countdown from "./Countdown";
import Gallery from "./Gallery";
import Location from "./Location";
import RSVP from "./RSVP";
import Footer from "./Footer";
import { CalendarDays, Clock3, Heart, MapPin, Sparkles } from "lucide-react";

const eventDetails = [
  { icon: CalendarDays, label: "The date", value: "02 December 2026" },
  { icon: Clock3, label: "The time", value: "10.00 AM" },
  { icon: MapPin, label: "The place", value: "Groom's Residence, Colombo" },
];

function MainInvitation() {
  return (
    <main className="invitation-shell">
      <section className="hero-section">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="hero-copy"
        >
          <p className="hero-eyebrow">
            <Sparkles size={17} />
            With love and blessings
          </p>
          <h1 className="hero-title">
            Tharindu
            <span>&amp;</span>
            Nimalsha
          </h1>
          <p className="hero-subtitle">A beautiful homecoming celebration</p>
          <p className="hero-description">
            With the blessings of our families, we warmly invite you to celebrate
            the homecoming of our beloved couple as they begin a beautiful new
            chapter together.
          </p>
          <div className="hero-meta" aria-label="Celebration details">
            <span><CalendarDays size={16} /> 02 December 2026</span>
            <span><Clock3 size={16} /> 10.00 AM</span>
          </div>
          <a className="hero-link" href="#event-details">
            Join our celebration <Heart size={17} fill="currentColor" />
          </a>
        </motion.div>

        <motion.figure
          className="hero-photo"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <img src="/images/couple4.jpg" alt="Tharindu and Nimalsha together" />
          <Heart className="hero-heart" size={28} fill="currentColor" />
          <figcaption>
            <strong>02 . 12 . 2026</strong>
            <span>A day made for love</span>
          </figcaption>
        </motion.figure>
      </section>

      <motion.section
        className="welcome-section"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
      >
        <div className="welcome-layout">
          <div className="welcome-photo-wrap">
            <img
              className="welcome-photo"
              src="/images/couple1.jpg"
              alt="The couple sharing a walk together"
              loading="lazy"
            />
          </div>
          <div className="welcome-copy">
            <p className="section-eyebrow">You are cordially invited</p>
            <h2>Home is where our story begins.</h2>
            <p>
              Our hearts are filled with joy as we welcome our beloved couple
              home. We would be delighted to have you with us to share this
              special and memorable occasion.
            </p>
            <div className="welcome-signoff">
              <Heart size={18} fill="currentColor" />
              We can’t wait to celebrate with you
            </div>
          </div>
        </div>
      </motion.section>

      <section className="event-section" id="event-details">
        <p className="section-eyebrow">Save the date</p>
        <h2 className="section-title">The celebration</h2>
        <div className="event-cards">
          {eventDetails.map(({ icon: Icon, label, value }) => (
            <motion.article
              className="event-card"
              key={label}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
            >
              <Icon size={31} />
              <h3>{label}</h3>
              <p>{value}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <Countdown />
      <Gallery />
      <Location />
      <RSVP />
      <Footer />
    </main>
  );
}

export default MainInvitation;
