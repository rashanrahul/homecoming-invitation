
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const targetDate = new Date("2026-12-02T10:00:00+05:30").getTime();

const calculateTime = () => {
  const now = new Date().getTime();
  const difference = targetDate - now;

  if (difference <= 0) {
    return null;
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
};

function Countdown() {
  const [timeLeft, setTimeLeft] = useState(calculateTime);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTime());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const items = [
    { label: "Days", value: timeLeft?.days },
    { label: "Hours", value: timeLeft?.hours },
    { label: "Minutes", value: timeLeft?.minutes },
    { label: "Seconds", value: timeLeft?.seconds },
  ];

  return (
    <section className="countdown-section">

      <p className="section-eyebrow">
        COUNTING EVERY MOMENT
      </p>

      <h2 className="section-title">
        Until We Celebrate
      </h2>

      {timeLeft ? (
        <div className="countdown-grid">

          {items.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="countdown-card"
            >
              <h3 className="text-4xl md:text-6xl text-[#D4AF37]">
                {String(item.value).padStart(2, "0")}
              </h3>

              <p>
                {item.label}
              </p>
            </motion.div>
          ))}

        </div>
      ) : (
        <h3>
          Our Homecoming Celebration Has Begun!
        </h3>
      )}

      <p className="countdown-note">
        We can't wait to celebrate this beautiful day with you.
      </p>

    </section>
  );
}

export default Countdown;
