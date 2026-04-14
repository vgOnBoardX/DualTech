import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, ShieldCheck, Zap, Smartphone } from 'lucide-react';
import './Payment.css';

const PRIMARY_UPI = 'vashkarghosh022@oksbi';
const SECONDARY_UPI = '9064110604-2@ibl';
const PAYEE_NAME = 'Vashkar Ghosh';

const UPI_QR_URL = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=12&data=${encodeURIComponent(
  `upi://pay?pa=${PRIMARY_UPI}&pn=${encodeURIComponent(PAYEE_NAME)}&cu=INR`
)}`;

const UPI_APPS = [
  { name: 'GPay', emoji: '🟢', color: '#34A853' },
  { name: 'PhonePe', emoji: '🟣', color: '#5f259f' },
  { name: 'Paytm', emoji: '🔵', color: '#00BAF2' },
  { name: 'BHIM', emoji: '🟠', color: '#FF6B00' },
  { name: 'Amazon Pay', emoji: '🟡', color: '#FF9900' },
];

const CopyButton = ({ text }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button className={`copy-btn ${copied ? 'copied' : ''}`} onClick={handleCopy} title="Copy UPI ID">
      {copied ? <Check size={15} /> : <Copy size={15} />}
      <span>{copied ? 'Copied!' : 'Copy'}</span>
    </button>
  );
};

const Payment = () => {
  return (
    <section id="payment" className="section payment-section">
      <div className="payment-bg-orb payment-bg-orb-1" />
      <div className="payment-bg-orb payment-bg-orb-2" />

      <div className="container">
        {/* Header */}
        <motion.div
          className="section-header-group"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-eyebrow">Secure Payments</p>
          <h2 className="section-title">Pay for Your <span className="text-neon">Booking</span></h2>
          <p className="section-subtitle">
            Fast, secure UPI payments. Scan the QR or copy a UPI ID to pay via any app.
          </p>
        </motion.div>

        <div className="payment-grid">
          {/* QR Panel */}
          <motion.div
            className="glass-card qr-panel"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="qr-header">
              <ShieldCheck size={18} className="text-neon" />
              <span>Secure UPI Payment</span>
            </div>

            <div className="qr-frame">
              <div className="qr-glow" />
              <img
                src={UPI_QR_URL}
                alt="UPI QR Code — scan to pay"
                className="qr-image"
                loading="lazy"
              />
            </div>

            <p className="qr-hint">Scan with any UPI app</p>

            <div className="payee-badge">
              <div className="payee-avatar">VG</div>
              <div>
                <p className="payee-name">{PAYEE_NAME}</p>
                <p className="payee-sub">DualTech</p>
              </div>
            </div>
          </motion.div>

          {/* Info Panel */}
          <motion.div
            className="payment-info"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* UPI IDs */}
            <div className="glass-card upi-card">
              <h3 className="upi-card-title">
                <Smartphone size={18} className="text-neon" /> UPI IDs
              </h3>

              <div className="upi-id-row">
                <div className="upi-id-info">
                  <span className="upi-label">Primary (Google Pay / SBI)</span>
                  <span className="upi-value">{PRIMARY_UPI}</span>
                </div>
                <CopyButton text={PRIMARY_UPI} />
              </div>

              <div className="upi-divider" />

              <div className="upi-id-row">
                <div className="upi-id-info">
                  <span className="upi-label">Secondary</span>
                  <span className="upi-value">{SECONDARY_UPI}</span>
                </div>
                <CopyButton text={SECONDARY_UPI} />
              </div>
            </div>

            {/* Supported Apps */}
            <div className="glass-card apps-card">
              <h3 className="upi-card-title">
                <Zap size={18} className="text-neon" /> Supported Apps
              </h3>
              <div className="apps-row">
                {UPI_APPS.map((app) => (
                  <div className="app-chip" key={app.name}>
                    <span className="app-emoji">{app.emoji}</span>
                    <span>{app.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Note */}
            <motion.div
              className="payment-note"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.35 }}
            >
              <ShieldCheck size={16} />
              <p>
                After payment, email your transaction ID to{' '}
                <a href="mailto:vashkarghosh066@gmail.com" className="note-link">
                  vashkarghosh066@gmail.com
                </a>{' '}
                to confirm your booking.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Payment;
