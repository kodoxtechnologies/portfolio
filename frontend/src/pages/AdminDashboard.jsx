import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import './AdminDashboard.css';

/* ── Stat Card ── */
const StatCard = ({ icon, label, value, color, sub }) => (
  <div className="dash-stat-card glass-card">
    <div className="dash-stat-icon" style={{ background: `rgba(${color},0.12)`, border: `1px solid rgba(${color},0.25)` }}>
      {icon}
    </div>
    <div className="dash-stat-info">
      <span className="dash-stat-value">{value ?? '—'}</span>
      <span className="dash-stat-label">{label}</span>
      {sub && <span className="dash-stat-sub">{sub}</span>}
    </div>
  </div>
);

/* ── Status Badge ── */
const StatusBadge = ({ status }) => {
  const map = {
    new: { color: '#00e5ff', bg: 'rgba(0,229,255,0.1)', label: 'New' },
    contacted: { color: '#f59e0b', bg: 'rgba(245,158,11,0.1)', label: 'Contacted' },
    resolved: { color: '#22c55e', bg: 'rgba(34,197,94,0.1)', label: 'Resolved' },
  };
  const s = map[status] || map.new;
  return (
    <span className="status-badge" style={{ color: s.color, background: s.bg, border: `1px solid ${s.color}44` }}>
      {s.label}
    </span>
  );
};

/* ── Service Badge ── */
const ServiceBadge = ({ type }) => {
  const map = {
    Web: { icon: '💻', color: 'badge-blue', label: 'Web' },
    IoT: { icon: '📡', color: 'badge-cyan', label: 'IoT' },
    Both: { icon: '⚡', color: 'badge-purple', label: 'Web + IoT' },
  };
  const s = map[type] || map.Web;
  return <span className={`badge ${s.color}`}>{s.icon} {s.label}</span>;
};

const AdminDashboard = () => {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const [enquiries, setEnquiries] = useState([]);
  const [projects, setProjects] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeView, setActiveView] = useState('overview');
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [projectImage, setProjectImage] = useState(null);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterService, setFilterService] = useState('all');
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async (silent = false) => {
    if (!silent) setLoading(true);
    else setRefreshing(true);
    try {
      const [enqRes, statsRes, projRes] = await Promise.all([
        api.get('/enquiries'),
        api.get('/enquiries/stats'),
        api.get('/projects'),
      ]);
      setEnquiries(enqRes.data);
      setStats(statsRes.data);
      setProjects(projRes.data);
    } catch (err) {
      console.error('Failed to fetch data:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleLogout = () => { logout(); navigate('/admin/login'); };

  const updateStatus = async (id, status) => {
    try {
      const updated = await api.patch(`/enquiries/${id}`, { status });
      setEnquiries(prev => prev.map(e => e._id === id ? updated.data : e));
      if (selectedEnquiry?._id === id) setSelectedEnquiry(updated.data);
    } catch (err) { console.error(err); }
  };

  const deleteEnquiry = async (id) => {
    try {
      if (window.confirm && !window.confirm('Delete this enquiry?')) return;
    } catch { /* ignore if confirm not supported */ }
    try {
      await api.delete(`/enquiries/${id}`);
      setEnquiries(prev => prev.filter(e => e._id !== id));
      if (selectedEnquiry?._id === id) setSelectedEnquiry(null);
      fetchData(true);
    } catch (err) { console.error(err); }
  };

  const handleSaveProject = async (projectData) => {
    try {
      if (projectData._id) {
        const res = await api.put(`/projects/${projectData._id}`, projectData);
        setProjects(prev => prev.map(p => p._id === projectData._id ? res.data : p));
      } else {
        const res = await api.post('/projects', projectData);
        setProjects(prev => [...prev, res.data]);
      }
      setIsProjectModalOpen(false);
      setSelectedProject(null);
    } catch (err) {
      console.error(err);
      alert('Error saving project. Check server console.');
    }
  };

  const deleteProject = async (id) => {
    try {
      if (window.confirm && !window.confirm('Delete this project?')) return;
    } catch { /* ignore if confirm not supported */ }
    try {
      await api.delete(`/projects/${id}`);
      setProjects(prev => prev.filter(p => p._id !== id));
    } catch (err) { console.error(err); }
  };

  const filteredEnquiries = enquiries.filter(e => {
    if (filterStatus !== 'all' && e.status !== filterStatus) return false;
    if (filterService !== 'all' && e.serviceType !== filterService) return false;
    return true;
  });

  const formatDate = (d) => new Date(d).toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

  if (loading) return (
    <div className="dash-loading">
      <div className="spinner" />
      <p>Loading Dashboard...</p>
    </div>
  );

  return (
    <div className="admin-dashboard">
      {/* ── Sidebar ── */}
      <aside className="dash-sidebar">
        <div className="sidebar-logo">
          <div className="dash-logo-icon">K</div>
          <div>
            <div className="dash-logo-name">KODOX</div>
            <div className="dash-logo-sub">Admin Panel</div>
          </div>
        </div>

        <nav className="sidebar-nav">
          {[
            { id: 'overview', label: 'Overview', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg> },
            { id: 'enquiries', label: 'Enquiries', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>, badge: stats?.new },
            { id: 'projects', label: 'Projects', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg> },
          ].map(item => (
            <button
              key={item.id}
              className={`sidebar-nav-item ${activeView === item.id ? 'active' : ''}`}
              onClick={() => setActiveView(item.id)}
            >
              {item.icon}
              <span>{item.label}</span>
              {item.badge > 0 && <span className="nav-badge">{item.badge}</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-user">
            <div className="user-avatar">{admin?.name?.[0] || 'A'}</div>
            <div className="user-info">
              <strong>{admin?.name || 'Admin'}</strong>
              <span>{admin?.email}</span>
            </div>
          </div>
          <button className="logout-btn" onClick={handleLogout}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
            Logout
          </button>
        </div>
      </aside>

      {/* ── Main Content ── */}
      <main className="dash-main">
        {/* Top Bar */}
        <header className="dash-topbar">
          <div>
            <h1 className="dash-page-title">
              {activeView === 'overview' ? 'Dashboard Overview' : activeView === 'projects' ? 'Manage Projects' : 'Enquiries Management'}
            </h1>
            <p className="dash-page-sub">
              {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
          <div className="topbar-actions">
            <button className="icon-btn" onClick={() => fetchData(true)} title="Refresh">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={refreshing ? 'spin' : ''}>
                <polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-3.15"/>
              </svg>
            </button>
            <a href="/" target="_blank" className="icon-btn" title="View Website">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            </a>
          </div>
        </header>

        {/* ── OVERVIEW ── */}
        {activeView === 'overview' && (
          <div className="dash-overview">
            {/* Stats Grid */}
            <div className="stats-grid-dash">
              <StatCard
                icon={<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>}
                label="Total Enquiries" value={stats?.total} color="0,229,255"
              />
              <StatCard
                icon={<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>}
                label="New Enquiries" value={stats?.new} color="108,99,255" sub="Awaiting response"
              />
              <StatCard
                icon={<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/></svg>}
                label="Web Projects" value={stats?.web} color="0,229,255"
              />
              <StatCard
                icon={<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="5" cy="12" r="2"/><path d="M7 12h10"/><circle cx="19" cy="12" r="2"/></svg>}
                label="IoT Projects" value={stats?.iot} color="168,85,247"
              />
            </div>

            {/* Recent Enquiries Table */}
            <div className="dash-section">
              <div className="dash-section-header">
                <h2 className="dash-section-title">Recent Enquiries</h2>
                <button className="btn btn-outline" onClick={() => setActiveView('enquiries')} style={{ padding: '8px 16px', fontSize: '0.8rem' }}>
                  View All →
                </button>
              </div>
              {enquiries.length === 0 ? (
                <div className="empty-dash">No enquiries yet. Share the website link to get started!</div>
              ) : (
                <div className="dash-table-wrap">
                  <table className="dash-table">
                    <thead>
                      <tr>
                        <th>Customer</th>
                        <th>Phone</th>
                        <th>Service</th>
                        <th>Status</th>
                        <th>Date</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {enquiries.slice(0, 5).map(e => (
                        <tr key={e._id} className={!e.isRead ? 'unread' : ''}>
                          <td><strong>{e.name}</strong></td>
                          <td>{e.phone}</td>
                          <td><ServiceBadge type={e.serviceType} /></td>
                          <td><StatusBadge status={e.status} /></td>
                          <td className="date-cell">{formatDate(e.createdAt)}</td>
                          <td>
                            <button className="action-btn view-btn" onClick={() => { setSelectedEnquiry(e); setActiveView('enquiries'); }}>View</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Service Distribution */}
            <div className="dash-section">
              <h2 className="dash-section-title" style={{ marginBottom: 20 }}>Service Distribution</h2>
              <div className="distribution-cards">
                {[
                  { name: 'Web / Software', count: stats?.web, total: stats?.total, color: 'var(--blue-light)', icon: '💻' },
                  { name: 'IoT Solutions', count: stats?.iot, total: stats?.total, color: 'var(--cyan)', icon: '📡' },
                  { name: 'Web + IoT', count: stats?.both, total: stats?.total, color: 'var(--purple)', icon: '⚡' },
                ].map(item => {
                  const pct = item.total > 0 ? Math.round((item.count / item.total) * 100) : 0;
                  return (
                    <div key={item.name} className="distribution-card glass-card">
                      <div className="dist-header">
                        <span className="dist-icon">{item.icon}</span>
                        <div>
                          <div className="dist-name">{item.name}</div>
                          <div className="dist-count">{item.count ?? 0} enquiries</div>
                        </div>
                        <div className="dist-pct" style={{ color: item.color }}>{pct}%</div>
                      </div>
                      <div className="dist-bar-track">
                        <div className="dist-bar-fill" style={{ width: `${pct}%`, background: item.color }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ── ENQUIRIES ── */}
        {activeView === 'enquiries' && (
          <div className="dash-enquiries">
            {/* Filters */}
            <div className="enquiry-filters glass-card">
              <div className="filter-group">
                <span className="filter-label">Status:</span>
                {['all', 'new', 'contacted', 'resolved'].map(s => (
                  <button key={s} className={`filter-chip ${filterStatus === s ? 'active' : ''}`} onClick={() => setFilterStatus(s)}>
                    {s.charAt(0).toUpperCase() + s.slice(1)}
                  </button>
                ))}
              </div>
              <div className="filter-group">
                <span className="filter-label">Service:</span>
                {['all', 'Web', 'IoT', 'Both'].map(s => (
                  <button key={s} className={`filter-chip ${filterService === s ? 'active' : ''}`} onClick={() => setFilterService(s)}>
                    {s}
                  </button>
                ))}
              </div>
              <span className="filter-count">{filteredEnquiries.length} results</span>
            </div>

            <div className="enquiries-layout">
              {/* List */}
              <div className="enquiry-list">
                {filteredEnquiries.length === 0 ? (
                  <div className="empty-dash" style={{ margin: '40px 0' }}>No enquiries match the filters.</div>
                ) : (
                  filteredEnquiries.map(e => (
                    <div
                      key={e._id}
                      className={`enquiry-list-item glass-card ${selectedEnquiry?._id === e._id ? 'selected' : ''} ${!e.isRead ? 'unread-item' : ''}`}
                      onClick={() => setSelectedEnquiry(e)}
                    >
                      <div className="eli-top">
                        <div className="eli-name">
                          {!e.isRead && <span className="unread-dot" />}
                          <strong>{e.name}</strong>
                        </div>
                        <StatusBadge status={e.status} />
                      </div>
                      <div className="eli-meta">
                        <span>📞 {e.phone}</span>
                        <ServiceBadge type={e.serviceType} />
                      </div>
                      <div className="eli-date">{formatDate(e.createdAt)}</div>
                    </div>
                  ))
                )}
              </div>

              {/* Detail Panel */}
              <div className="enquiry-detail-panel glass-card">
                {!selectedEnquiry ? (
                  <div className="detail-empty">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: 'var(--text-muted)' }}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                    <p>Select an enquiry to view details</p>
                  </div>
                ) : (
                  <div className="enquiry-detail">
                    <div className="detail-header">
                      <div>
                        <h3 className="detail-name">{selectedEnquiry.name}</h3>
                        <div className="detail-date">{formatDate(selectedEnquiry.createdAt)}</div>
                      </div>
                      <button className="icon-btn delete-btn" onClick={() => deleteEnquiry(selectedEnquiry._id)} title="Delete">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg>
                      </button>
                    </div>

                    <div className="detail-fields">
                      <div className="detail-field">
                        <span className="field-icon">📞</span>
                        <div>
                          <div className="field-label">Phone Number</div>
                          <div className="field-value"><a href={`tel:${selectedEnquiry.phone}`}>{selectedEnquiry.phone}</a></div>
                        </div>
                      </div>
                      <div className="detail-field">
                        <span className="field-icon">🎯</span>
                        <div>
                          <div className="field-label">Service Requested</div>
                          <div className="field-value"><ServiceBadge type={selectedEnquiry.serviceType} /></div>
                        </div>
                      </div>
                      {selectedEnquiry.message && (
                        <div className="detail-field">
                          <span className="field-icon">💬</span>
                          <div>
                            <div className="field-label">Message</div>
                            <div className="field-value message-text">{selectedEnquiry.message}</div>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="detail-status-section">
                      <div className="field-label" style={{ marginBottom: 10 }}>Update Status</div>
                      <div className="status-btns">
                        {['new', 'contacted', 'resolved'].map(s => (
                          <button
                            key={s}
                            className={`status-update-btn ${selectedEnquiry.status === s ? 'active-' + s : ''}`}
                            onClick={() => updateStatus(selectedEnquiry._id, s)}
                          >
                            {s === 'new' && '🔵'}
                            {s === 'contacted' && '🟡'}
                            {s === 'resolved' && '🟢'}
                            {s.charAt(0).toUpperCase() + s.slice(1)}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ── PROJECTS ── */}
        {activeView === 'projects' && (
          <div className="dash-projects">
            <div className="dash-section-header">
              <h2 className="dash-section-title">Manage Projects</h2>
              <button 
                className="btn btn-outline" 
                onClick={() => { setSelectedProject(null); setProjectImage(null); setIsProjectModalOpen(true); }}
                style={{ padding: '8px 16px', fontSize: '0.85rem' }}
              >
                + Add Project
              </button>
            </div>
            
            <div className="dash-section">
              <div className="dash-table-wrap">
                <table className="dash-table">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Category</th>
                      <th>Tech Stack</th>
                      <th>Featured</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {projects.map(p => (
                      <tr key={p._id}>
                        <td>
                          <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                            {p.imageUrl ? <img src={p.imageUrl} alt={p.title} style={{width: 32, height: 32, borderRadius: 4, objectFit: 'cover'}} /> : <div style={{width: 32, height: 32, borderRadius: 4, background: 'rgba(255,255,255,0.1)'}}/>}
                            <strong>{p.title}</strong>
                          </div>
                        </td>
                        <td><ServiceBadge type={p.category === 'IoT' ? 'IoT' : 'Web'} /></td>
                        <td style={{ maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {p.techStack?.join(', ')}
                        </td>
                        <td>{p.featured ? '⭐ Yes' : 'No'}</td>
                        <td>
                          <button className="action-btn view-btn" onClick={() => { setSelectedProject(p); setProjectImage(p.imageUrl || null); setIsProjectModalOpen(true); }} style={{marginRight: '8px'}}>Edit</button>
                          <button className="action-btn" onClick={() => deleteProject(p._id)} style={{color: '#ff6b6b', border: '1px solid rgba(255,80,80,0.2)', padding:'4px 12px'}}>Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Project Modal */}
            {isProjectModalOpen && (
              <div className="modal-overlay">
                <div className="modal-content glass-card">
                  <h3>{selectedProject ? 'Edit Project' : 'Add Project'}</h3>
                  <form key={selectedProject?._id || 'new'} onSubmit={(e) => {
                    e.preventDefault();
                    const formData = new FormData(e.target);
                    const data = {
                      title: formData.get('title'),
                      category: formData.get('category'),
                      description: formData.get('description'),
                      techStack: formData.get('techStack').split(',').map(s => s.trim()).filter(Boolean),
                      featured: formData.get('featured') === 'on',
                      imageUrl: projectImage
                    };
                    if (selectedProject) data._id = selectedProject._id;
                    handleSaveProject(data);
                  }} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    
                    <div>
                      <label style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>Project Photo</label>
                      <input type="file" accept="image/*" className="form-input" style={{width: '100%', padding: '6px'}} 
                        onChange={(e) => {
                          const file = e.target.files[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onload = ev => setProjectImage(ev.target.result);
                            reader.readAsDataURL(file);
                          }
                        }} 
                      />
                      {projectImage && (
                        <div style={{marginTop: '10px', textAlign: 'center', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', padding: '5px'}}>
                          <img src={projectImage} alt="Preview" style={{maxHeight: '120px', maxWidth: '100%', borderRadius: '4px', objectFit: 'contain'}} />
                        </div>
                      )}
                    </div>

                    <div>
                      <label style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>Title</label>
                      <input type="text" name="title" defaultValue={selectedProject?.title} required className="form-input" style={{width: '100%'}} />
                    </div>

                    <div>
                      <label style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>Category</label>
                      <select name="category" defaultValue={selectedProject?.category || 'Software'} className="form-input" style={{width: '100%'}}>
                        <option value="Software">Software</option>
                        <option value="IoT">IoT</option>
                      </select>
                    </div>

                    <div>
                      <label style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>Tech Stack (comma separated)</label>
                      <input type="text" name="techStack" defaultValue={selectedProject?.techStack?.join(', ')} className="form-input" style={{width: '100%'}} placeholder="e.g. React, Node.js, MongoDB" />
                    </div>

                    <div>
                      <label style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>Description</label>
                      <textarea name="description" defaultValue={selectedProject?.description} required className="form-input" style={{width: '100%', minHeight: '80px', resize: 'vertical'}} />
                    </div>

                    <div style={{ marginTop: '8px' }}>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.9rem' }}>
                        <input type="checkbox" name="featured" defaultChecked={selectedProject?.featured} />
                        Featured Project (Shows on homepage)
                      </label>
                    </div>

                    <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '16px' }}>
                      <button type="button" className="btn btn-outline" onClick={() => setIsProjectModalOpen(false)} style={{ padding: '8px 20px' }}>Cancel</button>
                      <button type="submit" className="btn btn-primary" style={{ padding: '8px 20px', background: 'var(--gradient-main)' }}>Save Project</button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
