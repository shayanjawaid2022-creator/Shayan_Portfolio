import { useState } from 'react';
import toast from 'react-hot-toast';
import { AnimatePresence, motion } from 'framer-motion';
import { useServices } from '../hooks/useServices';
import { addService, updateService, deleteService } from '../firebase/firestore';
import { FiPlus, FiEdit2, FiTrash2, FiX } from 'react-icons/fi';

const ICONS = ['camera', 'sliders', 'scissors', 'video', 'star', 'edit', 'award', 'film'];

const ICON_EMOJIS = {
  camera: '📷', sliders: '🎨', scissors: '✂️', video: '🎬',
  star: '⭐', edit: '✏️', award: '🏆', film: '🎞️',
};

const EMPTY_FORM = { name: '', description: '', icon: 'camera', tags: [], order: 0 };

export default function ServicesManager() {
  const { services, loading } = useServices();
  const [modalOpen, setModalOpen] = useState(false);
  const [editSvc, setEditSvc] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [tagInput, setTagInput] = useState('');
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const addTag = () => {
    const t = tagInput.trim();
    if (!t || form.tags.includes(t)) return;
    set('tags', [...form.tags, t]);
    setTagInput('');
  };

  const removeTag = (tag) => set('tags', form.tags.filter((t) => t !== tag));

  const openAdd = () => {
    setEditSvc(null);
    setForm({ ...EMPTY_FORM, order: services.length });
    setTagInput('');
    setModalOpen(true);
  };

  const openEdit = (svc) => {
    setEditSvc(svc);
    setForm({ ...EMPTY_FORM, ...svc, tags: svc.tags || [] });
    setTagInput('');
    setModalOpen(true);
  };

  const closeModal = () => { setModalOpen(false); setEditSvc(null); };

  const handleSave = async () => {
    if (!form.name) { toast.error('Service name required'); return; }
    setSaving(true);
    try {
      if (editSvc) {
        await updateService(editSvc.id, form);
        toast.success('Service updated');
      } else {
        await addService(form);
        toast.success('Service added');
      }
      closeModal();
    } catch {
      toast.error('Save failed');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteService(id);
      toast.success('Service deleted');
      setConfirmDelete(null);
    } catch {
      toast.error('Delete failed');
    }
  };

  return (
    <div>
      <div className="admin-page-header">
        <h1 className="admin-page-title">Services</h1>
        <button className="btn btn-gold" onClick={openAdd}><FiPlus /> Add Service</button>
      </div>

      {loading ? (
        <div className="loading-wrap"><div className="spinner" /></div>
      ) : services.length === 0 ? (
        <div className="admin-card" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
          No services yet. Add your first!
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
          {services.map((svc) => (
            <div key={svc.id} className="admin-card" style={{ marginBottom: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <span style={{ fontSize: '1.75rem' }}>{ICON_EMOJIS[svc.icon] || '⭐'}</span>
                <div className="admin-table__actions">
                  <button className="icon-btn" onClick={() => openEdit(svc)}><FiEdit2 /></button>
                  <button className="icon-btn danger" onClick={() => setConfirmDelete(svc)}><FiTrash2 /></button>
                </div>
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', marginBottom: '0.5rem' }}>{svc.name}</h3>
              <p style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', marginBottom: '1rem', lineHeight: 1.6 }}>{svc.description}</p>
              {svc.tags?.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                  {svc.tags.map((t) => <span key={t} className="tag-chip">{t}</span>)}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={(e) => e.target === e.currentTarget && closeModal()}>
            <motion.div className="modal" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}>
              <div className="modal__header">
                <h2 className="modal__title">{editSvc ? 'Edit Service' : 'Add Service'}</h2>
                <button className="modal__close" onClick={closeModal}><FiX /></button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="admin-form-row">
                  <div className="form-group">
                    <label className="form-label">Service Name *</label>
                    <input className="form-input" value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="Cinematography" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Icon</label>
                    <select className="form-select" value={form.icon} onChange={(e) => set('icon', e.target.value)}>
                      {ICONS.map((ic) => (
                        <option key={ic} value={ic}>{ICON_EMOJIS[ic]} {ic.charAt(0).toUpperCase() + ic.slice(1)}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea className="form-textarea" value={form.description} onChange={(e) => set('description', e.target.value)}
                    rows={3} style={{ minHeight: 80 }} placeholder="Brief description of this service..." />
                </div>

                <div className="form-group">
                  <label className="form-label">Tags</label>
                  <div className="tag-input-wrap" onClick={() => document.getElementById('tag-input').focus()}>
                    {form.tags.map((t) => (
                      <span key={t} className="tag-chip-admin">
                        {t}
                        <button type="button" onClick={() => removeTag(t)}><FiX size={10} /></button>
                      </span>
                    ))}
                    <input
                      id="tag-input"
                      className="tag-text-input"
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); addTag(); } }}
                      placeholder="Type + Enter"
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                  <button className="btn btn-ghost" onClick={closeModal}>Cancel</button>
                  <button className="btn btn-gold" onClick={handleSave} disabled={saving}>
                    {saving ? 'Saving...' : editSvc ? 'Update' : 'Add'}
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
                <h3 className="confirm-dialog__title">Delete Service?</h3>
                <p className="confirm-dialog__text">Delete "<strong>{confirmDelete.name}</strong>"?</p>
                <div className="confirm-dialog__actions">
                  <button className="btn btn-ghost" onClick={() => setConfirmDelete(null)}>Cancel</button>
                  <button className="btn btn-gold" style={{ background: '#fc8181', color: '#0a0a0a' }} onClick={() => handleDelete(confirmDelete.id)}>Delete</button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
