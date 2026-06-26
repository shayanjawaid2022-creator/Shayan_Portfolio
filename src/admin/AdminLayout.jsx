import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { signOut } from '../firebase/auth';
import {
  FiUser, FiGrid, FiTag, FiStar, FiLink2,
  FiSettings, FiLogOut, FiExternalLink
} from 'react-icons/fi';

const NAV_ITEMS = [
  { to: '/admin/dashboard', icon: <FiGrid />, label: 'Dashboard' },
  { to: '/admin/profile', icon: <FiUser />, label: 'Profile' },
  { to: '/admin/projects', icon: <FiGrid />, label: 'Projects' },
  { to: '/admin/categories', icon: <FiTag />, label: 'Categories' },
  { to: '/admin/services', icon: <FiStar />, label: 'Services' },
  { to: '/admin/socials', icon: <FiLink2 />, label: 'Socials & Contact' },
  { to: '/admin/settings', icon: <FiSettings />, label: 'Settings' },
];

export default function AdminLayout() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut();
    toast.success('Logged out');
    navigate('/admin');
  };

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-sidebar__brand">
          <h2>Admin Panel</h2>
          <p>Shayan Jawaid Portfolio</p>
        </div>

        <nav className="admin-sidebar__nav">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/admin/dashboard'}
              className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}
            >
              <span className="admin-nav-item__icon">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="admin-sidebar__bottom">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="admin-nav-item"
            style={{ marginBottom: '0.5rem' }}
          >
            <span className="admin-nav-item__icon"><FiExternalLink /></span>
            View Site
          </a>
          <button className="admin-nav-item" style={{ width: '100%' }} onClick={handleLogout}>
            <span className="admin-nav-item__icon"><FiLogOut /></span>
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="admin-content">
        <Outlet />
      </main>
    </div>
  );
}
