
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";

const photos = [
  "/images/couple1.jpg",
  "/images/couple2.jpg",
  "/images/couple3.jpg",
  "/images/couple4.jpg",
];

function Gallery() {
  const [current, setCurrent] = useState(0);

  const nextPhoto = () => {
    setCurrent((prev) => (prev + 1) % photos.length);
  };

  const prevPhoto = () => {
    setCurrent((prev) => (prev - 1 + photos.length) % photos.length);
  };

  return (
    <section className="gallery-section">

      <Heart className="gallery-heart" size={30} />

      <p className="section-eyebrow">
        BEAUTIFUL MOMENTS
      </p>

      <h2 className="section-title">
        Our Memories
      </h2>

      <div className="gallery-frame">
          <AnimatePresence mode="wait">
            <motion.img
              key={current}
              src={photos[current]}
              alt={`Couple memory ${current + 1}`}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35 }}
              className="gallery-image"
            />
          </AnimatePresence>

        <button
          onClick={prevPhoto}
          aria-label="Previous photo"
          className="gallery-arrow gallery-arrow-left"
        >
          <ChevronLeft size={24} />
        </button>

        <button
          onClick={nextPhoto}
          aria-label="Next photo"
          className="gallery-arrow gallery-arrow-right"
        >
          <ChevronRight size={24} />
        </button>

      </div>

      <div className="gallery-thumbnails" aria-label="Choose a photo">
        {photos.map((photo, index) => (
          <button
            key={photo}
            onClick={() => setCurrent(index)}
            aria-label={`Show photo ${index + 1}`}
            aria-pressed={current === index}
            className={`gallery-thumbnail ${current === index ? "is-active" : ""}`}
          >
            <img src={photo} alt="" loading="lazy" />
          </button>
        ))}
      </div>

      <p className="gallery-caption">
        Every moment becomes a beautiful memory.
      </p>

    </section>
  );
}

export default Gallery;
