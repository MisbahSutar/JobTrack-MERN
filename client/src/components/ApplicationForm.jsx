import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const emptyForm = {
  company: '', role: '', location: '', status: 'Applied',
  appliedDate: new Date().toISOString().slice(0, 10), jobLink: '', notes: ''
};

export default function ApplicationForm({ initialData, onClose, onSave, saving }) {
  const [form, setForm] = useState(initialData || emptyForm);
  const [error, setError] = useState('');

  useEffect(() => {
    setForm(initialData || emptyForm);
    setError('');
  }, [initialData]);

  function update(field, value) {
    setForm(current => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!form.company.trim() || !form.role.trim()) {
      setError('Company name and job role are required.');
      return;
    }
    if (form.jobLink && !/^https?:\/\//i.test(form.jobLink)) {
      setError('Job link must start with http:// or https://.');
      return;
    }
    setError('');
    try {
      await onSave({
        ...form,
        company: form.company.trim(),
        role: form.role.trim(),
        location: form.location.trim(),
        notes: form.notes.trim()
      });
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="modal-backdrop" onMouseDown={event => event.target === event.currentTarget && onClose()}>
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="form-title">
        <div className="modal-heading">
          <div><p className="eyebrow">APPLICATION DETAILS</p><h2 id="form-title">{initialData ? 'Edit application' : 'Add application'}</h2></div>
          <button className="icon-button" onClick={onClose} aria-label="Close form"><X size={19} /></button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <label>Company name *<input value={form.company} onChange={e => update('company', e.target.value)} placeholder="e.g. Frigga Cloud" maxLength="80" required /></label>
            <label>Job role *<input value={form.role} onChange={e => update('role', e.target.value)} placeholder="e.g. Software Developer Intern" maxLength="100" required /></label>
            <label>Location<input value={form.location} onChange={e => update('location', e.target.value)} placeholder="e.g. Pune / Remote" maxLength="80" /></label>
            <label>Status<select value={form.status} onChange={e => update('status', e.target.value)}><option>Applied</option><option>Interview</option><option>Selected</option><option>Rejected</option></select></label>
            <label>Applied date<input type="date" value={form.appliedDate} onChange={e => update('appliedDate', e.target.value)} /></label>
            <label>Job posting link<input type="url" value={form.jobLink} onChange={e => update('jobLink', e.target.value)} placeholder="https://..." /></label>
          </div>
          <label>Notes<textarea value={form.notes} onChange={e => update('notes', e.target.value)} placeholder="Recruiter contact, next steps, or reminders..." rows="3" maxLength="500" /></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="form-actions"><button type="button" className="button button-ghost" onClick={onClose}>Cancel</button><button className="button button-primary" disabled={saving}>{saving ? 'Saving...' : initialData ? 'Save changes' : 'Add application'}</button></div>
        </form>
      </section>
    </div>
  );
}
