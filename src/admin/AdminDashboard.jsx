import { useAuth } from '../hooks/useAuth';
import { useProjects } from '../hooks/useProjects';
import { useCategories } from '../hooks/useCategories';
import { useServices } from '../hooks/useServices';
import { FiGrid, FiTag, FiStar, FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function AdminDashboard() {
  const { user } = useAuth();
  const { projects } = useProjects();
  const { categories } = useCategories();
  const { services } = useServices();

  const stats = [
    { label: 'Projects', value: projects.length, icon: <FiGrid />, link: '/admin/projects' },
    { label: 'Categories', value: categories.length, icon: <FiTag />, link: '/admin/categories' },
    { label: 'Services', value: services.length, icon: <FiStar />, link: '/admin/services' },
    { label: 'Visible', value: projects.filter((p) => p.visible).length, icon: <FiGrid />, link: '/admin/projects' },
  ];

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Dashboard</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.25rem' }}>
            Welcome back, {user?.email}
          </p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2.5rem' }}>
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            className="admin-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            style={{ marginBottom: 0 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <span style={{ color: 'var(--accent)', fontSize: '1.1rem' }}>{s.icon}</span>
              <Link to={s.link} style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                <FiArrowRight />
              </Link>
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', fontWeight: 300, color: 'var(--accent)', lineHeight: 1 }}>
              {s.value}
            </div>
            <div style={{ fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              {s.label}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="admin-card">
        <div className="admin-card__title">Quick Actions</div>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link to="/admin/projects" className="btn btn-gold" style={{ fontSize: '0.75rem', padding: '0.6rem 1.2rem' }}>
            Add Project
          </Link>
          <Link to="/admin/profile" className="btn btn-outline" style={{ fontSize: '0.75rem', padding: '0.6rem 1.2rem' }}>
            Edit Profile
          </Link>
          <Link to="/admin/services" className="btn btn-outline" style={{ fontSize: '0.75rem', padding: '0.6rem 1.2rem' }}>
            Manage Services
          </Link>
          <a href="/" target="_blank" rel="noopener noreferrer" className="btn btn-ghost" style={{ fontSize: '0.75rem' }}>
            View Live Site ↗
          </a>
        </div>
      </div>
    </div>
  );
}
