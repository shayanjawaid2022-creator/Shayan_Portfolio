import { motion } from 'framer-motion';
import { useServices } from '../hooks/useServices';
import {
  FiCamera, FiSliders, FiScissors, FiVideo,
  FiStar, FiEdit, FiAward, FiFilm
} from 'react-icons/fi';

const ICON_MAP = {
  camera: FiCamera, sliders: FiSliders, scissors: FiScissors,
  video: FiVideo, star: FiStar, edit: FiEdit, award: FiAward, film: FiFilm,
};

const PLACEHOLDER_SERVICES = [
  {
    id: 's1', icon: 'camera', name: 'Cinematography',
    description: 'Breathtaking visuals captured with precision — from handheld intimacy to sweeping aerial shots.',
    tags: ['4K', 'ARRI', 'Sony'],
  },
  {
    id: 's2', icon: 'sliders', name: 'Color Grading',
    description: 'Cinematic color science that transforms raw footage into emotionally resonant imagery.',
    tags: ['DaVinci', 'LUT', 'HDR'],
  },
  {
    id: 's3', icon: 'scissors', name: 'Video Editing',
    description: 'Seamless storytelling through precise cuts, pacing, and rhythm that keep audiences engaged.',
    tags: ['Premiere', 'Resolve', 'FCPX'],
  },
  {
    id: 's4', icon: 'film', name: 'Direction',
    description: 'Full creative direction from pre-production through final delivery — your vision, my craft.',
    tags: ['Commercial', 'Narrative', 'Doc'],
  },
];

export default function Services() {
  const { services } = useServices();

  const displayServices = services.length > 0 ? services : PLACEHOLDER_SERVICES;

  const getIcon = (iconKey) => {
    const Icon = ICON_MAP[iconKey] || FiStar;
    return <Icon />;
  };

  return (
    <section className="section" id="services" style={{ background: 'var(--bg-primary)' }}>
      <div className="container">
        <div className="services__layout">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="section-label">What I Offer</p>
            <h2 className="display-lg" style={{ marginBottom: '2rem' }}>Services</h2>
            <p className="services__left-tagline">
              From pre-production planning to final color grade, I offer comprehensive
              filmmaking services for brands, agencies, and independent productions
              worldwide.
            </p>
            <a href="#contact" className="btn btn-gold">Get a Quote</a>
          </motion.div>

          {/* Right grid */}
          <div className="services__grid">
            {displayServices.map((svc, i) => (
              <motion.div
                key={svc.id}
                className="service-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="service-card__icon">{getIcon(svc.icon)}</div>
                <h3 className="service-card__name">{svc.name}</h3>
                <p className="service-card__desc">{svc.description}</p>
                {svc.tags?.length > 0 && (
                  <div className="service-card__tags">
                    {svc.tags.map((t) => (
                      <span key={t} className="tag-chip">{t}</span>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
