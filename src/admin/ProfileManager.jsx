import { useState, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import toast from 'react-hot-toast';
import { useProfile } from '../hooks/useProfile';
import { updateProfile } from '../firebase/firestore';
import { uploadProfilePhoto } from '../firebase/storage';
import { FiUpload, FiUser, FiSave } from 'react-icons/fi';

export default function ProfileManager() {
  const { profile, loading } = useProfile();
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [form, setForm] = useState({
    name: '', tagline: '', heroSubtitle: '', location: '', bio: '',
    photoURL: '',
    stats: { years: '', projects: '', clients: '', awards: '' },
  });

  useEffect(() => {
    if (profile) {
      setForm((f) => ({
        ...f,
        ...profile,
        stats: { ...f.stats, ...profile.stats },
      }));
    }
  }, [profile]);

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));
  const setStat = (key, val) => setForm((f) => ({ ...f, stats: { ...f.stats, [key]: val } }));

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { 'image/*': [] },
    multiple: false,
    onDrop: async ([file]) => {
      if (!file) return;
      setUploading(true);
      try {
        const url = await uploadProfilePhoto(file);
        set('photoURL', url);
        toast.success('Photo uploaded!');
      } catch (err) {
        toast.error(err.message || 'Upload failed');
      } finally {
        setUploading(false);
      }
    },
  });

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateProfile(form);
      toast.success('Profile saved!');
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
        <h1 className="admin-page-title">Profile</h1>
        <button className="btn btn-gold" onClick={handleSave} disabled={saving}>
          <FiSave /> {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      {/* Photo */}
      <div className="admin-card">
        <div className="admin-card__title"><FiUpload /> Profile Photo</div>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
          <div style={{ width: 100, height: 100, borderRadius: '50%', overflow: 'hidden', border: '2px solid var(--border)', background: 'var(--bg-elevated)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            {form.photoURL
              ? <img src={form.photoURL} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              : <FiUser size={32} color="var(--text-muted)" />
            }
          </div>
          <div {...getRootProps()} className={`dropzone ${isDragActive ? 'active' : ''}`} style={{ flex: 1 }}>
            <input {...getInputProps()} />
            <div className="dropzone__icon"><FiUpload /></div>
            <p className="dropzone__text">{uploading ? 'Uploading...' : 'Drop photo here or click to browse'}</p>
            <p className="dropzone__hint">JPG, PNG — Max 5MB (Requires Firebase Blaze Plan)</p>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '1.25rem' }}>
          <label className="form-label" htmlFor="profile-photo-url">Or Paste a Direct Image URL (100% Free Option)</label>
          <input
            id="profile-photo-url"
            className="form-input"
            value={form.photoURL}
            onChange={(e) => set('photoURL', e.target.value)}
            placeholder="e.g. /my-profile.jpg or https://i.imgur.com/...png"
          />
          <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.4rem', lineHeight: 1.4 }}>
            💡 <strong>Completely Free Tip:</strong> Place your image inside the <code>public/</code> folder of this project (e.g. <code>public/avatar.jpg</code>) and type <code>/avatar.jpg</code> here. It will be built and hosted on Vercel for free!
          </p>
        </div>
      </div>

      {/* Basic Info */}
      <div className="admin-card">
        <div className="admin-card__title">Basic Info</div>
        <div className="admin-form-row">
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input className="form-input" value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="Shayan Jawaid" />
          </div>
          <div className="form-group">
            <label className="form-label">Location</label>
            <input className="form-input" value={form.location} onChange={(e) => set('location', e.target.value)} placeholder="Karachi, Pakistan" />
          </div>
        </div>
        <div className="form-group" style={{ marginTop: '1rem' }}>
          <label className="form-label">Tagline (shows in meta / about)</label>
          <input className="form-input" value={form.tagline} onChange={(e) => set('tagline', e.target.value)} placeholder="Filmmaker & Visual Storyteller" />
        </div>
        <div className="form-group" style={{ marginTop: '1rem' }}>
          <label className="form-label">Hero Subtitle (below name)</label>
          <input className="form-input" value={form.heroSubtitle} onChange={(e) => set('heroSubtitle', e.target.value)} placeholder="Filmmaker · Available Worldwide" />
        </div>
      </div>

      {/* Bio */}
      <div className="admin-card">
        <div className="admin-card__title">About Bio</div>
        <div className="form-group">
          <label className="form-label">Bio Text (about section)</label>
          <textarea
            className="form-textarea"
            value={form.bio}
            onChange={(e) => set('bio', e.target.value)}
            rows={8}
            placeholder="Tell your story..."
          />
        </div>
      </div>

      {/* Stats */}
      <div className="admin-card">
        <div className="admin-card__title">Stats (Hero section)</div>
        <div className="admin-form-row">
          {['years', 'projects', 'clients', 'awards'].map((key) => (
            <div className="form-group" key={key}>
              <label className="form-label">{key.charAt(0).toUpperCase() + key.slice(1)}</label>
              <input
                className="form-input"
                value={form.stats[key]}
                onChange={(e) => setStat(key, e.target.value)}
                placeholder={key === 'years' ? '5+' : '80+'}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
