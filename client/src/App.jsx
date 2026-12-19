import { useEffect, useMemo, useState } from 'react';
import { BriefcaseBusiness, Search, Plus, LayoutDashboard, Bell, ChevronDown, TrendingUp, Users, CalendarCheck, CircleCheck, XCircle, Menu, X } from 'lucide-react';
import { applicationApi } from './api';
import ApplicationForm from './components/ApplicationForm';
import ApplicationTable from './components/ApplicationTable';
import StatCard from './components/StatCard';

export default function App() {
  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All statuses');
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState('');
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [mobileNav, setMobileNav] = useState(false);

  async function loadApplications() {
    setLoading(true);
    setError('');
    try {
      const data = await applicationApi.list();
      setApplications(data.applications);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadApplications(); }, []);

  const filtered = useMemo(() => applications.filter(app => {
    const matchesSearch = `${app.company} ${app.role} ${app.location}`.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = status === 'All statuses' || app.status === status;
    return matchesSearch && matchesStatus;
  }), [applications, search, status]);

  const stats = {
    total: applications.length,
    interviews: applications.filter(a => a.status === 'Interview').length,
    selected: applications.filter(a => a.status === 'Selected').length,
    rejected: applications.filter(a => a.status === 'Rejected').length
  };

  function flash(message) {
    setNotice(message);
    window.setTimeout(() => setNotice(''), 3000);
  }

  async function saveApplication(payload) {
    setSaving(true);
    try {
      if (editing) {
        const data = await applicationApi.update(editing._id, payload);
        setApplications(current => current.map(a => a._id === editing._id ? data.application : a));
        flash('Application updated successfully.');
      } else {
        const data = await applicationApi.create(payload);
        setApplications(current => [data.application, ...current]);
        flash('Application added successfully.');
      }
      setShowForm(false);
      setEditing(null);
    } finally {
      setSaving(false);
    }
  }

  function openEdit(app) {
    setEditing(app);
    setShowForm(true);
  }

  async function deleteApplication(app) {
    if (!window.confirm(`Delete the application at ${app.company}?`)) return;
    setDeletingId(app._id);
    try {
      await applicationApi.remove(app._id);
      setApplications(current => current.filter(a => a._id !== app._id));
      flash('Application deleted.');
    } catch (err) {
      setError(err.message);
    } finally {
      setDeletingId('');
    }
  }

  function openAdd() { setEditing(null); setShowForm(true); }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNav ? 'sidebar-open' : ''}`}>
        <a className="brand" href="#"><span className="brand-mark"><BriefcaseBusiness size={20} /></span><span>jobtrack<span className="brand-dot">.</span></span></a>
        <p className="nav-label">WORKSPACE</p>
        <a className="nav-item active" href="#dashboard"><LayoutDashboard size={18} />Dashboard</a>
        <a className="nav-item" href="#applications" onClick={() => setMobileNav(false)}><BriefcaseBusiness size={18} />Applications <span className="nav-count">{applications.length}</span></a>
        <div className="sidebar-bottom"><div className="help-card"><div className="help-bubble">✦</div><strong>Stay on track</strong><p>Small steps today lead to great opportunities tomorrow.</p></div><div className="profile"><div className="profile-avatar">MS</div><div><strong>My Workspace</strong><span>Job seeker</span></div><ChevronDown size={16} /></div></div>
      </aside>

      <main className="main-content" id="dashboard">
        <header className="topbar">
          <button className="mobile-menu icon-button" onClick={() => setMobileNav(!mobileNav)} aria-label="Toggle navigation"><Menu /></button>
          <div className="breadcrumb">Workspace <span>/</span> <strong>Dashboard</strong></div>
          <div className="topbar-right"><span className="today-label">{new Date().toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</span><button className="icon-button notification-button" aria-label="Notifications"><Bell size={18} /></button><div className="mini-avatar">MS</div></div>
        </header>

        <div className="page-content">
          <section className="welcome-row"><div><p className="eyebrow">YOUR CAREER WORKSPACE</p><h1>Good things take <span>tracking.</span></h1><p className="subheading">Keep every opportunity organized, all in one place.</p></div><button className="button button-primary add-top" onClick={openAdd}><Plus size={17} />Add application</button></section>

          {error && <div className="alert alert-error" role="alert">{error}<button onClick={() => setError('')} aria-label="Dismiss"><X size={16} /></button></div>}
          {notice && <div className="alert alert-success" role="status">{notice}</div>}

          <section className="stats-grid" aria-label="Application statistics">
            <StatCard label="Total applications" value={stats.total} detail="All tracked opportunities" icon={BriefcaseBusiness} tone="purple" />
            <StatCard label="Interviews" value={stats.interviews} detail="Conversations in progress" icon={CalendarCheck} tone="blue" />
            <StatCard label="Offers / selected" value={stats.selected} detail="Positive outcomes" icon={CircleCheck} tone="green" />
            <StatCard label="Not selected" value={stats.rejected} detail="Keep moving forward" icon={TrendingUp} tone="orange" />
          </section>

          <section className="applications-panel" id="applications">
            <div className="panel-heading"><div><h2>Your applications</h2><p>A clear view of every opportunity you're pursuing.</p></div><button className="button button-primary add-inline" onClick={openAdd}><Plus size={16} />Add new</button></div>
            <div className="toolbar"><div className="search-box"><Search size={17} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search company or role..." aria-label="Search applications" /></div><select className="filter-select" value={status} onChange={e => setStatus(e.target.value)} aria-label="Filter by status"><option>All statuses</option><option>Applied</option><option>Interview</option><option>Selected</option><option>Rejected</option></select></div>
            {loading ? <div className="loading-state">Loading your applications...</div> : <ApplicationTable applications={filtered} onEdit={openEdit} onDelete={deleteApplication} deletingId={deletingId} />}
            <div className="table-footer"><span>Showing <strong>{filtered.length}</strong> of <strong>{applications.length}</strong> applications</span><span className="secure-note"><span />Saved in your database</span></div>
          </section>
          <footer className="footer">Made for the next step in your career <span>✦</span></footer>
        </div>
      </main>
      {showForm && <ApplicationForm initialData={editing} onClose={() => { setShowForm(false); setEditing(null); }} onSave={saveApplication} saving={saving} />}
    </div>
  );
}
