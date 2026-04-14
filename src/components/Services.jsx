import { motion, useScroll, useTransform } from 'framer-motion';
import { Layout, Smartphone, Server, Paintbrush, Globe, Code } from 'lucide-react';
import { useRef } from 'react';
import './Services.css';

const servicesData = [
  {
    icon: <Layout size={26} />,
    title: 'UI/UX Design',
    description: 'Creating intuitive, engaging, and visually striking user interfaces tailored to your brand identity.',
    tag: 'Design',
  },
  {
    icon: <Code size={26} />,
    title: 'Web Development',
    description: 'Building responsive, fast, and scalable websites using the latest modern web technologies.',
    tag: 'Dev',
  },
  {
    icon: <Server size={26} />,
    title: 'Full-Stack Solutions',
    description: 'End-to-end development from robust backend architectures to dynamic frontend experiences.',
    tag: 'Full-Stack',
  },
  {
    icon: <Smartphone size={26} />,
    title: 'Responsive Design',
    description: 'Ensuring flawless user experiences across all devices, from mobile phones to widescreen monitors.',
    tag: 'Mobile',
  },
  {
    icon: <Globe size={26} />,
    title: 'SEO Optimization',
    description: 'Implementing structural best practices to ensure your platform ranks high and reaches your audience.',
    tag: 'Growth',
  },
  {
    icon: <Paintbrush size={26} />,
    title: 'Brand Identity',
    description: 'Crafting modern visual narratives that set you apart in a crowded digital landscape.',
    tag: 'Branding',
  },
];

const getVariant = (i) => {
  const patterns = [
    { hidden: { opacity: 0, x: -40, y: 20 }, visible: { opacity: 1, x: 0, y: 0 } },
    { hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } },
    { hidden: { opacity: 0, x: 40, y: 20 }, visible: { opacity: 1, x: 0, y: 0 } },
    { hidden: { opacity: 0, x: -40, y: -20 }, visible: { opacity: 1, x: 0, y: 0 } },
    { hidden: { opacity: 0, y: -50 }, visible: { opacity: 1, y: 0 } },
    { hidden: { opacity: 0, x: 40, y: -20 }, visible: { opacity: 1, x: 0, y: 0 } },
  ];
  return patterns[i % patterns.length];
};

const Services = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'center center'] });
  const titleY = useTransform(scrollYProgress, [0, 1], [40, 0]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

  return (
    <section id="services" className="section services-section" ref={sectionRef}>
      <div className="services-bg-radial" />

      <div className="container">
        <motion.div
          className="section-header-group"
          style={{ y: titleY, opacity: titleOpacity }}
        >
          <p className="section-eyebrow">What We Do</p>
          <h2 className="section-title">Our <span className="text-neon">Services</span></h2>
          <p className="section-subtitle">Everything you need to build, launch, and scale a world-class digital product.</p>
        </motion.div>

        <div className="services-grid">
          {servicesData.map((service, index) => {
            const variant = getVariant(index);
            return (
              <motion.div
                key={index}
                className="glass-card service-card"
                variants={{
                  hidden: variant.hidden,
                  visible: {
                    ...variant.visible,
                    transition: {
                      duration: 0.65,
                      delay: (index % 3) * 0.12,
                      ease: [0.25, 0.46, 0.45, 0.94],
                    },
                  },
                }}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                whileHover={{ 
                  y: -10, 
                  transition: { duration: 0.3, ease: 'easeOut' } 
                }}
              >
                <div className="service-card-header">
                  <div className="service-icon">{service.icon}</div>
                  <span className="service-tag">{service.tag}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
