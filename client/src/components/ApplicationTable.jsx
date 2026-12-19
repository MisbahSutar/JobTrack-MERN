import { Building2, CalendarDays, ExternalLink, MapPin, MoreHorizontal, Pencil, Trash2 } from 'lucide-react';

export default function ApplicationTable({ applications, onEdit, onDelete, deletingId }) {
  if (!applications.length) {
    return <div className="empty-state"><div className="empty-icon"><Building2 size={25} /></div><h3>No applications found</h3><p>Add your first job application or change your search filters.</p></div>;
  }

  return (
    <div className="table-wrap">
      <table>
        <thead><tr><th>COMPANY / ROLE</th><th>LOCATION</th><th>APPLIED DATE</th><th>STATUS</th><th>JOB LINK</th><th>ACTIONS</th></tr></thead>
        <tbody>
          {applications.map(app => (
            <tr key={app._id}>
              <td><div className="company-cell"><div className="company-avatar">{app.company.slice(0, 1).toUpperCase()}</div><div><strong>{app.company}</strong><span>{app.role}</span></div></div></td>
              <td><span className="muted-cell"><MapPin size={13} />{app.location || 'Not specified'}</span></td>
              <td><span className="muted-cell"><CalendarDays size={13} />{new Date(`${app.appliedDate}T00:00:00`).toLocaleDateString()}</span></td>
              <td><span className={`status status-${app.status.toLowerCase()}`}><i />{app.status}</span></td>
              <td>{app.jobLink ? <a className="link-cell" href={app.jobLink} target="_blank" rel="noreferrer">Open <ExternalLink size={13} /></a> : <span className="muted-cell">—</span>}</td>
              <td><div className="row-actions"><button className="icon-button" onClick={() => onEdit(app)} aria-label={`Edit ${app.company}`}><Pencil size={16} /></button><button className="icon-button danger-hover" onClick={() => onDelete(app)} disabled={deletingId === app._id} aria-label={`Delete ${app.company}`}><Trash2 size={16} /></button></div></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
