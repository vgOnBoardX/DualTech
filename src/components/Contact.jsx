import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send, Sparkles } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [result, setResult] = useState('');
  const [focused, setFocused] = useState('');

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult('Sending...');

    const formData = new FormData(event.target);
    const payload = {
      name: formData.get('name'),
      email: formData.get('email'),
      service: formData.get('service'),
      message: formData.get('message'),
    };

    try {
      // 1️⃣ Save to MongoDB via our Express API
      const dbRes = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      
      if (!dbRes.ok) {
        const errorText = await dbRes.text();
        console.error('API Error:', dbRes.status, errorText);
        throw new Error(`Server error: ${dbRes.status}`);
      }
      
      const dbData = await dbRes.json();
      if (!dbData.success) throw new Error(dbData.message);

      // 2️⃣ Send email notification via Web3Forms
      formData.append('access_key', '1e24487c-b6af-46e2-86f2-f8782c4c6e83');
      const emailRes = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const emailData = await emailRes.json();

      if (emailData.success) {
        setResult('✓ Message sent & booking saved!');
        event.target.reset();
      } else {
        // DB save succeeded, email failed — still a partial success
        setResult('✓ Booking saved! (Email notification may be delayed)');
        event.target.reset();
      }
    } catch (err) {
      console.error(err);
      setResult('❌ Something went wrong. Please try again.');
    }
  };

  const infoItems = [
    { icon: <Mail size={20} />, label: 'Email Us', value: 'dualtech066@gmail.com' },
    { icon: <MapPin size={20} />, label: 'Headquarters', value: 'Global Remote Setup' },
    { icon: <Phone size={20} />, label: 'Call Us', value: '+91 90641 10604  /  +91 89006 43591' },
  ];

  const formContainerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
  };

  const formItemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="contact-bg-orb" />
      <div className="container">
        <motion.div
          className="section-header-group"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-eyebrow">Get In Touch</p>
          <h2 className="section-title">Book an <span className="text-neon">Appointment</span></h2>
          <p className="section-subtitle">Ready to build something amazing? Drop us a message and we'll get back to you within 24 hours.</p>
        </motion.div>

        <div className="contact-grid">
          {/* Info Panel */}
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="glass-card info-card">
              <div className="info-card-header">
                <Sparkles size={20} className="info-sparkle text-neon" />
                <p className="info-card-tagline">Let's collaborate and create something extraordinary together.</p>
              </div>
              <div className="info-items">
                {infoItems.map(({ icon, label, value }, i) => (
                  <motion.div
                    className="info-item"
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 + i * 0.12 }}
                  >
                    <div className="info-icon">{icon}</div>
                    <div>
                      <h4>{label}</h4>
                      <p>{value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="info-availability">
                <span className="avail-dot" />
                Currently accepting new projects
              </div>
            </div>
          </motion.div>

          {/* Form Panel */}
          <motion.div
            className="contact-form-container glass-card"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <motion.form
              onSubmit={onSubmit}
              className="contact-form"
              variants={formContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.div className="form-row" variants={formItemVariants}>
                <div className={`form-group ${focused === 'name' ? 'focused' : ''}`}>
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text" id="name" name="name" required
                    onFocus={() => setFocused('name')}
                    onBlur={() => setFocused('')}
                  />
                </div>
                <div className={`form-group ${focused === 'email' ? 'focused' : ''}`}>
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email" id="email" name="email" required
                    onFocus={() => setFocused('email')}
                    onBlur={() => setFocused('')}
                  />
                </div>
              </motion.div>

              <motion.div className={`form-group ${focused === 'service' ? 'focused' : ''}`} variants={formItemVariants}>
                <label htmlFor="service">Service Needed</label>
                <select
                  id="service" name="service" required
                  onFocus={() => setFocused('service')}
                  onBlur={() => setFocused('')}
                >
                  <option value="">Select a service...</option>
                  <option value="UI/UX Design">UI/UX Design</option>
                  <option value="Web Development">Web Development</option>
                  <option value="Full-Stack Solution">Full-Stack Solution</option>
                  <option value="Brand Identity">Brand Identity</option>
                  <option value="SEO Optimization">SEO Optimization</option>
                  <option value="Other">Other</option>
                </select>
              </motion.div>

              <motion.div className={`form-group ${focused === 'message' ? 'focused' : ''}`} variants={formItemVariants}>
                <label htmlFor="message">Project Details</label>
                <textarea
                  id="message" name="message" rows="5" required
                  onFocus={() => setFocused('message')}
                  onBlur={() => setFocused('')}
                />
              </motion.div>

              <motion.div variants={formItemVariants}>
                <button type="submit" className="btn-primary submit-btn">
                  Send Request <Send size={17} />
                </button>
              </motion.div>

              {result && (
                <motion.p
                  className="form-result"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {result}
                </motion.p>
              )}
            </motion.form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
