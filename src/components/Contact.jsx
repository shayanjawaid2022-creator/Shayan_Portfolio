import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import toast from 'react-hot-toast';
import { useSettings } from '../hooks/useSettings';
import {
  FiInstagram, FiLinkedin, FiExternalLink
} from 'react-icons/fi';
import { SiFiverr, SiUpwork, SiBehance } from 'react-icons/si';

const SOCIAL_ICONS = {
  instagram: <FiInstagram />,
  linkedin: <FiLinkedin />,
  fiverr: <SiFiverr />,
  upwork: <SiUpwork />,
  behance: <SiBehance />,
};

const SOCIAL_LABELS = {
  instagram: 'Instagram',
  linkedin: 'LinkedIn',
  fiverr: 'Fiverr',
  upwork: 'Upwork',
  behance: 'Behance',
};

const PROJECT_TYPES = [
  'Short Film', 'Commercial', 'Music Video', 'Documentary',
  'Corporate Video', 'Color Grading', 'Video Editing', 'Other',
];

export default function Contact() {
  const { settings } = useSettings();
  const formRef = useRef(null);
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({
    name: '', email: '', projectType: '', message: '',
  });

  const headline = settings?.contactHeadline || "Let's make something worth watching";
  const socials = settings?.socials || {};
  const visibility = settings?.socialVisibility || {};

  const visibleSocials = Object.entries(SOCIAL_LABELS).filter(
    ([key]) => socials[key] && visibility[key] !== false
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      toast.success('Message sent! I\'ll be in touch soon.');
      setForm({ name: '', email: '', projectType: '', message: '' });
    } catch (err) {
      console.error(err);
      const fallback = settings?.email || 'shayan@example.com';
      toast.error(`Failed to send. Email me at ${fallback}`, { duration: 5000 });
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="contact section" id="contact" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <div className="contact__layout">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="section-label">Get In Touch</p>
            <h2 className="contact__headline">{headline}</h2>
            <p className="contact__subtext">
              Whether you have a project in mind, need a quote, or just want to say
              hello — my inbox is always open. I typically respond within 24 hours.
            </p>

            {visibleSocials.length > 0 ? (
              <div className="contact__socials">
                {visibleSocials.map(([key, label]) => (
                  <a
                    key={key}
                    href={socials[key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                  >
                    <span className="social-link__icon">{SOCIAL_ICONS[key]}</span>
                    {label}
                    <FiExternalLink size={12} style={{ marginLeft: 'auto', opacity: 0.4 }} />
                  </a>
                ))}
              </div>
            ) : (
              <div className="contact__socials">
                {Object.entries(SOCIAL_LABELS).map(([key, label]) => (
                  <div key={key} className="social-link" style={{ cursor: 'default' }}>
                    <span className="social-link__icon">{SOCIAL_ICONS[key]}</span>
                    {label}
                    <FiExternalLink size={12} style={{ marginLeft: 'auto', opacity: 0.2 }} />
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <form ref={formRef} className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  name="from_name"
                  type="text"
                  className="form-input"
                  placeholder="John Doe"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  name="from_email"
                  type="email"
                  className="form-input"
                  placeholder="john@company.com"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-type">Project Type</label>
                <select
                  id="contact-type"
                  name="project_type"
                  className="form-select"
                  value={form.projectType}
                  onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                  required
                >
                  <option value="" disabled>Select a project type...</option>
                  {PROJECT_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-message">Tell me about your project</label>
                <textarea
                  id="contact-message"
                  name="message"
                  className="form-textarea"
                  placeholder="Briefly describe your project, timeline, and budget..."
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>

              <button
                type="submit"
                className="btn btn-gold"
                disabled={sending}
                style={{ width: '100%', justifyContent: 'center' }}
              >
                {sending ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
