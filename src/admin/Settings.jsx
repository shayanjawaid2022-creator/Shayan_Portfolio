import { useState } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '../hooks/useAuth';
import { changePassword, changeEmail } from '../firebase/auth';
import { FiLock, FiMail, FiShield } from 'react-icons/fi';

export default function Settings() {
  const { user } = useAuth();
  const [pwForm, setPwForm] = useState({ current: '', next: '', confirm: '' });
  const [emailForm, setEmailForm] = useState({ current: '', newEmail: '' });
  const [savingPw, setSavingPw] = useState(false);
  const [savingEmail, setSavingEmail] = useState(false);

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (pwForm.next !== pwForm.confirm) { toast.error('Passwords do not match'); return; }
    if (pwForm.next.length < 6) { toast.error('Password must be at least 6 characters'); return; }
    setSavingPw(true);
    try {
      await changePassword(pwForm.current, pwForm.next);
      toast.success('Password updated!');
      setPwForm({ current: '', next: '', confirm: '' });
    } catch (err) {
      toast.error(err.message.includes('wrong-password') ? 'Current password is incorrect' : 'Password change failed');
    } finally {
      setSavingPw(false);
    }
  };

  const handleEmailChange = async (e) => {
    e.preventDefault();
    if (!emailForm.newEmail) { toast.error('Enter new email'); return; }
    setSavingEmail(true);
    try {
      await changeEmail(emailForm.current, emailForm.newEmail);
      toast.success('Email updated! Please log in again.');
      setEmailForm({ current: '', newEmail: '' });
    } catch (err) {
      toast.error(err.message.includes('wrong-password') ? 'Current password is incorrect' : 'Email change failed');
    } finally {
      setSavingEmail(false);
    }
  };

  return (
    <div>
      <div className="admin-page-header">
        <h1 className="admin-page-title">Settings</h1>
      </div>

      {/* Current user */}
      <div className="admin-card">
        <div className="admin-card__title"><FiShield /> Current Admin</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--accent-muted)', border: '1px solid var(--border-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)', fontSize: '1.2rem' }}>
            <FiMail />
          </div>
          <div>
            <p style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{user?.email}</p>
            <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', letterSpacing: '0.08em' }}>Firebase Auth · Admin</p>
          </div>
        </div>
      </div>

      {/* Change password */}
      <div className="admin-card">
        <div className="admin-card__title"><FiLock /> Change Password</div>
        <form onSubmit={handlePasswordChange} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: 480 }}>
          <div className="form-group">
            <label className="form-label">Current Password</label>
            <input type="password" className="form-input" value={pwForm.current}
              onChange={(e) => setPwForm((f) => ({ ...f, current: e.target.value }))}
              placeholder="Current password" required autoComplete="current-password" />
          </div>
          <div className="form-group">
            <label className="form-label">New Password</label>
            <input type="password" className="form-input" value={pwForm.next}
              onChange={(e) => setPwForm((f) => ({ ...f, next: e.target.value }))}
              placeholder="New password (min 6 chars)" required autoComplete="new-password" />
          </div>
          <div className="form-group">
            <label className="form-label">Confirm New Password</label>
            <input type="password" className="form-input" value={pwForm.confirm}
              onChange={(e) => setPwForm((f) => ({ ...f, confirm: e.target.value }))}
              placeholder="Repeat new password" required autoComplete="new-password" />
          </div>
          <button type="submit" className="btn btn-gold" disabled={savingPw} style={{ alignSelf: 'flex-start' }}>
            {savingPw ? 'Updating...' : 'Update Password'}
          </button>
        </form>
      </div>

      {/* Change email */}
      <div className="admin-card">
        <div className="admin-card__title"><FiMail /> Change Email</div>
        <form onSubmit={handleEmailChange} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: 480 }}>
          <div className="form-group">
            <label className="form-label">Current Password (for verification)</label>
            <input type="password" className="form-input" value={emailForm.current}
              onChange={(e) => setEmailForm((f) => ({ ...f, current: e.target.value }))}
              placeholder="Enter your current password" required autoComplete="current-password" />
          </div>
          <div className="form-group">
            <label className="form-label">New Email Address</label>
            <input type="email" className="form-input" value={emailForm.newEmail}
              onChange={(e) => setEmailForm((f) => ({ ...f, newEmail: e.target.value }))}
              placeholder="new@email.com" required autoComplete="email" />
          </div>
          <button type="submit" className="btn btn-gold" disabled={savingEmail} style={{ alignSelf: 'flex-start' }}>
            {savingEmail ? 'Updating...' : 'Update Email'}
          </button>
        </form>
      </div>
    </div>
  );
}
