import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, CalendarCheck, CreditCard } from 'lucide-react';
import AlphaXContact from './AlphaXContact';
import Payment from './Payment';
import './BookingSlider.css';

const SLIDES = [
  { id: 'appointment', label: 'Appointment', icon: <CalendarCheck size={16} /> },
  { id: 'payment',     label: 'Payment',     icon: <CreditCard size={16} /> },
];

const slideVariants = {
  enter: (dir) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0 }),
  center:        ({ x: 0, opacity: 1 }),
  exit:  (dir)  => ({ x: dir > 0 ? '-100%' : '100%', opacity: 0 }),
};

const BookingSlider = () => {
  const [index, setIndex]   = useState(0);
  const [direction, setDir] = useState(1);

  const goTo = (next) => {
    setDir(next > index ? 1 : -1);
    setIndex(next);
  };
  const prev = () => index > 0                  && goTo(index - 1);
  const next = () => index < SLIDES.length - 1  && goTo(index + 1);

  return (
    <section id="booking-slider" className="booking-slider-section">
      {/* ── Tab pills ── */}
      <div className="slider-tabs">
        {SLIDES.map((s, i) => (
          <button
            key={s.id}
            className={`slider-tab ${i === index ? 'active' : ''}`}
            onClick={() => goTo(i)}
          >
            {s.icon}
            {s.label}
          </button>
        ))}
      </div>

      {/* ── Slide track ── */}
      <div className="slider-track-wrapper">
        {/* Prev arrow */}
        <button
          className={`slider-arrow slider-arrow-left ${index === 0 ? 'hidden' : ''}`}
          onClick={prev}
          aria-label="Previous slide"
        >
          <ChevronLeft size={22} />
        </button>

        <div className="slider-track">
          <AnimatePresence custom={direction} initial={false} mode="popLayout">
            <motion.div
              key={index}
              className="slider-slide"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              {index === 0 ? <AlphaXContact /> : <Payment />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Next arrow */}
        <button
          className={`slider-arrow slider-arrow-right ${index === SLIDES.length - 1 ? 'hidden' : ''}`}
          onClick={next}
          aria-label="Next slide"
        >
          <ChevronRight size={22} />
        </button>
      </div>

      {/* ── Dots ── */}
      <div className="slider-dots">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            className={`slider-dot ${i === index ? 'active' : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Go to ${SLIDES[i].label}`}
          />
        ))}
      </div>
    </section>
  );
};

export default BookingSlider;
