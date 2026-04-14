import { useEffect, useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import Services from './components/Services';
import BookingSlider from './components/BookingSlider';
import './index.css';
import './App.css';

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const cursorRef = useRef(null);

  useEffect(() => {
    const moveCursor = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }
    };
    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  return (
    <>
      {/* Scroll Progress */}
      <motion.div className="scroll-progress-bar" style={{ scaleX }} />

      {/* Cursor Glow */}
      <div ref={cursorRef} className="cursor-glow" />

      <Header />
      <main>
        <Hero />
        <AboutUs />
        <Services />
        <BookingSlider />
      </main>
      <footer className="site-footer">
        <div className="container">
          <div className="footer-inner">
            <div className="footer-brand">
              <span className="footer-logo">Dual<span className="text-neon">Tech</span></span>
              <p>Crafting digital excellence, one pixel at a time.</p>
            </div>
            <div className="footer-links">
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#services">Services</a>
              <a href="#payment">Payment</a>
              <a href="#contact">Contact</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} DualTech. All rights reserved.</p>
            <div className="footer-line"></div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
