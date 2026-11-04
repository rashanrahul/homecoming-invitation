
import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Send } from "lucide-react";

function RSVP() {
  const [name, setName] = useState("");
  const [attendance, setAttendance] = useState("Yes, I will attend");
  const [guests, setGuests] = useState("1");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const whatsappNumber = "94707937390";

    const whatsappMessage = `
HOMECOMING RSVP

Couple: Tharindu & Nimalsha
Date: 02 December 2026
Time: 10.00 AM

Guest Name: ${name}
Attendance: ${attendance}
Number of Guests: ${guests}
Message: ${message || "No additional message"}

Thank you!
    `;

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(url, "_blank");
  };

  return (
    <section className="rsvp-section" id="rsvp">

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rsvp-content"
      >

        <Heart className="rsvp-heart" size={35} />

        <p className="section-eyebrow">
          WE WOULD LOVE TO SEE YOU
        </p>

        <h2 className="section-title">
          Kindly RSVP
        </h2>

        <p className="rsvp-intro">
          Please let us know if you can join our special celebration.
        </p>

        <form
          onSubmit={handleSubmit}
          className="rsvp-form"
        >

          <div>
            <label>
              Your Name *
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              required
            />
          </div>

          <div>
            <label>
              Will you attend? *
            </label>

            <select
              value={attendance}
              onChange={(e) => setAttendance(e.target.value)}
            >
              <option>Yes, I will attend</option>
              <option>Sorry, I can't attend</option>
            </select>
          </div>

          <div>
            <label>
              Number of Guests
            </label>

            <select
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
            >
              <option value="1">1 Guest</option>
              <option value="2">2 Guests</option>
              <option value="3">3 Guests</option>
              <option value="4">4 Guests</option>
              <option value="5">5 Guests</option>
            </select>
          </div>

          <div>
            <label>
              Additional Message
            </label>

            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your wishes..."
              rows="4"
            />
          </div>

          <button
            type="submit"
            className="rsvp-submit"
          >
            <Send size={20} />
            Send RSVP via WhatsApp
          </button>

        </form>

      </motion.div>

    </section>
  );
}

export default RSVP;
