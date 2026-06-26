import { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { useProjects } from '../hooks/useProjects';
import { useCategories } from '../hooks/useCategories';
import { addProject, updateProject, deleteProject } from '../firebase/firestore';
import { uploadProjectThumbnail } from '../firebase/storage';
import { FiPlus, FiEdit2, FiTrash2, FiEye, FiEyeOff, FiUpload, FiX } from 'react-icons/fi';

const EMPTY_FORM = {
  title: '', category: '', year: '', link: '', thumbnail: '', description: '', visible: true, order: 0,
};

export default function ProjectsManager() {
  const { projects, loading } = useProjects();
  const { categories } = useCategories();
  const [modalOpen, setModalOpen] = useState(false);
  const [editProject, setEditProject] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [thumbFile, setThumbFile] = useState(null);
  const [thumbPreview, setThumbPreview] = useState('');
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { 'image/*': [] },
    multiple: false,
    onDrop: ([file]) => {
      if (!file) return;
      setThumbFile(file);
      setThumbPreview(URL.createObjectURL(file));
    },
  });

  const openAdd = () => {
    setEditProject(null);
    setForm(EMPTY_FORM);
    setThumbFile(null);
    setThumbPreview('');
    setModalOpen(true);
  };

  const openEdit = (p) => {
    setEditProject(p);
    setForm({ ...EMPTY_FORM, ...p });
    setThumbFile(null);
    setThumbPreview(p.thumbnail || '');
    setModalOpen(true);
  };

  const closeModal = () => { setModalOpen(false); setEditProject(null); };

  const handleSave = async () => {
    if (!form.title || !form.category || !form.year) {
      toast.error('Title, category, and year are required');
      return;
    }
    setSaving(true);
    try {
      let thumbnail = form.thumbnail;
      if (thumbFile) {
        thumbnail = await uploadProjectThumbnail(thumbFile);
      }
      const data = { ...form, thumbnail, order: form.order || projects.length };
      if (editProject) {
        await updateProject(editProject.id, data);
        toast.success('Project updated');
      } else {
        await addProject(data);
        toast.success('Project added');
      }
      closeModal();
    } catch (err) {
      toast.error('Save failed: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteProject(id);
      toast.success('Project deleted');
      setConfirmDelete(null);
    } catch {
      toast.error('Delete failed');
    }
  };

  const toggleVisible = async (p) => {
    await updateProject(p.id, { visible: !p.visible });
    toast.success(p.visible ? 'Project hidden' : 'Project visible');
  };

  const catLabels = categories.map((c) => c.label);

  return (
    <div>
      <div className="admin-page-header">
        <h1 className="admin-page-title">Projects</h1>
        <button className="btn btn-gold" onClick={openAdd}>
          <FiPlus /> Add Project
        </button>
      </div>

      {loading ? (
        <div className="loading-wrap"><div className="spinner" /></div>
      ) : (
        <div className="admin-card" style={{ overflowX: 'auto' }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Thumbnail</th>
                <th>Title</th>
                <th>Category</th>
                <th>Year</th>
                <th>Visible</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {projects.length === 0 ? (
                <tr><td colSpan={6} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '3rem' }}>
                  No projects yet. Add your first one!
                </td></tr>
              ) : projects.map((p) => (
                <tr key={p.id}>
                  <td>
                    {p.thumbnail
                      ? <img src={p.thumbnail} alt={p.title} className="admin-table__thumb" />
                      : <div className="admin-table__thumb" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>—</div>
                    }
                  </td>
                  <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{p.title}</td>
                  <td>
                    <span className="badge badge-muted">{p.category}</span>
                  </td>
                  <td>{p.year}</td>
                  <td>
                    <span className={`badge ${p.visible ? 'badge-success' : 'badge-muted'}`}>
                      {p.visible ? 'Visible' : 'Hidden'}
                    </span>
                  </td>
                  <td>
                    <div className="admin-table__actions">
                      <button className="icon-btn success" onClick={() => toggleVisible(p)} title={p.visible ? 'Hide' : 'Show'}>
                        {p.visible ? <FiEye /> : <FiEyeOff />}
                      </button>
                      <button className="icon-btn" onClick={() => openEdit(p)} title="Edit"><FiEdit2 /></button>
                      <button className="icon-btn danger" onClick={() => setConfirmDelete(p)} title="Delete"><FiTrash2 /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={(e) => e.target === e.currentTarget && closeModal()}>
            <motion.div className="modal" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}>
              <div className="modal__header">
                <h2 className="modal__title">{editProject ? 'Edit Project' : 'Add Project'}</h2>
                <button className="modal__close" onClick={closeModal}><FiX /></button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="admin-form-row">
                  <div className="form-group">
                    <label className="form-label">Title *</label>
                    <input className="form-input" value={form.title} onChange={(e) => set('title', e.target.value)} placeholder="Project Title" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Year *</label>
                    <input className="form-input" value={form.year} onChange={(e) => set('year', e.target.value)} placeholder="2024" />
                  </div>
                </div>

                <div className="admin-form-row">
                  <div className="form-group">
                    <label className="form-label">Category *</label>
                    <select className="form-select" value={form.category} onChange={(e) => set('category', e.target.value)}>
                      <option value="">Select category...</option>
                      {catLabels.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Video Link (YouTube/Vimeo)</label>
                    <input className="form-input" value={form.link} onChange={(e) => set('link', e.target.value)} placeholder="https://youtube.com/watch?v=..." />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Description (optional)</label>
                  <textarea className="form-textarea" value={form.description} onChange={(e) => set('description', e.target.value)} rows={3} placeholder="Brief description..." style={{ minHeight: 80 }} />
                </div>

                <div className="form-group">
                  <label className="form-label">Thumbnail Image</label>
                  
                  {/* Image Preview */}
                  {thumbPreview && (
                    <div className="dropzone-preview" style={{ marginBottom: '1rem' }}>
                      <img src={thumbPreview} alt="Preview" />
                      <button 
                        type="button" 
                        className="dropzone-preview__remove" 
                        onClick={() => { setThumbPreview(''); setThumbFile(null); set('thumbnail', ''); }}
                      >
                        <FiX />
                      </button>
                    </div>
                  )}

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', alignItems: 'start' }}>
                    {/* File Dropzone */}
                    <div {...getRootProps()} className={`dropzone ${isDragActive ? 'active' : ''}`} style={{ padding: '1rem 0.5rem', minHeight: 120 }}>
                      <input {...getInputProps()} />
                      <div className="dropzone__icon" style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}><FiUpload /></div>
                      <p className="dropzone__text" style={{ fontSize: '0.75rem' }}>Upload File</p>
                      <p className="dropzone__hint" style={{ fontSize: '0.62rem' }}>Requires Blaze Plan</p>
                    </div>

                    {/* Text input */}
                    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
                      <div>
                        <label className="form-label" style={{ fontSize: '0.75rem', marginBottom: '0.35rem' }}>Paste Image URL (100% Free)</label>
                        <input
                          className="form-input"
                          value={form.thumbnail}
                          onChange={(e) => {
                            set('thumbnail', e.target.value);
                            setThumbPreview(e.target.value);
                          }}
                          placeholder="e.g. /my-thumbnail.jpg or http://..."
                          style={{ fontSize: '0.78rem', padding: '0.45rem 0.75rem' }}
                        />
                      </div>
                      <p style={{ fontSize: '0.68rem', color: 'var(--text-muted)', lineHeight: 1.3, marginTop: '0.5rem' }}>
                        Tip: Save your thumbnail to the <code>public/</code> folder and link it as <code>/filename.jpg</code>.
                      </p>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', paddingTop: '0.5rem' }}>
                  <button className="btn btn-ghost" onClick={closeModal}>Cancel</button>
                  <button className="btn btn-gold" onClick={handleSave} disabled={saving}>
                    {saving ? 'Saving...' : editProject ? 'Update' : 'Add Project'}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Confirm Delete */}
      <AnimatePresence>
        {confirmDelete && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="modal" style={{ maxWidth: 380 }} initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}>
              <div className="confirm-dialog">
                <div className="confirm-dialog__icon">🗑️</div>
                <h3 className="confirm-dialog__title">Delete Project?</h3>
                <p className="confirm-dialog__text">
                  "<strong>{confirmDelete.title}</strong>" will be permanently deleted.
                </p>
                <div className="confirm-dialog__actions">
                  <button className="btn btn-ghost" onClick={() => setConfirmDelete(null)}>Cancel</button>
                  <button className="btn btn-gold" style={{ background: '#fc8181', color: '#0a0a0a' }} onClick={() => handleDelete(confirmDelete.id)}>
                    Delete
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
