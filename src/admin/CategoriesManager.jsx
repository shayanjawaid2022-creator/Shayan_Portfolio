import { useState } from 'react';
import toast from 'react-hot-toast';
import { AnimatePresence, motion } from 'framer-motion';
import { useCategories } from '../hooks/useCategories';
import { useProjects } from '../hooks/useProjects';
import { addCategory, updateCategory, deleteCategory } from '../firebase/firestore';
import { FiPlus, FiEdit2, FiTrash2, FiX, FiCheck } from 'react-icons/fi';

const slugify = (str) =>
  str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export default function CategoriesManager() {
  const { categories, loading } = useCategories();
  const { projects } = useProjects();
  const [newLabel, setNewLabel] = useState('');
  const [editId, setEditId] = useState(null);
  const [editLabel, setEditLabel] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [adding, setAdding] = useState(false);

  const handleAdd = async () => {
    if (!newLabel.trim()) return;
    setAdding(true);
    try {
      await addCategory({
        label: newLabel.trim(),
        slug: slugify(newLabel.trim()),
        order: categories.length,
      });
      toast.success('Category added');
      setNewLabel('');
    } catch {
      toast.error('Failed to add');
    } finally {
      setAdding(false);
    }
  };

  const handleEdit = async (id) => {
    if (!editLabel.trim()) return;
    try {
      await updateCategory(id, { label: editLabel.trim(), slug: slugify(editLabel.trim()) });
      toast.success('Category updated');
      setEditId(null);
    } catch {
      toast.error('Update failed');
    }
  };

  const handleDelete = async (cat) => {
    const usedBy = projects.filter((p) => p.category === cat.label);
    if (usedBy.length > 0) {
      toast.error(`Used by ${usedBy.length} project(s). Reassign first.`);
      setConfirmDelete(null);
      return;
    }
    try {
      await deleteCategory(cat.id);
      toast.success('Category deleted');
      setConfirmDelete(null);
    } catch {
      toast.error('Delete failed');
    }
  };

  return (
    <div>
      <div className="admin-page-header">
        <h1 className="admin-page-title">Categories</h1>
      </div>

      {/* Add new */}
      <div className="admin-card">
        <div className="admin-card__title"><FiPlus /> Add Category</div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
          <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
            <label className="form-label">Category Label</label>
            <input
              className="form-input"
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
              placeholder="e.g. Documentary"
              onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
            />
          </div>
          <button className="btn btn-gold" onClick={handleAdd} disabled={adding || !newLabel.trim()}>
            {adding ? 'Adding...' : 'Add'}
          </button>
        </div>
        <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.75rem' }}>
          Slug auto-generated. The "All" tab is always present and cannot be deleted.
        </p>
      </div>

      {/* List */}
      <div className="admin-card">
        <div className="admin-card__title">All Categories</div>
        {loading ? (
          <div className="loading-wrap"><div className="spinner" /></div>
        ) : categories.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            No categories yet. The "All" filter always appears. Add categories to enable filtering.
          </p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order</th>
                <th>Label</th>
                <th>Slug</th>
                <th>Projects</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((cat, i) => (
                <tr key={cat.id}>
                  <td style={{ color: 'var(--text-muted)' }}>{i + 1}</td>
                  <td>
                    {editId === cat.id ? (
                      <input
                        className="form-input"
                        value={editLabel}
                        onChange={(e) => setEditLabel(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleEdit(cat.id)}
                        style={{ padding: '0.4rem 0.75rem' }}
                        autoFocus
                      />
                    ) : (
                      <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{cat.label}</span>
                    )}
                  </td>
                  <td style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>{cat.slug}</td>
                  <td>{projects.filter((p) => p.category === cat.label).length}</td>
                  <td>
                    <div className="admin-table__actions">
                      {editId === cat.id ? (
                        <>
                          <button className="icon-btn success" onClick={() => handleEdit(cat.id)}><FiCheck /></button>
                          <button className="icon-btn" onClick={() => setEditId(null)}><FiX /></button>
                        </>
                      ) : (
                        <>
                          <button className="icon-btn" onClick={() => { setEditId(cat.id); setEditLabel(cat.label); }}><FiEdit2 /></button>
                          <button className="icon-btn danger" onClick={() => setConfirmDelete(cat)}><FiTrash2 /></button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Confirm Delete */}
      <AnimatePresence>
        {confirmDelete && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="modal" style={{ maxWidth: 380 }} initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}>
              <div className="confirm-dialog">
                <div className="confirm-dialog__icon">🗑️</div>
                <h3 className="confirm-dialog__title">Delete Category?</h3>
                <p className="confirm-dialog__text">Delete "<strong>{confirmDelete.label}</strong>"?</p>
                <div className="confirm-dialog__actions">
                  <button className="btn btn-ghost" onClick={() => setConfirmDelete(null)}>Cancel</button>
                  <button className="btn btn-gold" style={{ background: '#fc8181', color: '#0a0a0a' }} onClick={() => handleDelete(confirmDelete)}>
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
