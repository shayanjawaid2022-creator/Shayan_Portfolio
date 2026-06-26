import { useState } from 'react';
import { motion } from 'framer-motion';
import { useProjects } from '../hooks/useProjects';
import { useCategories } from '../hooks/useCategories';
import { FiExternalLink } from 'react-icons/fi';

export default function Portfolio() {
  const { projects, loading } = useProjects();
  const { categories } = useCategories();
  const [activeFilter, setActiveFilter] = useState('All');

  const displayProjects = projects.filter((p) => p.visible);

  const filterLabels = ['All', ...categories.map((c) => c.label)];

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
