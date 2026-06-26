import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';

// Public components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import Services from './components/Services';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

// Admin components
import AdminLogin from './admin/AdminLogin';
import AdminLayout from './admin/AdminLayout';
import AdminDashboard from './admin/AdminDashboard';
import ProfileManager from './admin/ProfileManager';
import ProjectsManager from './admin/ProjectsManager';
import CategoriesManager from './admin/CategoriesManager';
import ServicesManager from './admin/ServicesManager';
import SocialsManager from './admin/SocialsManager';
import Settings from './admin/Settings';

// Grain overlay for cinematic feel
const GrainOverlay = () => <div className="grain-overlay" aria-hidden="true" />;

// Protected route wrapper
function RequireAuth({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (loading) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-primary)' }}>
      <div className="spinner" />
    </div>
  );
  if (!user) return <Navigate to="/admin" state={{ from: location }} replace />;
  return children;
}

// Portfolio one-pager
function PublicSite() {
  return (
    <>
      <GrainOverlay />
      <Navbar />
      <Hero />
      <Portfolio />
      <Services />
      <About />
      <Contact />
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      {/* Public portfolio */}
      <Route path="/" element={<PublicSite />} />

      {/* Admin login */}
      <Route path="/admin" element={<AdminLogin />} />

      {/* Protected admin routes */}
      <Route
        path="/admin"
        element={
          <RequireAuth>
            <AdminLayout />
          </RequireAuth>
        }
      >
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="profile" element={<ProfileManager />} />
        <Route path="projects" element={<ProjectsManager />} />
        <Route path="categories" element={<CategoriesManager />} />
        <Route path="services" element={<ServicesManager />} />
        <Route path="socials" element={<SocialsManager />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
