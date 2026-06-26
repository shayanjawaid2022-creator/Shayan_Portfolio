import { motion } from 'framer-motion';
import { useProfile } from '../hooks/useProfile';
import { FiUser } from 'react-icons/fi';

export default function About() {
  const { profile } = useProfile();

  const bio = profile?.bio ||
    `I'm a filmmaker based in Karachi, Pakistan, with over 5 years of experience crafting cinematic stories for brands, agencies, and independent productions worldwide.

My work spans short films, commercial productions, horror features, and documentary content — each project approached with the same obsessive attention to visual language and emotional impact.

Before picking up a camera, I studied visual arts and spent years studying the craft of storytelling. Today, I collaborate with clients across Pakistan, the Middle East, and globally to bring bold visions to life.`;

  const photoURL = profile?.photoURL;
  const stats = profile?.stats || { years: '5+', projects: '80+', clients: '40+', awards: '12' };

  return (
    <section className="about section" id="about">
      <div className="container">
        <div className="about__layout">
          {/* Photo */}
          <motion.div
            className="about__photo-wrap"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {photoURL ? (
              <img src={photoURL} alt={profile?.name || 'Shayan Jawaid'} className="about__photo" />
            ) : (
              <div className="about__photo-placeholder">
                <FiUser />
              </div>
            )}
            <div className="about__photo-frame" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <p className="section-label">The Filmmaker</p>
            <h2 className="display-lg" style={{ marginBottom: '2rem' }}>About</h2>

            <p className="about__bio">{bio}</p>

            <div className="about__highlights">
              {[
                { num: stats.years, label: 'Years Experience' },
                { num: stats.projects, label: 'Projects' },
                { num: stats.clients, label: 'Clients' },
                { num: stats.awards, label: 'Awards' },
              ].map((h) => (
                <div key={h.label}>
                  <div className="about__highlight-num">{h.num}</div>
                  <div className="about__highlight-label">{h.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
