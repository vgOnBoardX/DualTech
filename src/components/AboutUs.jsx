import { motion, useScroll, useTransform } from 'framer-motion';
import { Users, Target, Zap, ArrowUpRight } from 'lucide-react';
import { useRef } from 'react';
import './AboutUs.css';


const cards = [
  {
    icon: <Users size={28} />,
    title: 'The Trio',
    desc: 'Founded by three friends united by a relentless passion for bleeding-edge technology. We merge three distinct skill sets to deliver comprehensive, battle-tested web solutions that outshine the competition.',
    color: '#39ff14',
  },
  {
    icon: <Target size={28} />,
    title: 'Our Mission',
    desc: 'To empower startups and established businesses alike by providing them with high-performing, visually stunning, and highly functional digital platforms.',
    color: '#39ff14',
  },
  {
    icon: <Zap size={28} />,
    title: 'Speed & Quality',
    desc: 'We don\'t just build websites; we engineer digital experiences. Performance optimization and pixel-perfect design are baked into our DNA from day one.',
    color: '#39ff14',
  },
];

const cardVariants = [
  { hidden: { opacity: 0, x: -60, rotateY: -15 }, visible: { opacity: 1, x: 0, rotateY: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } } },
  { hidden: { opacity: 0, y: 60, scale: 0.9 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] } } },
  { hidden: { opacity: 0, x: 60, rotateY: 15 }, visible: { opacity: 1, x: 0, rotateY: 0, transition: { duration: 0.7, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] } } },
];

const AboutUs = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  return (
    <section id="about" className="section about-section" ref={sectionRef}>
      {/* Parallax background stripe */}
      <motion.div className="about-bg-stripe" style={{ y: bgY }} />

      <div className="container">
        <motion.div
          className="section-header-group"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-eyebrow">Who We Are</p>
          <h2 className="section-title">About <span className="text-neon">AlphaX</span></h2>
          <p className="section-subtitle">Three developers. One vision. Infinite possibilities.</p>
        </motion.div>

        <div className="about-grid">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              className="glass-card about-card"
              variants={cardVariants[i]}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              <div className="about-card-top">
                <div className="icon-wrapper">
                  {card.icon}
                </div>
                <ArrowUpRight size={18} className="card-arrow" />
              </div>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
