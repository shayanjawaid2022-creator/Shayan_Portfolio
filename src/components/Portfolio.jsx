import { useState } from 'react';
import { motion } from 'framer-motion';
import { useProjects } from '../hooks/useProjects';
import { useCategories } from '../hooks/useCategories';
import { FiExternalLink } from 'react-icons/fi';

const PLACEHOLDERS = [
  {
    id: 'p1', title: 'Into the Dark', category: 'Short Film',
    year: '2024', link: '#',
    thumbnail: 'https://images.unsplash.com/photo-1500462918059-b1a0cb512f1d?w=600&q=80',
    visible: true,
  },
  {
    id: 'p2', title: 'Neon Harvest', category: 'Commercial',
    year: '2024', link: '#',
    thumbnail: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=600&q=80',
    visible: true,
  },
  {
    id: 'p3', title: 'Whisper', category: 'Horror',
    year: '2023', link: '#',
    thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80',
    visible: true,
  },
  {
    id: 'p4', title: 'Golden Hour', category: 'Color Grading',
    year: '2023', link: '#',
    thumbnail: 'https://images.unsplash.com/photo-1534067783941-51c9c23ecefd?w=600&q=80',
    visible: true,
  },
  {
    id: 'p5', title: 'Echoes', category: 'Short Film',
    year: '2022', link: '#',
    thumbnail: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=600&q=80',
    visible: true,
  },
  {
    id: 'p6', title: 'Urban Pulse', category: 'Commercial',
    year: '2022', link: '#',
    thumbnail: 'https://images.unsplash.com/photo-1519669556878-63bdad8a1a49?w=600&q=80',
    visible: true,
  },
];

export default function Portfolio() {
  const { projects, loading } = useProjects();
  const { categories } = useCategories();
  const [activeFilter, setActiveFilter] = useState('All');

  const displayProjects = projects.length > 0 ? projects.filter((p) => p.visible) : PLACEHOLDERS;

  const allCategoryLabels = ['All', ...categories.map((c) => c.label)];
  const filterLabels = allCategoryLabels.length > 1
    ? allCategoryLabels
    : ['All', 'Short Film', 'Horror', 'Commercial', 'Color Grading'];

  const filtered = activeFilter === 'All'
    ? displayProjects
    : displayProjects.filter((p) => p.category === activeFilter);

  return (
    <section className="portfolio section" id="portfolio">
      <div className="container">
        <div className="portfolio__header">
          <div>
            <p className="section-label">Selected Work</p>
            <h2 className="display-lg">Portfolio</h2>
          </div>
          <div className="portfolio__header-right">
            <a href="#contact" className="btn btn-outline" style={{ fontSize: '0.72rem', padding: '0.55rem 1.2rem' }}>
              Contact Me
            </a>
          </div>
        </div>

        {/* Filter tabs */}
        <div className="portfolio__filters">
          {filterLabels.map((label) => (
            <button
              key={label}
              className={`filter-btn ${activeFilter === label ? 'active' : ''}`}
              onClick={() => setActiveFilter(label)}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Grid */}
        {loading ? (
          <div className="loading-wrap"><div className="spinner" /></div>
        ) : (
          <motion.div
            className="portfolio__grid"
            layout
          >
            {filtered.map((project, i) => (
              <motion.a
                key={project.id}
                href={project.link || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                style={{ display: 'block' }}
                onClick={(e) => { if (!project.link || project.link === '#') e.preventDefault(); }}
              >
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="portfolio-card__img"
                  loading="lazy"
                  onError={(e) => {
                    e.target.style.background = 'var(--bg-elevated)';
                    e.target.src = '';
                  }}
                />
                <div className="portfolio-card__overlay">
                  <span className="portfolio-card__category">{project.category}</span>
                  <h3 className="portfolio-card__title">{project.title}</h3>
                  <p className="portfolio-card__year">{project.year}</p>
                </div>
                <div className="portfolio-card__view">
                  <FiExternalLink size={14} />
                </div>
              </motion.a>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
