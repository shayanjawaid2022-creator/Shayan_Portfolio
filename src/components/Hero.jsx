import { motion } from 'framer-motion';
import { useProfile } from '../hooks/useProfile';
import { useSettings } from '../hooks/useSettings';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, delay, ease: [0.25, 0.1, 0.25, 1] },
});

export default function Hero() {
  const { profile } = useProfile();
  const { settings } = useSettings();

  const name = profile?.name || 'Shayan Jawaid';
  const nameParts = name.split(' ');
  const firstName = nameParts[0];
  const lastName = nameParts.slice(1).join(' ');
  const subtitle = profile?.heroSubtitle || 'Filmmaker · Available Worldwide';
  const tagline = profile?.tagline || 'Filmmaker & Visual Storyteller';
  const stats = profile?.stats || {
    years: '5+',
    projects: '80+',
    clients: '40+',
    awards: '12',
  };
  const showreelLink = settings?.showreelLink || '#';

  return (
    <section className="hero" id="home">
      <div className="hero__bg" />
      <div className="hero__orb" />

      <div className="hero__inner">
        <motion.p className="hero__subtitle" {...fadeUp(0)}>
          {subtitle}
        </motion.p>

        <motion.h1 className="hero__name" {...fadeUp(0.1)}>
          {firstName}
          <br />
          <em>{lastName}</em>
        </motion.h1>

        <motion.div className="hero__stats" {...fadeUp(0.2)}>
          {[
            { value: stats.years, label: 'Years Experience' },
            { value: stats.projects, label: 'Projects Completed' },
            { value: stats.clients, label: 'Happy Clients' },
            { value: stats.awards, label: 'Awards Won' },
          ].map((s) => (
            <div key={s.label}>
              <span className="hero__stat-value">{s.value}</span>
              <p className="hero__stat-label">{s.label}</p>
            </div>
          ))}
        </motion.div>

        <motion.p className="hero__tagline" {...fadeUp(0.3)}>
          {tagline}
        </motion.p>

        <motion.div className="hero__ctas" {...fadeUp(0.4)}>
          <a
            href={showreelLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold"
          >
            ▶ Watch Showreel
          </a>
          <a href="#portfolio" className="btn btn-outline">
            View Work
          </a>
        </motion.div>
      </div>
    </section>
  );
}
