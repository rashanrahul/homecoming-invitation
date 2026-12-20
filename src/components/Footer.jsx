import { motion } from "framer-motion";
import { Heart, MapPin, CalendarDays, Sparkles, Phone } from "lucide-react";

function Footer() {
  return (
    <>
      <footer className="invitation-footer">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="footer-copy"
        >
          <Sparkles size={28} />
          <p className="section-eyebrow">With love &amp; happiness</p>
          <h2>Tharindu &amp; Nimalsha</h2>
          <Heart size={25} fill="currentColor" />
          <p>
            Thank you for being a part of our special day. Your presence and
            blessings mean the world to us.
          </p>
          <div className="footer-meta">
            <span><CalendarDays size={17} /> 02 December 2026</span>
            <span><MapPin size={17} /> Colombo, Sri Lanka</span>
          </div>
        </motion.div>
      </footer>
      <div className="footer-credit" aria-label="Invitation creator">
        <span>Aradhana Invitations</span>
        <a href="tel:+94707937390">
          <Phone size={15} />
          +94 70 793 7390
        </a>
      </div>
    </>
  );
}

export default Footer;
