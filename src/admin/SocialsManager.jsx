import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { useSettings } from '../hooks/useSettings';
import { updateSettings } from '../firebase/firestore';
import { FiSave, FiLink2 } from 'react-icons/fi';

const SOCIAL_PLATFORMS = [
  { key: 'instagram', label: 'Instagram', placeholder: 'https://instagram.com/shayan' },
  { key: 'linkedin', label: 'LinkedIn', placeholder: 'https://linkedin.com/in/shayan' },
  { key: 'fiverr', label: 'Fiverr', placeholder: 'https://fiverr.com/shayan' },
  { key: 'upwork', label: 'Upwork', placeholder: 'https://upwork.com/freelancers/shayan' },
  { key: 'behance', label: 'Behance', placeholder: 'https://behance.net/shayan' },
];

export default function SocialsManager() {
  const { settings, loading } = useSettings();
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    email: '',
    showreelLink: '',
    contactHeadline: "Let's make something worth watching",
    socials: { instagram: '', linkedin: '', fiverr: '', upwork: '', behance: '' },
    socialVisibility: { instagram: true, linkedin: true, fiverr: true, upwork: true, behance: true },
  });

  useEffect(() => {
    if (settings) {
      setForm((f) => ({
        email: settings.email || '',
        showreelLink: settings.showreelLink || '',
        contactHeadline: settings.contactHeadline || "Let's make something worth watching",
        socials: { ...f.socials, ...settings.socials },
        socialVisibility: { ...f.socialVisibility, ...settings.socialVisibility },
      }));
    }
  }, [settings]);

  const setSocial = (key, val) => setForm((f) => ({ ...f, socials: { ...f.socials, [key]: val } }));
  const toggleVisibility = (key) =>
    setForm((f) => ({ ...f, socialVisibility: { ...f.socialVisibility, [key]: !f.socialVisibility[key] } }));

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateSettings(form);
      toast.success('Settings saved!');
    } catch {
      toast.error('Save failed');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="loading-wrap"><div className="spinner" /></div>;

  return (
    <div>
      <div className="admin-page-header">
        <h1 className="admin-page-title">Socials & Contact</h1>
        <button className="btn btn-gold" onClick={handleSave} disabled={saving}>
          <FiSave /> {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      {/* General */}
      <div className="admin-card">
        <div className="admin-card__title">General</div>
        <div className="admin-form-row">
          <div className="form-group">
            <label className="form-label">Contact Email</label>
            <input className="form-input" type="email" value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              placeholder="admin@shayan.com" />
          </div>
          <div className="form-group">
            <label className="form-label">Showreel Link (Hero CTA)</label>
            <input className="form-input" value={form.showreelLink}
              onChange={(e) => setForm((f) => ({ ...f, showreelLink: e.target.value }))}
              placeholder="https://youtube.com/watch?v=..." />
          </div>
        </div>
        <div className="form-group" style={{ marginTop: '1rem' }}>
          <label className="form-label">Contact Section Headline</label>
          <input className="form-input" value={form.contactHeadline}
            onChange={(e) => setForm((f) => ({ ...f, contactHeadline: e.target.value }))}
            placeholder="Let's make something worth watching" />
        </div>
      </div>

      {/* Social Links */}
      <div className="admin-card">
        <div className="admin-card__title"><FiLink2 /> Social Links</div>
        {SOCIAL_PLATFORMS.map(({ key, label, placeholder }) => (
          <div key={key} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <label className="toggle" title={`Toggle ${label} visibility`}>
              <input
                type="checkbox"
                checked={form.socialVisibility[key] !== false}
                onChange={() => toggleVisibility(key)}
              />
              <span className="toggle-slider" />
            </label>
            <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
              <label className="form-label">{label}</label>
              <input
                className="form-input"
                value={form.socials[key]}
                onChange={(e) => setSocial(key, e.target.value)}
                placeholder={placeholder}
              />
            </div>
          </div>
        ))}
        <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
          Toggle visibility to show/hide individual social links on the public site.
        </p>
      </div>
    </div>
  );
}
